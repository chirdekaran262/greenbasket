import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productService } from '../services/api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAllProducts();
      const items = response?.data?.data ?? response?.data ?? [];
      setProducts(items);
      setFilteredProducts(items);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))];

  const filterByCategory = (category) => {
    setSelectedCategory(category);
    setQuery('');
    if (category === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === category));
    }
  };

  const handleSearch = (q) => {
    setQuery(q);
    const base = selectedCategory === 'All' ? products : products.filter(p => p.category === selectedCategory);
    const filtered = base.filter(p =>
      (p.name || '').toLowerCase().includes(q.toLowerCase()) ||
      (p.category || '').toLowerCase().includes(q.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-extrabold mb-4">Our Products</h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Fresh, high-quality vegetables — straight from our farms to your business.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              to="/bulk-order"
              className="inline-flex items-center gap-2 bg-white text-green-700 px-5 py-3 rounded-lg font-semibold shadow hover:shadow-lg transition"
            >
              Place Bulk Order
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-white text-white px-5 py-3 rounded-lg font-semibold hover:bg-green-700/80 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => {
              const count = category === 'All' ? products.length : products.filter(p => p.category === category).length;
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => filterByCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${active
                      ? 'bg-green-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                    }`}
                >
                  <span>{category}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 w-full md:w-1/3">
            <input
              type="search"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by name or category..."
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <button
              onClick={() => { setQuery(''); handleSearch(''); }}
              className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 hidden sm:inline-block"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="min-h-96">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mr-4"></div>
              <span className="text-lg text-gray-600">Loading products...</span>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🥬</div>
              <p className="text-xl text-gray-600">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id ?? product.id ?? product.name} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-lg mb-8 opacity-90">Get bulk quantities of fresh vegetables delivered directly to your business.</p>
          <Link
            to="/bulk-order"
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Place Bulk Order Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Products;