import unittest
from app.core.database import SessionLocal
from app.models.marketplace import Order
from app.models.product import Product
from app.services.payment_service import payment_service
from app.services.ai_service import ai_service
from app.services.booking_service import booking_service
from app.services.payout_service import payout_service
from app.services.audit_service import audit_service
from app.services.order_service import order_service
from app.models.user import User

class PakTrendV2ServiceTestCase(unittest.TestCase):
    def setUp(self):
        self.db = SessionLocal()

    def tearDown(self):
        self.db.close()

    def test_payment_service_methods(self):
        methods = payment_service.get_available_methods()
        self.assertIsInstance(methods, list)
        codes = [m["code"] for m in methods]
        self.assertIn("jazzcash", codes)
        self.assertIn("easypaisa", codes)
        self.assertIn("bank_transfer", codes)
        self.assertIn("cod", codes)

    def test_payment_provider_abstraction(self):
        jc = payment_service.get_provider("jazzcash")
        self.assertIsNotNone(jc)
        self.assertEqual(jc.provider_code, "jazzcash")

        ep = payment_service.get_provider("easypaisa")
        self.assertIsNotNone(ep)
        self.assertEqual(ep.provider_code, "easypaisa")

        bt = payment_service.get_provider("bank_transfer")
        self.assertIsNotNone(bt)
        self.assertEqual(bt.provider_code, "bank_transfer")

    def test_ai_listing_generator(self):
        payload = {
            "name": "Al-Karam Lawn Boutique",
            "category": "Fashion & Apparel",
            "city": "Faisalabad",
            "services": ["Stitching", "Custom Embroidery"],
            "features": ["100% Pure Egyptian Cotton", "Fast Delivery"]
        }
        res = ai_service.generate_listing_content(payload)
        self.assertIn("seo_title", res)
        self.assertIn("Faisalabad", res["seo_title"])
        self.assertIn("meta_description", res)
        self.assertIn("social_caption", res)
        self.assertIn("tags", res)
        self.assertIn("faisalabad", res["tags"])

    def test_ai_fraud_spam_detection(self):
        spam_text = "FREE MONEY GUARANTEED 1000% LOTTERY CLICK HERE TO CLAIM CASH http://spam1.com http://spam2.com http://spam3.com http://spam4.com"
        res = ai_service.check_fraud_and_spam(spam_text, "Spam Vendor")
        self.assertTrue(res["is_flagged"])
        self.assertTrue(res["requires_admin_review"])
        self.assertGreater(res["suspicion_score"], 0.4)

    def test_booking_schedule_slots(self):
        # Test schedule computation
        slots = booking_service.get_available_slots(self.db, 1, "2026-10-12")
        self.assertIsInstance(slots, list)

    def test_payout_wallet_creation(self):
        wallet = payout_service.get_or_create_wallet(self.db, 1)
        self.assertIsNotNone(wallet)
        self.assertEqual(wallet.currency, "PKR")

    def test_audit_logging(self):
        log = audit_service.log(
            db=self.db,
            admin_user_id=1,
            admin_email="admin@paktrend.pk",
            action="System Test Verification",
            module="test_suite",
            record_id="V2-TEST-01",
            old_value="Initial",
            new_value="Verified"
        )
        self.assertIsNotNone(log.id)
        self.assertEqual(log.action, "System Test Verification")

    def test_order_creation_and_inventory_transaction(self):
        # Create test product with known stock
        product = Product(
            name="Test Local Pakistani Handicraft",
            slug=f"test-handicraft-{id(self)}",
            category="Home & Living",
            price=1200.0,
            stock=10,
            stock_quantity=10,
            available_quantity=10,
            city="Lahore"
        )
        self.db.add(product)
        self.db.commit()
        self.db.refresh(product)

        # Place order for 2 units
        order = order_service.create_order(
            db=self.db,
            customer_id=1,
            items=[{"product_id": product.id, "quantity": 2}],
            shipping_data={
                "name": "Hamza Ali",
                "phone": "03001234567",
                "email": "hamza@example.pk",
                "address": "Model Town Lahore",
                "city": "Lahore"
            },
            payment_method="Cash on Delivery"
        )

        self.assertIsNotNone(order.id)
        self.assertEqual(order.subtotal, 2400.0)
        self.assertTrue(order.order_number.startswith("PKT-"))

        # Verify inventory was atomically deducted
        self.db.refresh(product)
        self.assertEqual(product.stock, 8)
        self.assertEqual(product.available_quantity, 8)


if __name__ == "__main__":
    unittest.main()
