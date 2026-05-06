import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const NotificationSettingsPage = () => {
  const [settings, setSettings] = useState({
    orders: true,
    promotions: false,
    reminders: true,
    sms: true,
  });

  const toggle = (key) => setSettings(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <Link to="/profile" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#2C5F2E] transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Profile
        </Link>
      </div>
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Notification Settings</h1>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
        
        {Object.keys(settings).map((key) => (
          <div key={key} className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900 capitalize">{key === 'sms' ? 'SMS Notifications' : `${key} Updates`}</h3>
              <p className="text-sm text-gray-500">
                {key === 'orders' && 'Get updates on your order status and delivery.'}
                {key === 'promotions' && 'Receive exclusive offers and seasonal discounts.'}
                {key === 'reminders' && 'Reminders for items left in your cart.'}
                {key === 'sms' && 'Receive text messages for delivery tracking.'}
              </p>
            </div>
            <button onClick={() => toggle(key)} className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors focus:outline-none ${settings[key] ? 'bg-[#2C5F2E]' : 'bg-gray-200'}`}>
              <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${settings[key] ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        ))}

      </div>
      
      <button className="w-full mt-8 bg-[#2C5F2E] text-white font-bold py-4 rounded-xl hover:bg-[#10401b] transition-colors shadow-md">
        Save Preferences
      </button>
    </div>
  );
};

export default NotificationSettingsPage;