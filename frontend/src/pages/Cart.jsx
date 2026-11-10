import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import PageHead from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, subtotal, delivery, total } = useCart();
  const navigate = useNavigate();
  const { lang } = useLanguage();

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'شاپنگ کارٹ' : 'Your Shopping Cart'}
        subtitle={
          lang === 'ur'
            ? `${cart.length} آئٹمز کارٹ میں موجود ہیں`
            : `Review your selected items before proceeding to safe checkout.`
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'پراڈکٹس' : 'Products', to: '/products' },
          { label: lang === 'ur' ? 'کارٹ' : 'Cart' }
        ]}
      />

      {cart.length === 0 ? (
        <div className="empty" style={{ margin: '40px auto', maxWidth: 500 }}>
          <span style={{ fontSize: 40, display: 'block', marginBottom: 12 }}>🛍️</span>
          <h3>{lang === 'ur' ? 'آپ کا کارٹ خالی ہے' : 'Your cart is empty'}</h3>
          <p style={{ margin: '6px 0 18px', color: 'var(--muted)' }}>
            {lang === 'ur' ? 'مارکیٹ پلیس سے پراڈکٹس منتخب کریں' : 'Browse authentic electronics and solar products across Pakistan.'}
          </p>
          <Link to="/products" className="btn btn-primary">
            {lang === 'ur' ? 'پراڈکٹس دیکھیں' : 'Start Shopping'}
          </Link>
        </div>
      ) : (
        <div className="detail">
          {/* Cart items */}
          <div className="stack">
            {cart.map((item) => (
              <div key={item.id} className="card" style={{ padding: 18, display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 14,
                      backgroundImage: `url(${item.image || item.image_url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundColor: 'var(--chip)'
                    }}
                  />
                  <div>
                    <span className="badge soft">{item.category}</span>
                    <h4 style={{ margin: '4px 0 2px' }}>{item.name}</h4>
                    <span className="price" style={{ fontSize: 16 }}>
                      PKR {Number(item.price).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--line)', borderRadius: 12 }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ border: 0, padding: '4px 10px', minHeight: 32 }}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span style={{ fontWeight: 800, padding: '0 8px' }}>{item.quantity}</span>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ border: 0, padding: '4px 10px', minHeight: 32 }}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="btn btn-ghost btn-sm"
                    style={{ color: 'var(--rose)', borderColor: 'var(--rose)' }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}

            <Link to="/products" className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }}>
              ← {lang === 'ur' ? 'مزید خریداری جاری رکھیں' : 'Continue Shopping'}
            </Link>
          </div>

          {/* Sticky Summary Aside */}
          <aside>
            <div className="card stack">
              <h3 style={{ margin: 0 }}>{lang === 'ur' ? 'آرڈر کا خلاصہ' : 'Order Summary'}</h3>
              <dl className="kv">
                <dt>{lang === 'ur' ? 'آئٹمز ٹوٹل' : 'Items Subtotal'}</dt>
                <dd>PKR {subtotal.toLocaleString()}</dd>

                <dt>{lang === 'ur' ? 'ڈلیوری فیس' : 'Shipping (PK)'}</dt>
                <dd>{delivery === 0 ? 'FREE' : `PKR ${delivery.toLocaleString()}`}</dd>

                <dt style={{ fontWeight: 800, color: 'var(--ink)' }}>{lang === 'ur' ? 'کل رقم' : 'Grand Total'}</dt>
                <dd>
                  <strong className="price" style={{ fontSize: 22 }}>PKR {total.toLocaleString()}</strong>
                </dd>
              </dl>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 8 }}
              >
                {lang === 'ur' ? 'چیک آؤٹ پر جائیں' : 'Proceed to Checkout'} →
              </button>

              <div style={{ fontSize: 13, color: 'var(--muted)', textAlign: 'center', marginTop: 6 }}>
                🔒 100% Secure Checkout with Cash on Delivery
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
