import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'For You', icon: '✨', bg: 'bg-rose-50', link: '/shop' },
  { name: 'Fresh Fruits', icon: '🍎', bg: 'bg-red-50', link: '/category/Fruits' },
  { name: 'Fresh Vegetables', icon: '🥦', bg: 'bg-green-50', link: '/category/Vegetables' },
  { name: 'Dairy', icon: '🥛', bg: 'bg-blue-50', link: '/category/Dairy' },
  { name: 'Flowers', icon: '🌸', bg: 'bg-pink-50', link: '/category/Flowers' },
  { name: 'Grocery', icon: '🛒', bg: 'bg-yellow-50', link: '/shop' },
  { name: 'Snacks', icon: '🥜', bg: 'bg-amber-50', link: '/shop' },
  { name: 'Frozen Food', icon: '🧊', bg: 'bg-cyan-50', link: '/shop' },
  { name: 'All Products', icon: '🛍️', bg: 'bg-emerald-50', link: '/shop' },
];

const CategoryRow = () => {
  return (
    <div className="w-full bg-[#f4fbf6] shadow-sm border-b border-[#e2f0e6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Scrollable Container */}
        <div className="flex overflow-x-auto gap-4 sm:gap-6 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 custom-scroll-bar">
          {categories.map((cat, index) => (
            <Link to={cat.link} key={index} className="flex flex-col items-center gap-3 min-w-[85px] sm:min-w-[100px] cursor-pointer group">
              
              {/* Icon Circle */}
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-3xl sm:text-4xl shadow-sm border border-gray-100 group-hover:shadow-md group-hover:scale-105 transition-all duration-200 ${cat.bg}`}>
                <span role="img" aria-label={cat.name}>{cat.icon}</span>
              </div>
              
              {/* Category Name */}
              <span className="text-xs sm:text-sm font-semibold text-gray-700 text-center group-hover:text-[#10401b] transition-colors leading-tight">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>

      </div>

      {/* CSS for custom thin, semi-transparent scrollbar */}
      <style>
        {`
          .custom-scroll-bar::-webkit-scrollbar { height: 4px; }
          .custom-scroll-bar::-webkit-scrollbar-track { background: transparent; }
          .custom-scroll-bar::-webkit-scrollbar-thumb { background: transparent; border-radius: 10px; transition: background-color 0.3s; }
          .custom-scroll-bar:hover::-webkit-scrollbar-thumb { background: rgba(16, 64, 27, 0.3); }
          .custom-scroll-bar::-webkit-scrollbar-thumb:hover { background: rgba(16, 64, 27, 0.5); }
          .custom-scroll-bar { scrollbar-width: thin; scrollbar-color: transparent transparent; }
          .custom-scroll-bar:hover { scrollbar-color: rgba(16, 64, 27, 0.3) transparent; }
        `}
      </style>
    </div>
  );
};

export default CategoryRow;