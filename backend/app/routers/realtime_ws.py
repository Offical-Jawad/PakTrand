from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from typing import Dict, List, Any
import json
import logging

router = APIRouter(tags=["Real-time WebSockets"])

logger = logging.getLogger("paktrend.ws")

class ConnectionManager:
    def __init__(self):
        # Maps user_id -> list of active WebSockets
        self.active_connections: Dict[int, List[WebSocket]] = {}

    async def connect(self, websocket: WebSocket, user_id: int):
        await websocket.accept()
        if user_id not in self.active_connections:
            self.active_connections[user_id] = []
        self.active_connections[user_id].append(websocket)
        logger.info(f"User {user_id} connected to WebSocket.")

    def disconnect(self, websocket: WebSocket, user_id: int):
        if user_id in self.active_connections:
            if websocket in self.active_connections[user_id]:
                self.active_connections[user_id].remove(websocket)
            if not self.active_connections[user_id]:
                del self.active_connections[user_id]
        logger.info(f"User {user_id} disconnected from WebSocket.")

    async def send_personal_message(self, message: Dict[str, Any], user_id: int):
        if user_id in self.active_connections:
            payload = json.dumps(message)
            for connection in self.active_connections[user_id]:
                try:
                    await connection.send_text(payload)
                except Exception:
                    pass

    async def broadcast_event(self, event_name: str, data: Dict[str, Any], recipient_user_id: int):
        msg = {
            "event": event_name,
            "data": data
        }
        await self.send_personal_message(msg, recipient_user_id)

ws_manager = ConnectionManager()

@router.websocket("/ws/notifications/{user_id}")
async def websocket_notifications_endpoint(websocket: WebSocket, user_id: int):
    await ws_manager.connect(websocket, user_id)
    try:
        while True:
            data = await websocket.receive_text()
            # Handle incoming ping / acknowledge
            await websocket.send_text(json.dumps({"type": "pong", "status": "connected"}))
    except WebSocketDisconnect:
        ws_manager.disconnect(websocket, user_id)
    except Exception:
        ws_manager.disconnect(websocket, user_id)

@router.websocket("/ws/messages/{user_id}")
async def websocket_chat_endpoint(websocket: WebSocket, user_id: int):
    await ws_manager.connect(websocket, user_id)
    try:
        while True:
            raw = await websocket.receive_text()
            try:
                payload = json.loads(raw)
                action = payload.get("action")
                recipient_id = payload.get("recipient_id")

                if action == "typing" and recipient_id:
                    await ws_manager.send_personal_message({
                        "event": "typing",
                        "sender_id": user_id,
                        "is_typing": payload.get("is_typing", True)
                    }, recipient_id)
                elif action == "message" and recipient_id:
                    await ws_manager.send_personal_message({
                        "event": "new_message",
                        "sender_id": user_id,
                        "text": payload.get("text", ""),
                        "timestamp": payload.get("timestamp")
                    }, recipient_id)
            except Exception:
                pass
    except WebSocketDisconnect:
        ws_manager.disconnect(websocket, user_id)
    except Exception:
        ws_manager.disconnect(websocket, user_id)
