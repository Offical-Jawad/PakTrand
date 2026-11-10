import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { success } = useToast();
  const { lang } = useLanguage();

  if (!product) return null;

  const img = product.image || product.image_url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600';
  const slug = product.slug || product.id;
  const rating = product.rating || 4.8;
  const starsCount = Math.round(Number(rating));

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    success(lang === 'ur' ? `${product.name} کارٹ میں شامل ہو گیا!` : `${product.name} added to cart!`);
  };

  return (
    <article className="card listing hover">
      <div className="media" style={{ backgroundImage: `url(${img})` }}>
        {product.discountPercent > 0 && (
          <span className="badge rose">-{product.discountPercent}% OFF</span>
        )}
      </div>

      <div className="body">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span className="stars">{'★'.repeat(starsCount)}{'☆'.repeat(Math.max(0, 5 - starsCount))}</span>
          <span className="meta">{product.city || 'Pakistan'}</span>
        </div>

        <h3>
          <Link to={`/product/${slug}`}>{product.name}</Link>
        </h3>

        <div className="meta">
          {product.brand || product.category}
        </div>

        <div className="price">
          PKR {Number(product.price).toLocaleString()}
          {product.originalPrice && product.originalPrice > product.price && (
            <span style={{ fontSize: 13, textDecoration: 'line-through', opacity: 0.6, marginInlineStart: 8, fontWeight: 500 }}>
              PKR {Number(product.originalPrice).toLocaleString()}
            </span>
          )}
        </div>

        <div className="actions">
          <button
            type="button"
            onClick={handleAddToCart}
            className="btn btn-primary btn-sm"
            style={{ flex: 1 }}
          >
            {lang === 'ur' ? 'کارٹ میں شامل کریں' : 'Add to Cart'}
          </button>
          <Link to={`/product/${slug}`} className="btn btn-ghost btn-sm">
            {lang === 'ur' ? 'تفصیل' : 'Details'}
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
