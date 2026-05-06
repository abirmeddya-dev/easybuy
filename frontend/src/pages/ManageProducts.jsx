import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from './AdminLayout';

const ManageProducts = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Organic Bananas', category: 'Fruits', price: 120, stock: 45, image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=100&q=80' },
    { id: 2, name: 'Fresh Spinach', category: 'Vegetables', price: 45, stock: 12, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=100&q=80' },
    { id: 3, name: 'Whole Wheat Bread', category: 'Dairy', price: 55, stock: 0, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=100&q=80' }
  ]);

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <AdminLayout title="Manage Products">
      <div className="flex justify-end mb-6">
        <Link to="/admin/products/new" className="bg-[#2C5F2E] text-white font-bold py-2.5 px-6 rounded-xl hover:bg-[#10401b] transition-colors shadow-sm">
          + Add New Product
        </Link>
      </div>
      
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-900 font-bold uppercase text-xs">
            <tr>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3"><img src={product.image} alt="" className="w-10 h-10 rounded-lg object-contain bg-white border border-gray-100 p-1"/><span className="font-bold text-gray-900">{product.name}</span></td>
                <td className="px-6 py-4 font-medium">{product.category}</td>
                <td className="px-6 py-4 font-bold text-gray-900">₹{product.price}</td>
                <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-bold ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span></td>
                <td className="px-6 py-4 text-right space-x-3"><Link to={`/admin/products/edit/${product.id}`} className="text-[#2C5F2E] font-bold hover:underline">Edit</Link><button onClick={() => handleDelete(product.id)} className="text-red-500 font-bold hover:underline">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};
export default ManageProducts;