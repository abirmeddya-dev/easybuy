import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const LanguagePage = () => {
  const [selected, setSelected] = useState('English');
  const languages = ['English', 'Hindi (हिंदी)', 'Bengali (বাংলা)', 'Marathi (मराठी)', 'Telugu (मराठी)', 'Tamil (తెలుగు)'];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <Link to="/profile" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#2C5F2E] transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Profile
        </Link>
      </div>
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Select Language</h1>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {languages.map((lang, index) => (
          <label key={lang} className={`flex items-center justify-between p-5 cursor-pointer hover:bg-gray-50 transition-colors ${index !== languages.length - 1 ? 'border-b border-gray-100' : ''}`}>
            <span className="font-semibold text-gray-800 text-lg">{lang}</span>
            <div className="relative flex items-center justify-center w-6 h-6">
              <input type="radio" name="language" checked={selected === lang} onChange={() => setSelected(lang)} className="peer sr-only" />
              <div className="w-6 h-6 rounded-full border-2 border-gray-300 peer-checked:border-[#2C5F2E] transition-colors"></div>
              <div className={`absolute w-3 h-3 rounded-full bg-[#2C5F2E] transform transition-transform ${selected === lang ? 'scale-100' : 'scale-0'}`}></div>
            </div>
          </label>
        ))}
      </div>
      
      <button className="w-full mt-8 bg-[#2C5F2E] text-white font-bold py-4 rounded-xl hover:bg-[#10401b] transition-colors shadow-md">
        Save Changes
      </button>
    </div>
  );
};

export default LanguagePage;