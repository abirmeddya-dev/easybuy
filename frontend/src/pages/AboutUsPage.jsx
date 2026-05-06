import React from 'react';
import { Link } from 'react-router-dom';

const AboutUsPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-white min-h-screen text-center">
      <div className="mb-6 text-left">
        <Link to="/profile" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#2C5F2E] transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back
        </Link>
      </div>
      
      <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-emerald-100">
        <span className="text-4xl">🌱</span>
      </div>
      <h1 className="text-4xl font-extrabold text-[#10401b] mb-4">About Easybuy</h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">We are on a mission to connect local farmers directly with consumers. Delivering the freshest produce right to your doorstep, every single day.</p>
      
      <div className="grid sm:grid-cols-3 gap-6 text-left">
        <div className="p-6 bg-gray-50 rounded-2xl"><h3 className="font-bold text-gray-900 mb-2">🚜 Farm Fresh</h3><p className="text-sm text-gray-500">Harvested daily to ensure peak nutritional value and taste.</p></div>
        <div className="p-6 bg-gray-50 rounded-2xl"><h3 className="font-bold text-gray-900 mb-2">🛵 Fast Delivery</h3><p className="text-sm text-gray-500">Our logistics network ensures your food arrives in hours, not days.</p></div>
        <div className="p-6 bg-gray-50 rounded-2xl"><h3 className="font-bold text-gray-900 mb-2">🤝 Fair Trade</h3><p className="text-sm text-gray-500">We pay our farmers fair prices to support local agricultural communities.</p></div>
      </div>

      <p className="mt-12 text-sm text-gray-400 font-medium">Version 1.0.0 &copy; 2026 Easybuy Inc.</p>
    </div>
  );
};

export default AboutUsPage;