import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from './AdminLayout';

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: '', category: 'Fruits', price: '', originalPrice: '', weight: '', stock: '', image: '', description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would POST or PUT to your Spring Boot API
    alert(`Product ${isEdit ? 'Updated' : 'Added'} Successfully!`);
    navigate('/admin/products');
  };

  return (
    <AdminLayout title={isEdit ? 'Edit Product' : 'Add New Product'}>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="sm:col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-1">Product Name</label>
            <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
            <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50">
              <option>Fruits</option><option>Vegetables</option><option>Dairy</option><option>Flowers</option><option>Snacks</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Stock Quantity</label>
            <input type="number" required value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Selling Price (₹)</label>
            <input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Original Price (₹) <span className="text-gray-400 font-normal">(Optional)</span></label>
            <input type="number" value={formData.originalPrice} onChange={e => setFormData({...formData, originalPrice: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-1">Image URL</label>
            <input type="url" required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50" />
          </div>
        </div>
        <button type="submit" className="bg-[#2C5F2E] text-white font-bold py-3 px-8 rounded-xl hover:bg-[#10401b] transition-colors shadow-md">Save Product</button>
      </form>
    </AdminLayout>
  );
};
export default ProductForm;