import React from 'react';
import AdminLayout from './AdminLayout';

const AdminDashboard = () => {
  return (
    <AdminLayout title="Dashboard Overview">
      
      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 shadow-sm">
          <p className="text-sm font-bold text-emerald-800/70 mb-1 uppercase tracking-wider">Total Revenue</p>
          <p className="text-3xl font-black text-[#2C5F2E]">₹45,230</p>
        </div>
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 shadow-sm">
          <p className="text-sm font-bold text-blue-800/70 mb-1 uppercase tracking-wider">Active Users</p>
          <p className="text-3xl font-black text-blue-800">1,204</p>
        </div>
        <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 shadow-sm">
          <p className="text-sm font-bold text-orange-800/70 mb-1 uppercase tracking-wider">Total Products</p>
          <p className="text-3xl font-black text-orange-800">342</p>
        </div>
      </div>

      {/* AI Sentiment Analysis Section */}
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <span className="text-2xl">🧠</span> AI Review Sentiment Analysis
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-100">
        
        <div>
          <p className="text-sm text-gray-500 mb-6 font-medium">Based on natural language processing of 5,430 recent product reviews and customer feedback tickets.</p>
          <div className="space-y-5">
            <div>
              <div className="flex justify-between mb-1.5"><span className="font-bold text-gray-700 text-sm">Positive (82%)</span><span className="text-emerald-600 font-bold text-sm">😊</span></div>
              <div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-[#2C5F2E] h-2.5 rounded-full" style={{width: '82%'}}></div></div>
            </div>
            <div>
              <div className="flex justify-between mb-1.5"><span className="font-bold text-gray-700 text-sm">Neutral (12%)</span><span className="text-yellow-600 font-bold text-sm">😐</span></div>
              <div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-yellow-400 h-2.5 rounded-full" style={{width: '12%'}}></div></div>
            </div>
            <div>
              <div className="flex justify-between mb-1.5"><span className="font-bold text-gray-700 text-sm">Negative (6%)</span><span className="text-red-500 font-bold text-sm">😠</span></div>
              <div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-red-500 h-2.5 rounded-full" style={{width: '6%'}}></div></div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-gray-900 text-sm">Recent Flagged Reviews</h4>
          <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-red-500 text-sm">
            <p className="font-bold text-gray-500 text-xs mb-1">Product: Organic Bananas</p>
            <p className="text-gray-800 font-medium">"Arrived slightly bruised this time. Usually better packaging."</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-[#2C5F2E] text-sm">
            <p className="font-bold text-gray-500 text-xs mb-1">Product: Farm Fresh Eggs</p>
            <p className="text-gray-800 font-medium">"Perfectly packed, none broken. Very happy with the quality!"</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
export default AdminDashboard;