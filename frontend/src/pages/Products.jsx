import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productApi } from '../services/productApi';
import { ProductCard } from '../components/ProductCard';
import PageHead from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';

export const Products = () => {
  const [searchParams] = useSearchParams();
  const { lang } = useLanguage();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [city, setCity] = useState(searchParams.get('city') || 'all');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    loadProducts();
  }, [city, category, sort]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await productApi.getAll({ city, category, search, sort });
      setProducts(data);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadProducts();
  };

  const categories = [
    { id: 'all', labelEn: 'All', labelUr: 'تمام' },
    { id: 'Solar', labelEn: 'Solar & Inverters', labelUr: 'سولر و انورٹرز' },
    { id: 'Electronics', labelEn: 'Electronics', labelUr: 'الیکٹرانکس' },
    { id: 'Mobiles', labelEn: 'Mobiles & Gadgets', labelUr: 'موبائلز' },
    { id: 'Appliances', labelEn: 'Appliances', labelUr: 'گھریلو اشیاء' },
    { id: 'Computers', labelEn: 'Computers', labelUr: 'کمپیوٹرز' }
  ];

  const cities = ['all', 'Lahore', 'Karachi', 'Islamabad', 'Gujranwala', 'Faisalabad', 'Rawalpindi'];

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'مارکیٹ پلیس پراڈکٹس' : 'Marketplace Products'}
        subtitle={
          lang === 'ur'
            ? 'سولر پینلز، انورٹرز، موبائلز اور گھریلو الیکٹرانکس کی بہترین قیمتیں'
            : 'Explore genuine solar systems, electronics, mobiles, and wholesale deals across Pakistan.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'پراڈکٹس' : 'Products' }
        ]}
      />

      <div className="listing-layout">
        {/* Sidebar Filters */}
        <aside className="filters">
          <div className="card" style={{ padding: 18 }}>
            <form onSubmit={handleSearch} className="field" style={{ marginBottom: 16 }}>
              <label htmlFor="p-search">{lang === 'ur' ? 'پراڈکٹ تلاش کریں' : 'Search Products'}</label>
              <input
                id="p-search"
                type="text"
                className="input"
                placeholder={lang === 'ur' ? 'ماڈل یا برانڈ...' : 'Title, model, or brand...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </form>

            <div className="filter-group">
              <h4>{lang === 'ur' ? 'کیٹیگریز' : 'Categories'}</h4>
              <div className="chip-row">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="chip"
                    aria-pressed={category.toLowerCase() === c.id.toLowerCase()}
                    onClick={() => setCategory(c.id)}
                  >
                    {lang === 'ur' ? c.labelUr : c.labelEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group" style={{ marginTop: 14 }}>
              <h4>{lang === 'ur' ? 'شہر' : 'City'}</h4>
              <div className="chip-row">
                {cities.map((ct) => (
                  <button
                    key={ct}
                    type="button"
                    className="chip"
                    aria-pressed={city.toLowerCase() === ct.toLowerCase()}
                    onClick={() => setCity(ct)}
                  >
                    {ct === 'all' ? (lang === 'ur' ? 'تمام' : 'All') : ct}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 18, display: 'flex', gap: 8 }}>
              <button type="button" onClick={handleSearch} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                {lang === 'ur' ? 'تلاش' : 'Apply'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('all');
                  setCity('all');
                }}
                className="btn btn-ghost btn-sm"
              >
                {lang === 'ur' ? 'ری سیٹ' : 'Reset'}
              </button>
            </div>
          </div>
        </aside>

        {/* Results Section */}
        <section style={{ padding: 0 }}>
          <div className="results-bar">
            <div>
              <strong>{products.length}</strong> {lang === 'ur' ? 'پراڈکٹس دستیاب' : 'products found'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <label htmlFor="p-sort" style={{ fontSize: 14, color: 'var(--muted)' }}>Sort:</label>
              <select
                id="p-sort"
                className="select"
                style={{ width: 'auto', padding: '6px 12px', minHeight: 36, fontSize: 14 }}
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">{lang === 'ur' ? 'تازہ ترین' : 'Newest'}</option>
                <option value="price_low">{lang === 'ur' ? 'قیمت: کم سے زیادہ' : 'Price: Low to High'}</option>
                <option value="price_high">{lang === 'ur' ? 'قیمت: زیادہ سے کم' : 'Price: High to Low'}</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid c3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="card" style={{ height: 280 }}>
                  <div className="skel" style={{ height: 160, marginBottom: 12 }} />
                  <div className="skel" style={{ height: 20, width: '70%', marginBottom: 8 }} />
                  <div className="skel" style={{ height: 24, width: '40%' }} />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="empty">
              <h3>{lang === 'ur' ? 'کوئی پراڈکٹ نہیں ملی' : 'No products found'}</h3>
              <p style={{ margin: '6px 0 16px', color: 'var(--muted)' }}>
                {lang === 'ur'
                  ? 'اپنے فلٹرز تبدیل کر کے دوبارہ کوشش کریں۔'
                  : 'Try changing your search term or category filter.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('all');
                  setCity('all');
                }}
                className="btn btn-primary btn-sm"
              >
                {lang === 'ur' ? 'تمام پراڈکٹس دکھائیں' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid c3">
              {products.map((product) => (
                <ProductCard key={product.id || product.slug} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Products;
