from datetime import datetime, timezone
from typing import Dict, Any, Optional, List
from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.marketplace import SellerWallet, SellerTransaction, PayoutRequest, PlatformCommission
from app.models.user import User

class PayoutService:
    def get_or_create_wallet(self, db: Session, seller_id: int) -> SellerWallet:
        wallet = db.query(SellerWallet).filter(SellerWallet.seller_id == seller_id).first()
        if not wallet:
            wallet = SellerWallet(
                seller_id=seller_id,
                total_revenue=0.0,
                platform_commission=0.0,
                pending_balance=0.0,
                available_balance=0.0,
                withdrawn_amount=0.0,
                currency="PKR"
            )
            db.add(wallet)
            db.commit()
            db.refresh(wallet)
        return wallet

    def request_payout(
        self,
        db: Session,
        seller_id: int,
        amount: float,
        payout_method: str,
        account_title: str,
        account_number: str,
        bank_name: Optional[str] = None
    ) -> PayoutRequest:
        if amount <= 0:
            raise HTTPException(status_code=400, detail="Payout amount must be greater than zero.")

        # Minimum withdrawal limit
        if amount < 1000:
            raise HTTPException(status_code=400, detail="Minimum withdrawal amount is PKR 1,000.")

        wallet = db.query(SellerWallet).filter(SellerWallet.seller_id == seller_id).with_for_update().first()
        if not wallet or wallet.available_balance < amount:
            avail = wallet.available_balance if wallet else 0.0
            raise HTTPException(
                status_code=400,
                detail=f"Insufficient available balance. You have PKR {avail:,.0f} available."
            )

        # Deduct from available balance into pending payout
        wallet.available_balance -= amount

        payout = PayoutRequest(
            seller_id=seller_id,
            amount=amount,
            payout_method=payout_method,
            account_title=account_title,
            account_number=account_number,
            bank_name=bank_name,
            status="Pending"
        )
        db.add(payout)
        db.flush()

        txn = SellerTransaction(
            seller_id=seller_id,
            wallet_id=wallet.id,
            type="debit_payout",
            amount=amount,
            balance_after=wallet.available_balance,
            description=f"Payout request #{payout.id} via {payout_method}",
            reference_id=str(payout.id)
        )
        db.add(txn)

        db.commit()
        db.refresh(payout)
        return payout

    def update_payout_status(
        self,
        db: Session,
        payout_id: int,
        status: str,
        admin_remarks: Optional[str] = None
    ) -> PayoutRequest:
        payout = db.query(PayoutRequest).filter(PayoutRequest.id == payout_id).with_for_update().first()
        if not payout:
            raise HTTPException(status_code=404, detail="Payout request not found.")

        old_status = payout.status
        payout.status = status
        payout.admin_remarks = admin_remarks

        wallet = db.query(SellerWallet).filter(SellerWallet.seller_id == payout.seller_id).first()

        if status == "Completed" and old_status != "Completed":
            payout.processed_at = datetime.now(timezone.utc)
            if wallet:
                wallet.withdrawn_amount += payout.amount
        elif status == "Rejected" and old_status != "Rejected":
            # Refund amount back to seller's available balance
            if wallet:
                wallet.available_balance += payout.amount
                txn = SellerTransaction(
                    seller_id=payout.seller_id,
                    wallet_id=wallet.id,
                    type="credit_order",
                    amount=payout.amount,
                    balance_after=wallet.available_balance,
                    description=f"Refunded rejected payout #{payout.id}",
                    reference_id=str(payout.id)
                )
                db.add(txn)

        db.commit()
        db.refresh(payout)
        return payout

payout_service = PayoutService()
