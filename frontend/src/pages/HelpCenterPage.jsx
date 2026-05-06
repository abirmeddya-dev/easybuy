import React from 'react';
import { Link } from 'react-router-dom';

const HelpCenterPage = () => {
  const faqs = [
    { q: "How long does delivery take?", a: "Most orders are delivered within 60-90 minutes depending on your location." },
    { q: "How do I track my order?", a: "You can track your order in real-time from the 'My Orders' section in your profile." },
    { q: "Can I cancel my order?", a: "Orders can be cancelled before they are dispatched. Once out for delivery, cancellations are not permitted." },
    { q: "What if an item is missing or damaged?", a: "Please contact us via the Contact Us page within 24 hours for a full refund or replacement." }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <Link to="/profile" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#2C5F2E] transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back
        </Link>
      </div>
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Help Center</h1>
      <p className="text-gray-500 mb-8">Find answers to frequently asked questions below.</p>
      
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 text-lg mb-2 flex items-start gap-2">
              <span className="text-[#2C5F2E]">Q.</span> {faq.q}
            </h3>
            <p className="text-gray-600 leading-relaxed ml-6">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HelpCenterPage;