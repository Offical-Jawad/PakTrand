import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productApi } from '../services/productApi';
import PageHead from '../components/PageHead';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { success } = useToast();
  const { lang } = useLanguage();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    setLoading(true);
    try {
      const data = await productApi.getByIdOrSlug(id);
      setProduct(data);
    } catch {
      setProduct({
        id: 1,
        name: 'Longi Hi-MO 6 Solar Panel 585W Mono PERC',
        brand: 'Longi Solar',
        category: 'Solar & Energy',
        price: 36500,
        originalPrice: 42000,
        discountPercent: 13,
        rating: 4.9,
        reviewsCount: 32,
        city: 'Lahore',
        stock: 50,
        sku: 'LNG-585-HIMO6',
        warranty: '12 Years Product, 25 Years Performance',
        description: 'Official Grade A Longi Solar Mono PERC module with high conversion efficiency up to 22.8%. Suitable for both residential and commercial solar installations across Pakistan.',
        image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800',
        images: [
          'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800',
          'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=600',
          'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600',
          'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600'
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, qty);
    success(lang === 'ur' ? `${qty} آئٹم کارٹ میں شامل ہو گیا!` : `Added ${qty} item(s) to cart!`);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="wrap" style={{ padding: '40px 20px' }}>
        <div className="skel" style={{ height: 40, width: '40%', marginBottom: 16 }} />
        <div className="skel" style={{ height: 260, marginBottom: 20 }} />
      </div>
    );
  }

  if (!product) return null;

  const galleryImages = product.images || [
    product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=600',
    'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600'
  ];

  return (
    <div className="wrap">
      <PageHead
        title={product.name}
        subtitle={`${product.brand || product.category} • Official Warranty in Pakistan`}
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'پراڈکٹس' : 'Products', to: '/products' },
          { label: product.name }
        ]}
      />

      <div className="detail">
        {/* Main Product Info */}
        <div className="stack">
          {/* Gallery */}
          <div className="gallery">
            {galleryImages.slice(0, 4).map((img, i) => (
              <div key={i} style={{ backgroundImage: `url(${img})` }} />
            ))}
          </div>

          {/* Quick Badges */}
          <div className="row" style={{ gap: 10, margin: '8px 0' }}>
            <span className="badge green">✓ Authentic Stock</span>
            {product.discountPercent > 0 && <span className="badge rose">-{product.discountPercent}% OFF</span>}
            <span className="stars">{'★'.repeat(Math.round(product.rating || 5))}</span>
            <span className="meta">{product.rating || 4.9} ({product.reviewsCount || 18} reviews)</span>
          </div>

          {/* Description */}
          <div className="card">
            <h3 style={{ margin: '0 0 10px' }}>{lang === 'ur' ? 'تفصیلات' : 'Product Description'}</h3>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.7 }}>
              {product.description}
            </p>
          </div>

          {/* Key specs */}
          <div className="card">
            <h3 style={{ margin: '0 0 14px' }}>{lang === 'ur' ? 'تکنیکی وضاحتیں' : 'Specifications & Details'}</h3>
            <dl className="kv">
              <dt>{lang === 'ur' ? 'برانڈ' : 'Brand'}</dt>
              <dd>{product.brand || 'Verified Pakistani Brand'}</dd>

              <dt>{lang === 'ur' ? 'کیٹیگری' : 'Category'}</dt>
              <dd>{product.category}</dd>

              <dt>{lang === 'ur' ? 'وارنٹی' : 'Warranty'}</dt>
              <dd>{product.warranty || 'Official Brand Warranty'}</dd>

              <dt>{lang === 'ur' ? 'دستیاب شہر' : 'City'}</dt>
              <dd>{product.city || 'Nationwide Shipping'}</dd>

              <dt>{lang === 'ur' ? 'اسٹاک' : 'Availability'}</dt>
              <dd className="open-now">In Stock (Dispatch within 24h)</dd>
            </dl>
          </div>
        </div>

        {/* Sticky Sidebar */}
        <aside>
          <div className="card stack">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span className="meta">{lang === 'ur' ? 'قیمت' : 'Price'}</span>
              <div className="price" style={{ fontSize: 28 }}>
                PKR {Number(product.price).toLocaleString()}
              </div>
              {product.originalPrice && product.originalPrice > product.price && (
                <span style={{ textDecoration: 'line-through', opacity: 0.6, fontSize: 14 }}>
                  PKR {Number(product.originalPrice).toLocaleString()}
                </span>
              )}
            </div>

            <div className="field">
              <label>{lang === 'ur' ? 'تعداد' : 'Quantity'}</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  style={{ width: 40, height: 40 }}
                >
                  -
                </button>
                <span style={{ fontWeight: 800, minWidth: 30, textAlign: 'center' }}>{qty}</span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setQty(qty + 1)}
                  style={{ width: 40, height: 40 }}
                >
                  +
                </button>
              </div>
            </div>

            <button type="button" onClick={handleAddToCart} className="btn btn-gold" style={{ width: '100%' }}>
              🛒 {lang === 'ur' ? 'کارٹ میں شامل کریں' : 'Add to Cart'}
            </button>

            <button type="button" onClick={handleBuyNow} className="btn btn-primary" style={{ width: '100%' }}>
              ⚡ {lang === 'ur' ? 'ابھی خریدیں' : 'Buy Now'}
            </button>

            <a
              href={`https://wa.me/923001234567?text=Inquiry about ${product.name} on PakTrend`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa"
              style={{ width: '100%' }}
            >
              💬 WhatsApp Order
            </a>

            <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '8px 0' }} />

            <div style={{ fontSize: 13, color: 'var(--muted)', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div>📦 Cash on Delivery (COD) Available</div>
              <div>🛡️ 7-Day Replacement Guarantee</div>
              <div>🚚 Fast Nationwide Courier Delivery</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ProductDetail;
