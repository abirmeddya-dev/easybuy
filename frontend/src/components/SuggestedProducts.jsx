import React from 'react';
import { Link } from 'react-router-dom';

const suggestedData = [
  {
    id: 101,
    name: 'Fresh Avocados',
    price: 150,
    originalPrice: 180,
    discount: '16% OFF',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&q=80',
    weight: '2 pcs',
  },
  {
    id: 102,
    name: 'Sweet Strawberries',
    price: 250,
    originalPrice: 300,
    discount: '15% OFF',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500&q=80',
    weight: '250 g',
  },
  {
    id: 103,
    name: 'Organic Tomatoes',
    price: 60,
    originalPrice: 80,
    discount: '25% OFF',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&q=80',
    weight: '500 g',
  },
  {
    id: 104,
    name: 'Fresh Butter',
    price: 75,
    originalPrice: 75,
    discount: null,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3946059?w=500&q=80',
    weight: '100 g',
  }
];

const SuggestedProducts = () => {
  return (
    <div className="w-full bg-[#f8faf8] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Section Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            Suggested For You
          </h2>
          <a href="#" className="text-sm font-semibold text-[#10401b] hover:text-emerald-700 transition-colors">
            View All &rarr;
          </a>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {suggestedData.map((product) => (
            <Link to={`/product/${product.id}`} key={product.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300 group flex flex-col">
              
              <div className="relative h-40 sm:h-48 overflow-hidden bg-gray-50 flex items-center justify-center p-4">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300 mix-blend-multiply"
                />
                {product.discount && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wider">
                    {product.discount}
                  </div>
                )}
              </div>
              
              <div className="p-4 flex flex-col flex-grow">
                <span className="text-xs font-medium text-gray-400 mb-1">{product.weight}</span>
                <h3 className="font-semibold text-gray-800 text-sm sm:text-base line-clamp-2 min-h-[40px] sm:min-h-[48px] mb-2 leading-tight">{product.name}</h3>
                <div className="mt-auto">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-bold text-gray-900">₹{product.price}</span>
                    {product.originalPrice > product.price && (
                      <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
                    )}
                  </div>
                  <button onClick={(e) => e.preventDefault()} className="w-full bg-emerald-50 text-[#10401b] border border-[#10401b]/20 font-semibold py-2 rounded-xl hover:bg-[#10401b] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow active:scale-95">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg> Add
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SuggestedProducts;