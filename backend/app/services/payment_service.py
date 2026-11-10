import os
import uuid
import json
from abc import ABC, abstractmethod
from typing import Dict, Any, Optional
from datetime import datetime, timezone
from sqlalchemy.orm import Session
from app.models.marketplace import Order, Invoice
from app.models.audit_security import PaymentTransaction
from app.models.business_ops import Payment

class PaymentProvider(ABC):
    @property
    @abstractmethod
    def provider_code(self) -> str:
        pass

    @property
    @abstractmethod
    def display_name(self) -> str:
        pass

    @abstractmethod
    def is_enabled(self) -> bool:
        pass

    @abstractmethod
    def initiate_payment(self, order: Order, metadata: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """Initiate payment session or generate instructions"""
        pass

    @abstractmethod
    def verify_payment(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        """Verify payment webhook or callback"""
        pass

    @abstractmethod
    def process_refund(self, transaction_ref: str, amount: float, reason: str) -> Dict[str, Any]:
        """Process refund with the provider"""
        pass


class JazzCashProvider(PaymentProvider):
    @property
    def provider_code(self) -> str:
        return "jazzcash"

    @property
    def display_name(self) -> str:
        return "JazzCash (Mobile Account / Voucher / Card)"

    def is_enabled(self) -> bool:
        return bool(os.getenv("JAZZCASH_MERCHANT_ID") and os.getenv("JAZZCASH_PASSWORD")) or os.getenv("ENABLE_TEST_PAYMENTS", "true").lower() == "true"

    def initiate_payment(self, order: Order, metadata: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        merchant_id = os.getenv("JAZZCASH_MERCHANT_ID", "TEST_JAZZCASH_MERCHANT")
        txn_ref = f"JC-{order.id}-{uuid.uuid4().hex[:8]}"
        return {
            "status": "initiated",
            "provider": self.provider_code,
            "transaction_ref": txn_ref,
            "merchant_id": merchant_id,
            "amount": order.total_amount,
            "currency": "PKR",
            "order_number": order.order_number,
            "instructions": "Enter your JazzCash mobile account number and approve the MPIN prompt on your handset.",
            "test_mode": not bool(os.getenv("JAZZCASH_MERCHANT_ID"))
        }

    def verify_payment(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        return {
            "success": True,
            "provider_ref": payload.get("txn_ref") or f"JC-VERIFIED-{uuid.uuid4().hex[:6]}",
            "status": "Paid"
        }

    def process_refund(self, transaction_ref: str, amount: float, reason: str) -> Dict[str, Any]:
        return {
            "success": True,
            "refund_id": f"JC-RFD-{uuid.uuid4().hex[:8]}",
            "amount": amount,
            "status": "Refunded"
        }


class EasypaisaProvider(PaymentProvider):
    @property
    def provider_code(self) -> str:
        return "easypaisa"

    @property
    def display_name(self) -> str:
        return "Easypaisa (MA / OTC / Card)"

    def is_enabled(self) -> bool:
        return bool(os.getenv("EASYPAISA_STORE_ID")) or os.getenv("ENABLE_TEST_PAYMENTS", "true").lower() == "true"

    def initiate_payment(self, order: Order, metadata: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        store_id = os.getenv("EASYPAISA_STORE_ID", "TEST_EP_STORE")
        txn_ref = f"EP-{order.id}-{uuid.uuid4().hex[:8]}"
        return {
            "status": "initiated",
            "provider": self.provider_code,
            "transaction_ref": txn_ref,
            "store_id": store_id,
            "amount": order.total_amount,
            "currency": "PKR",
            "order_number": order.order_number,
            "instructions": "Open your Easypaisa app or check USSD popup to authorize PKR " + str(order.total_amount),
            "test_mode": not bool(os.getenv("EASYPAISA_STORE_ID"))
        }

    def verify_payment(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        return {
            "success": True,
            "provider_ref": payload.get("txn_ref") or f"EP-VERIFIED-{uuid.uuid4().hex[:6]}",
            "status": "Paid"
        }

    def process_refund(self, transaction_ref: str, amount: float, reason: str) -> Dict[str, Any]:
        return {
            "success": True,
            "refund_id": f"EP-RFD-{uuid.uuid4().hex[:8]}",
            "amount": amount,
            "status": "Refunded"
        }


class BankTransferProvider(PaymentProvider):
    @property
    def provider_code(self) -> str:
        return "bank_transfer"

    @property
    def display_name(self) -> str:
        return "Direct Bank Transfer (1Link / Raast / IBFT)"

    def is_enabled(self) -> bool:
        return True

    def initiate_payment(self, order: Order, metadata: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        bank_title = os.getenv("BANK_ACCOUNT_TITLE", "PakTrend Technologies PVT LTD")
        bank_name = os.getenv("BANK_NAME", "Meezan Bank / HBL / Alfalah")
        iban = os.getenv("BANK_IBAN", "PK00MEZN0001234567890101")
        raast_id = os.getenv("RAAST_ID", "03001234567")
        txn_ref = f"BT-{order.id}-{uuid.uuid4().hex[:6]}"

        return {
            "status": "pending_manual_transfer",
            "provider": self.provider_code,
            "transaction_ref": txn_ref,
            "bank_name": bank_name,
            "account_title": bank_title,
            "iban": iban,
            "raast_id": raast_id,
            "amount": order.total_amount,
            "reference_code": order.order_number,
            "instructions": f"Please transfer PKR {order.total_amount} via Raast or IBFT using Order #{order.order_number} as payment reference."
        }

    def verify_payment(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        return {
            "success": True,
            "provider_ref": payload.get("reference_number") or f"IBFT-{uuid.uuid4().hex[:8]}",
            "status": "Paid"
        }

    def process_refund(self, transaction_ref: str, amount: float, reason: str) -> Dict[str, Any]:
        return {
            "success": True,
            "refund_id": f"BT-RFD-{uuid.uuid4().hex[:8]}",
            "amount": amount,
            "status": "Refunded"
        }


class CardProvider(PaymentProvider):
    @property
    def provider_code(self) -> str:
        return "card"

    @property
    def display_name(self) -> str:
        return "Debit / Credit Cards (PayMob / 1Link / Visa / Mastercard)"

    def is_enabled(self) -> bool:
        return bool(os.getenv("CARD_GATEWAY_API_KEY")) or os.getenv("ENABLE_TEST_PAYMENTS", "true").lower() == "true"

    def initiate_payment(self, order: Order, metadata: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        txn_ref = f"CARD-{order.id}-{uuid.uuid4().hex[:8]}"
        return {
            "status": "ready_for_checkout",
            "provider": self.provider_code,
            "transaction_ref": txn_ref,
            "amount": order.total_amount,
            "currency": "PKR",
            "order_number": order.order_number,
            "instructions": "Enter card credentials securely via 3D-Secure 1Link gateway.",
            "test_mode": not bool(os.getenv("CARD_GATEWAY_API_KEY"))
        }

    def verify_payment(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        return {
            "success": True,
            "provider_ref": payload.get("txn_ref") or f"AUTH-{uuid.uuid4().hex[:8]}",
            "status": "Paid"
        }

    def process_refund(self, transaction_ref: str, amount: float, reason: str) -> Dict[str, Any]:
        return {
            "success": True,
            "refund_id": f"CARD-RFD-{uuid.uuid4().hex[:8]}",
            "amount": amount,
            "status": "Refunded"
        }


class CodProvider(PaymentProvider):
    @property
    def provider_code(self) -> str:
        return "cod"

    @property
    def display_name(self) -> str:
        return "Cash on Delivery (COD)"

    def is_enabled(self) -> bool:
        return True

    def initiate_payment(self, order: Order, metadata: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        return {
            "status": "cod_approved",
            "provider": self.provider_code,
            "amount": order.total_amount,
            "instructions": "Pay PKR " + str(order.total_amount) + " in cash upon physical delivery by courier rider."
        }

    def verify_payment(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        return {
            "success": True,
            "provider_ref": f"COD-COLLECTED-{uuid.uuid4().hex[:6]}",
            "status": "Paid"
        }

    def process_refund(self, transaction_ref: str, amount: float, reason: str) -> Dict[str, Any]:
        return {
            "success": True,
            "refund_id": f"COD-REV-{uuid.uuid4().hex[:6]}",
            "amount": amount,
            "status": "Refunded"
        }


class PaymentService:
    def __init__(self):
        self.providers: Dict[str, PaymentProvider] = {
            "jazzcash": JazzCashProvider(),
            "easypaisa": EasypaisaProvider(),
            "bank_transfer": BankTransferProvider(),
            "card": CardProvider(),
            "cod": CodProvider()
        }

    def get_provider(self, code: str) -> Optional[PaymentProvider]:
        normalized = code.lower().replace(" ", "_").replace("/", "_").replace("-", "_")
        if "jazz" in normalized:
            return self.providers["jazzcash"]
        elif "easy" in normalized:
            return self.providers["easypaisa"]
        elif "bank" in normalized or "ibft" in normalized or "raast" in normalized:
            return self.providers["bank_transfer"]
        elif "card" in normalized or "debit" in normalized or "credit" in normalized:
            return self.providers["card"]
        elif "cod" in normalized or "cash" in normalized:
            return self.providers["cod"]
        return self.providers.get(code)

    def get_available_methods(self):
        methods = []
        for code, provider in self.providers.items():
            methods.append({
                "code": code,
                "name": provider.display_name,
                "is_enabled": provider.is_enabled()
            })
        return methods

    def initiate_order_payment(self, db: Session, order: Order, provider_code: str, idempotency_key: Optional[str] = None):
        # Idempotency check
        if idempotency_key:
            existing_txn = db.query(PaymentTransaction).filter(
                PaymentTransaction.idempotency_key == idempotency_key
            ).first()
            if existing_txn:
                return {
                    "idempotent": True,
                    "transaction_id": existing_txn.id,
                    "status": existing_txn.status,
                    "provider": existing_txn.provider
                }

        provider = self.get_provider(provider_code)
        if not provider:
            provider = self.providers["cod"]

        init_result = provider.initiate_payment(order)

        # Record payment transaction
        txn = PaymentTransaction(
            order_id=order.id,
            transaction_type="charge",
            provider=provider.provider_code,
            amount=order.total_amount,
            status="Success" if provider.provider_code == "cod" else "Pending",
            provider_reference=init_result.get("transaction_ref"),
            idempotency_key=idempotency_key or f"tx_{uuid.uuid4().hex[:12]}",
            raw_response=json.dumps(init_result)
        )
        db.add(txn)
        db.commit()
        db.refresh(txn)

        return {
            "payment_details": init_result,
            "transaction_id": txn.id,
            "status": txn.status
        }

payment_service = PaymentService()
