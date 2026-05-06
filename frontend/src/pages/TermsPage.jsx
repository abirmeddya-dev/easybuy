import React from 'react';
import { Link } from 'react-router-dom';

const TermsPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-white min-h-screen">
      <div className="mb-6">
        <Link to="/profile" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#2C5F2E] transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back
        </Link>
      </div>
      <h1 className="text-3xl font-extrabold text-[#10401b] mb-6">Terms & Conditions</h1>
      <div className="prose text-gray-600">
        <p>Last updated: May 3, 2026</p>
        <h3 className="text-gray-900 font-bold mt-6 mb-2">1. Introduction</h3>
        <p>Welcome to Easybuy. By accessing our app, you agree to be bound by these Terms and Conditions and our Privacy Policy.</p>
        <h3 className="text-gray-900 font-bold mt-6 mb-2">2. Use of Service</h3>
        <p>You must ensure that your account information is accurate. Easybuy is not responsible for missed deliveries due to incorrect address data.</p>
        <h3 className="text-gray-900 font-bold mt-6 mb-2">3. Product Quality & Returns</h3>
        <p>We guarantee farm-fresh quality. If you are unsatisfied with your produce, you must report it within 24 hours of delivery for a full refund or replacement.</p>
        <p className="mt-8 italic text-sm">For complete legal information, please contact our legal department.</p>
      </div>
    </div>
  );
};

export default TermsPage;