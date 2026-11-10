from datetime import datetime, timezone
from typing import Optional
from sqlalchemy.orm import Session
from app.models.audit_security import AuditLog

class AuditService:
    def log(
        self,
        db: Session,
        admin_user_id: Optional[int],
        admin_email: Optional[str],
        action: str,
        module: str,
        record_id: Optional[str] = None,
        old_value: Optional[str] = None,
        new_value: Optional[str] = None,
        ip_address: Optional[str] = None
    ) -> AuditLog:
        """
        Records an immutable audit log entry.
        """
        audit = AuditLog(
            admin_user_id=admin_user_id,
            admin_email=admin_email or "admin@paktrend.pk",
            action=action,
            module=module,
            record_id=str(record_id) if record_id else None,
            old_value=str(old_value) if old_value else None,
            new_value=str(new_value) if new_value else None,
            ip_address=ip_address or "127.0.0.1",
            timestamp=datetime.now(timezone.utc)
        )
        db.add(audit)
        db.commit()
        db.refresh(audit)
        return audit

audit_service = AuditService()
