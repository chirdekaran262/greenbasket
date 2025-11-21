import React, { useState, useEffect } from 'react';
import Modal from '../components/Modal';
import { orderService, productService } from '../services/api';

const BulkOrder = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    businessType: '',
    vegetables: [],
    quantity: '',
    deliveryArea: '',
    phoneNumber: '',
    notes: ''
  });

  // allow manual entry of vegetables/fruits
  const [customVeg, setCustomVeg] = useState('');
  const [customVegError, setCustomVegError] = useState('');
  const [errors, setErrors] = useState({});
  const [products, setProducts] = useState([]);
  const [modal, setModal] = useState({ isOpen: false, title: '', message: '', type: 'success' });
  const [loading, setLoading] = useState(false);

  // small helper state to filter product list
  const [vegQuery, setVegQuery] = useState('');

  const businessTypes = [
    'Hotel',
    'Restaurant',
    'Kirana Store',
    'Caterer',
    'Vegetable Shop',
    'Canteen',
    'School/College',
    'Corporate Cafeteria',
    'Other'
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productService.getAllProducts();
      const items = response?.data?.data ?? response?.data ?? [];
      setProducts(items);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.businessType) errs.businessType = 'Business type is required';
    if (formData.vegetables.length === 0) errs.vegetables = 'Select at least one vegetable';
    if (!formData.quantity || formData.quantity < 1) errs.quantity = 'Quantity must be at least 1 kg';
    if (!formData.deliveryArea.trim()) errs.deliveryArea = 'Delivery area is required';
    if (!formData.phoneNumber.trim() || !/^\+?\d{7,15}$/.test(formData.phoneNumber.replace(/\s+/g, '')))
      errs.phoneNumber = 'Enter a valid phone number';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  // replace multi-select handler with explicit toggle for checkboxes
  const handleToggleVegetable = (name) => {
    setFormData(prev => {
      const exists = prev.vegetables.includes(name);
      return {
        ...prev,
        vegetables: exists ? prev.vegetables.filter(v => v !== name) : [...prev.vegetables, name]
      };
    });
    setErrors(prev => ({ ...prev, vegetables: undefined }));
  };

  const handleAddCustomVeg = () => {
    const name = (customVeg || '').trim();
    if (!name) {
      setCustomVegError('Enter a vegetable or fruit name');
      return;
    }
    // prevent duplicates (case-sensitive exact match)
    if (formData.vegetables.includes(name)) {
      setCustomVegError('Already added');
      return;
    }
    setFormData(prev => ({ ...prev, vegetables: [...prev.vegetables, name] }));
    setCustomVeg('');
    setCustomVegError('');
    setErrors(prev => ({ ...prev, vegetables: undefined }));
  };

  // allow Enter key to add custom veg
  const handleCustomKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddCustomVeg();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        ...formData,
        vegetables: formData.vegetables.join(', ')
      };

      await orderService.createBulkOrder(orderData);

      setModal({
        isOpen: true,
        title: 'Order Placed Successfully! ✓',
        message: 'Thank you for your order. Our team will contact you within 24 hours to confirm the details.',
        type: 'success'
      });

      setFormData({
        fullName: '',
        businessType: '',
        vegetables: [],
        quantity: '',
        deliveryArea: '',
        phoneNumber: '',
        notes: ''
      });
      setErrors({});
    } catch (error) {
      setModal({
        isOpen: true,
        title: 'Order Failed',
        message: error.response?.data?.message || 'Something went wrong. Please try again.',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50">
      {/* Header Section */}
      <div className="py-24 text-white bg-gradient-to-r from-green-600 via-green-700 to-green-800">
        <div className="max-w-5xl px-4 mx-auto text-center">
          <div className="mb-4">
            <span className="inline-block px-4 py-2 text-sm font-semibold text-green-100 bg-green-500 rounded-full bg-opacity-30">
              BULK ORDERS
            </span>
          </div>
          <h1 className="mb-4 text-5xl font-bold md:text-6xl">Place Your Bulk Order</h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl opacity-90">
            Fresh, quality vegetables delivered to your doorstep. Fill out the form and our team will contact you within 24 hours.
          </p>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-5xl px-4 py-12 mx-auto">
        <div className="grid gap-6 mb-12 md:grid-cols-3">
          <div className="p-6 bg-white border-l-4 border-green-500 rounded-lg shadow-md">
            <div className="mb-2 text-3xl">✓</div>
            <h3 className="mb-2 font-semibold text-gray-800">Best Prices</h3>
            <p className="text-sm text-gray-600">Get wholesale rates for bulk orders</p>
          </div>
          <div className="p-6 bg-white border-l-4 border-green-500 rounded-lg shadow-md">
            <div className="mb-2 text-3xl">🚚</div>
            <h3 className="mb-2 font-semibold text-gray-800">Fast Delivery</h3>
            <p className="text-sm text-gray-600">Fresh produce delivered same day</p>
          </div>
          <div className="p-6 bg-white border-l-4 border-green-500 rounded-lg shadow-md">
            <div className="mb-2 text-3xl">📞</div>
            <h3 className="mb-2 font-semibold text-gray-800">24/7 Support</h3>
            <p className="text-sm text-gray-600">Dedicated support for your orders</p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-5xl px-4 pb-20 mx-auto">
        <div className="p-8 bg-white shadow-xl rounded-xl md:p-12">
          <h2 className="mb-8 text-3xl font-bold text-gray-800">Order Details</h2>

          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            {/* Row 1 */}
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block mb-2 text-sm font-semibold text-gray-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${errors.fullName ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  placeholder="Enter your full name"
                />
                {errors.fullName && <p className="mt-2 text-sm text-red-600">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="businessType" className="block mb-2 text-sm font-semibold text-gray-700">
                  Business Type <span className="text-red-500">*</span>
                </label>
                <select
                  id="businessType"
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${errors.businessType ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                >
                  <option value="">Select business type</option>
                  {businessTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                {errors.businessType && <p className="mt-2 text-sm text-red-600">{errors.businessType}</p>}
              </div>
            </div>

            {/* Row 2 - Vegetables */}
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Required Vegetables <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-3 mb-2">
                <input
                  type="text"
                  value={vegQuery}
                  onChange={e => setVegQuery(e.target.value)}
                  placeholder="Search vegetables..."
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button type="button" onClick={() => setVegQuery('')} className="text-sm text-gray-500">
                  Clear
                </button>
              </div>
              {/* manual add input */}
              <div className="flex items-center gap-2 mb-3">
                <input
                  type="text"
                  value={customVeg}
                  onChange={e => { setCustomVeg(e.target.value); setCustomVegError(''); }}
                  onKeyDown={handleCustomKeyDown}
                  placeholder="Add custom vegetable or fruit..."
                  className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={handleAddCustomVeg}
                  className="px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700"
                >
                  Add
                </button>
              </div>
              {customVegError && <p className="mb-2 text-sm text-red-600">{customVegError}</p>}

              <div className="grid grid-cols-2 gap-2 p-2 overflow-auto bg-white border rounded-md md:grid-cols-3 max-h-48">
                {products
                  .filter(p => (p.name || '').toLowerCase().includes(vegQuery.toLowerCase()))
                  .map(product => {
                    const name = product.name ?? String(product._id ?? product.id);
                    const checked = formData.vegetables.includes(name);
                    return (
                      <label
                        key={product._id ?? product.id ?? name}
                        className={`flex items-center gap-2 p-2 rounded cursor-pointer text-sm ${checked ? 'bg-green-50 border border-green-200' : 'bg-white border border-gray-100'}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleToggleVegetable(name)}
                          className="w-4 h-4 text-green-600"
                        />
                        <span className="truncate">{name}</span>
                      </label>
                    );
                  })}
              </div>

              {formData.vegetables.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {formData.vegetables.map((veg) => (
                    <span
                      key={veg}
                      className="flex items-center gap-2 px-3 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-full"
                    >
                      <span className="truncate">{veg}</span>
                      <button
                        type="button"
                        onClick={() => handleToggleVegetable(veg)}
                        className="ml-1 font-bold text-green-800 hover:text-red-600"
                        aria-label={`Remove ${veg}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
              {errors.vegetables && <p className="mt-2 text-sm text-red-600">{errors.vegetables}</p>}
            </div>

            {/* Row 3 */}
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <label htmlFor="quantity" className="block mb-2 text-sm font-semibold text-gray-700">
                  Total Quantity (kg) <span className="text-red-500">*</span>
                </label>
                <input
                  id="quantity"
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  min="1"
                  step="0.5"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${errors.quantity ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  placeholder="e.g. 50"
                />
                {errors.quantity && <p className="mt-2 text-sm text-red-600">{errors.quantity}</p>}
              </div>

              <div>
                <label htmlFor="deliveryArea" className="block mb-2 text-sm font-semibold text-gray-700">
                  Delivery Area <span className="text-red-500">*</span>
                </label>
                <input
                  id="deliveryArea"
                  type="text"
                  name="deliveryArea"
                  value={formData.deliveryArea}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${errors.deliveryArea ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  placeholder="e.g. Latur, Mumbai, Pune"
                />
                {errors.deliveryArea && <p className="mt-2 text-sm text-red-600">{errors.deliveryArea}</p>}
              </div>
            </div>

            {/* Row 4 */}
            <div>
              <label htmlFor="phoneNumber" className="block mb-2 text-sm font-semibold text-gray-700">
                WhatsApp Number <span className="text-red-500">*</span>
              </label>
              <input
                id="phoneNumber"
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${errors.phoneNumber ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                placeholder="+91 98765 43210"
              />
              {errors.phoneNumber && <p className="mt-2 text-sm text-red-600">{errors.phoneNumber}</p>}
            </div>

            {/* Row 5 */}
            <div>
              <label htmlFor="notes" className="block mb-2 text-sm font-semibold text-gray-700">
                Additional Notes <span className="font-normal text-gray-500">(Optional)</span>
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 transition-all border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Any special requirements or preferences..."
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-4 text-lg font-semibold text-white transition-all rounded-lg shadow-md bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 mr-3 border-b-2 border-white rounded-full animate-spin"></div>
                  Processing your order...
                </div>
              ) : (
                'Submit Your Order'
              )}
            </button>
          </form>

          <p className="mt-6 text-sm text-center text-gray-500">
            We'll contact you within 24 hours to confirm your order and discuss pricing
          </p>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        title={modal.title}
        message={modal.message}
        type={modal.type}
      />
    </div>
  );
};

export default BulkOrder;