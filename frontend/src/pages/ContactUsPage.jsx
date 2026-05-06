import React from 'react';
import { Link } from 'react-router-dom';

const ContactUsPage = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <Link to="/profile" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#2C5F2E] transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back
        </Link>
      </div>
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Get in Touch</h1>
      <p className="text-gray-500 mb-8">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      
      <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100">
        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50 transition-colors" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50 transition-colors" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea rows="4" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C5F2E]/50 transition-colors" placeholder="How can we help you?"></textarea>
          </div>
          <button type="submit" className="w-full bg-[#2C5F2E] text-white font-bold py-3.5 rounded-xl hover:bg-[#10401b] transition-colors shadow-md active:scale-95">
            Send Message
          </button>
        </form>
      </div>
      
      <p className="text-center mt-8 text-gray-500 font-medium">Or email us directly at <a href="mailto:support@easybuy.com" className="text-[#2C5F2E] font-bold hover:underline">support@easybuy.com</a></p>
    </div>
  );
};

export default ContactUsPage;