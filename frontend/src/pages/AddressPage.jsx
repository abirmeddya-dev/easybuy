import React from 'react';
import { Link } from 'react-router-dom';

const AddressPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <Link to="/profile" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#2C5F2E] transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Profile
        </Link>
      </div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Saved Addresses</h1>
        <button className="bg-[#2C5F2E] text-white px-5 py-2.5 rounded-xl font-bold hover:bg-[#10401b] transition-colors shadow-sm">+ Add New</button>
      </div>
      
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#2C5F2E] relative">
          <span className="absolute top-4 right-4 bg-emerald-50 text-[#2C5F2E] text-xs font-bold px-2.5 py-1 rounded-full">Default</span>
          <h3 className="font-bold text-gray-900 mb-1">Home</h3>
          <p className="text-gray-600 text-sm mb-4">123 Green Valley, Sector 4<br />Near Central Park<br />New Delhi, 110022</p>
          <div className="flex gap-4 border-t border-gray-100 pt-4">
            <button className="text-sm font-bold text-[#2C5F2E] hover:text-[#10401b]">Edit</button>
            <button className="text-sm font-bold text-red-500 hover:text-red-700">Delete</button>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="font-bold text-gray-900 mb-1">Office</h3>
          <p className="text-gray-600 text-sm mb-4">45 Tech Park, Tower B<br />Silicon Avenue<br />New Delhi, 110025</p>
          <div className="flex gap-4 border-t border-gray-100 pt-4">
            <button className="text-sm font-bold text-[#2C5F2E] hover:text-[#10401b]">Edit</button>
            <button className="text-sm font-bold text-red-500 hover:text-red-700">Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressPage;