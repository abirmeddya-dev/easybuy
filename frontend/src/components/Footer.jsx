import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 shadow-[0_-4px_10px_rgba(0,0,0,0.02)] z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-around items-center h-16">
          
          {/* Home Button (Active) */}
          <Link to="/" className="flex flex-col items-center justify-center w-full text-[#10401b] hover:bg-emerald-50 py-2 rounded-xl transition-colors">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
            <span className="text-[11px] font-bold tracking-wide">Home</span>
          </Link>

          {/* Categories Button */}
          <Link to="/shop" className="flex flex-col items-center justify-center w-full text-gray-400 hover:text-[#10401b] hover:bg-emerald-50 py-2 rounded-xl transition-all">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
            </svg>
            <span className="text-[11px] font-bold tracking-wide">Categories</span>
          </Link>

          {/* Buy Again Button */}
          <Link to="/orders" className="flex flex-col items-center justify-center w-full text-gray-400 hover:text-[#10401b] hover:bg-emerald-50 py-2 rounded-xl transition-all">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
            <span className="text-[11px] font-bold tracking-wide">Buy Again</span>
          </Link>

          {/* Account Button */}
          <Link to="/profile" className="flex flex-col items-center justify-center w-full text-gray-400 hover:text-[#10401b] hover:bg-emerald-50 py-2 rounded-xl transition-all">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
            <span className="text-[11px] font-bold tracking-wide">Account</span>
          </Link>

        </div>
      </div>
    </div>
  );
};

export default Footer;