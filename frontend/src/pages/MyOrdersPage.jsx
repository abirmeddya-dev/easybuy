import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('All'); // All, Active, Delivered, Cancelled

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('easybuy_token');
        const response = await fetch('/api/orders/user', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!response.ok) throw new Error('Failed to fetch orders');
        
        const data = await response.json();
        setOrders(data);
      } catch (error) {
        console.error(error);
        // Fallback for UI prototyping
        setTimeout(() => {
          setOrders([
            {
              id: 'ORD-782912',
              date: '2026-05-01T10:30:00Z',
              status: 'Out for Delivery',
              total: 540,
              items: [
                { id: 1, name: 'Fresh Avocados', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=150&q=80' },
                { id: 2, name: 'Organic Bananas', image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=150&q=80' },
                { id: 3, name: 'Red Apples', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fa6c?w=150&q=80' },
                { id: 4, name: 'Fresh Milk', image: 'https://images.unsplash.com/photo-1563636619276-23911c6bcdcb?w=150&q=80' }
              ]
            },
            {
              id: 'ORD-651239',
              date: '2026-04-28T14:15:00Z',
              status: 'Delivered',
              total: 320,
              items: [
                { id: 5, name: 'Fresh Spinach', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=150&q=80' },
                { id: 6, name: 'Organic Tomatoes', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=150&q=80' }
              ]
            },
            {
              id: 'ORD-549102',
              date: '2026-04-20T09:45:00Z',
              status: 'Cancelled',
              total: 180,
              items: [
                { id: 7, name: 'Sweet Strawberries', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=150&q=80' }
              ]
            },
            {
              id: 'ORD-901244',
              date: '2026-05-02T16:20:00Z',
              status: 'Pending',
              total: 890,
              items: [
                { id: 8, name: 'Whole Wheat Bread', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=150&q=80' },
                { id: 9, name: 'Farm Fresh Eggs', image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=150&q=80' }
              ]
            }
          ]);
          setIsLoading(false);
        }, 1500); // simulate network delay for skeleton loading
      }
    };

    fetchOrders();
  }, []);

  const getStatusStyles = (status) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Out for Delivery': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Delivered': return 'bg-green-100 text-green-800 border-green-200';
      case 'Cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredOrders = orders.filter(order => {
    if (filter === 'All') return true;
    if (filter === 'Active') return ['Pending', 'Confirmed', 'Out for Delivery'].includes(order.status);
    return order.status === filter;
  });

  // Date formatter
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-gray-50 min-h-screen">
      
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">My Orders</h1>
          <p className="mt-2 text-sm text-gray-500">View and manage your recent purchases</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100 w-full sm:w-auto overflow-x-auto custom-scroll-bar">
          {['All', 'Active', 'Delivered', 'Cancelled'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`flex-1 sm:flex-none px-4 py-2 text-sm font-bold rounded-lg transition-all whitespace-nowrap ${filter === tab ? 'bg-[#2C5F2E] text-white shadow-md' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Loading Skeleton */}
      {isLoading ? (
        <div className="space-y-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 animate-pulse flex flex-col sm:flex-row gap-6">
              <div className="flex-1 space-y-4">
                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                <div className="flex gap-2">
                  <div className="w-16 h-16 bg-gray-200 rounded-xl"></div>
                  <div className="w-16 h-16 bg-gray-200 rounded-xl"></div>
                  <div className="w-16 h-16 bg-gray-200 rounded-xl"></div>
                </div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
              <div className="w-full sm:w-48 flex flex-col gap-3 justify-center">
                <div className="h-10 bg-gray-200 rounded-xl w-full"></div>
                <div className="h-10 bg-gray-200 rounded-xl w-full"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredOrders.length === 0 ? (
        
        <div className="bg-white rounded-3xl p-12 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100">
          {/* Empty State */}
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No orders found</h3>
          <p className="text-gray-500 mb-8 max-w-sm">
            {filter === 'All' 
              ? "You haven't placed any orders yet. Start exploring our fresh products!" 
              : `You have no ${filter.toLowerCase()} orders at the moment.`}
          </p>
          <Link to="/" className="bg-[#2C5F2E] text-white font-bold py-3 px-8 rounded-xl hover:bg-[#1f4220] transition-colors shadow-lg active:scale-95 duration-200">
            Browse Products
          </Link>
        </div>
        
      ) : (
        
        <div className="space-y-6">
          {/* Order List */}
          {filteredOrders.map(order => (
            <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-bold text-gray-900 text-lg">{order.id}</span>
                    <span className={`px-3 py-1 text-xs font-extrabold uppercase tracking-wider rounded-full border ${getStatusStyles(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">{formatDate(order.date)}</span>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-sm text-gray-500 mb-0.5">Total Amount</p>
                  <p className="text-xl font-black text-gray-900">₹{order.total}</p>
                </div>
              </div>

              {/* Order Body (Items & Actions) */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pt-6 border-t border-gray-100">
                
                {/* Thumbnails */}
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">{order.items.length} Item{order.items.length > 1 && 's'}</p>
                  <div className="flex items-center gap-3">
                    {order.items.slice(0, 3).map(item => (
                      <div key={item.id} className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-xl border border-gray-100 p-2 flex items-center justify-center relative group">
                        <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                        {/* Tooltip on hover */}
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                          {item.name}
                        </div>
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center text-sm font-bold text-gray-500">
                        +{order.items.length - 3}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto mt-4 md:mt-0">
                  <Link to={`/orders/${order.id}`} className="px-6 py-2.5 bg-white border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-colors text-center shadow-sm">
                    View Details
                  </Link>
                  
                  {order.status === 'Delivered' && (
                    <button className="px-6 py-2.5 bg-[#2C5F2E] text-white font-bold rounded-xl hover:bg-[#1f4220] transition-colors shadow-md flex justify-center items-center gap-2 active:scale-95 duration-200">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                      Reorder
                    </button>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;