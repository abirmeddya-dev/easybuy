import React from 'react';
import { Link } from 'react-router-dom';

const SavedCardsPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <Link to="/profile" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#2C5F2E] transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Profile
        </Link>
      </div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Saved Cards</h1>
        <button className="bg-[#2C5F2E] text-white px-5 py-2.5 rounded-xl font-bold hover:bg-[#10401b] transition-colors shadow-sm">+ Add Card</button>
      </div>
      
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-6 rounded-2xl shadow-md text-white relative">
          <div className="flex justify-between items-center mb-6">
            <span className="font-bold italic">VISA</span>
            <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded">Primary</span>
          </div>
          <p className="font-mono text-xl tracking-widest mb-2">**** **** **** 4242</p>
          <div className="flex justify-between text-sm text-gray-300">
            <span>John Doe</span>
            <span>Exp: 12/28</span>
          </div>
          <button className="absolute bottom-4 right-4 text-xs font-bold text-red-400 hover:text-red-300">Remove</button>
        </div>
        
        <div className="border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center p-8 text-gray-500 hover:bg-gray-100 hover:border-gray-400 transition-colors cursor-pointer">
          <span className="text-4xl mb-2">+</span>
          <span className="font-semibold">Add a new payment method</span>
        </div>
      </div>
    </div>
  );
};
export default SavedCardsPage;