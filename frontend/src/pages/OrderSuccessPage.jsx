import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const OrderSuccessPage = () => {
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    // Reset scroll to top when page loads
    window.scrollTo(0, 0);
    // Generate a random mock order ID for display
    setOrderId('ORD-' + Math.floor(10000000 + Math.random() * 90000000));
  }, []);

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 text-center bg-gray-50 py-16">
      <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-sm border-4 border-white">
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Order Placed Successfully!</h1>
      <p className="text-gray-500 mb-6 max-w-md text-lg leading-relaxed">Thank you for shopping with Easybuy. Your fresh groceries are being packed and will be delivered to your doorstep soon.</p>
      
      {/* Order ID Section */}
      <div className="bg-white px-6 py-4 rounded-xl shadow-sm border border-gray-200 mb-8 w-full max-w-sm">
        <p className="text-sm text-gray-500 font-medium mb-1">Order Reference ID</p>
        <p className="text-xl font-black text-[#10401b] tracking-wider">{orderId}</p>
      </div>

      <Link to="/" className="bg-[#10401b] text-white font-bold py-3 px-8 rounded-xl hover:bg-emerald-800 transition-colors shadow-lg flex items-center gap-2 active:scale-95 duration-200">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg> Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSuccessPage;