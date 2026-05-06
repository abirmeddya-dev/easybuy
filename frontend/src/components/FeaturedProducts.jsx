import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const dummyProducts = [
  {
    id: 1,
    name: 'Organic Bananas',
    price: 120,
    originalPrice: 150,
    discount: '20% OFF',
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=500&q=80',
    weight: '1 kg',
  },
  {
    id: 2,
    name: 'Fresh Spinach',
    price: 45,
    originalPrice: 60,
    discount: '25% OFF',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&q=80',
    weight: '500 g',
  },
  {
    id: 3,
    name: 'Whole Wheat Bread',
    price: 55,
    originalPrice: 65,
    discount: '15% OFF',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80',
    weight: '400 g',
  },
  {
    id: 4,
    name: 'Farm Fresh Eggs',
    price: 80,
    originalPrice: 90,
    discount: '11% OFF',
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500&q=80',
    weight: '6 pcs',
  },
  {
    id: 5,
    name: 'Fresh Milk',
    price: 32,
    originalPrice: 32,
    discount: null,
    image: 'https://images.unsplash.com/photo-1563636619276-23911c6bcdcb?w=500&q=80',
    weight: '500 ml',
  },
  {
    id: 6,
    name: 'Red Apples',
    price: 180,
    originalPrice: 220,
    discount: '18% OFF',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fa6c?w=500&q=80',
    weight: '1 kg',
  },
];

const FeaturedProducts = () => {
  const { addToCart } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Section Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          Featured Products
        </h2>
        <a href="#" className="text-sm font-semibold text-[#10401b] hover:text-emerald-700 transition-colors">
          View All &rarr;
        </a>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {dummyProducts.map((product) => (
          <Link to={`/product/${product.id}`} key={product.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300 group flex flex-col">
            
            {/* Product Image */}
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
            
            {/* Product Details */}
            <div className="p-4 flex flex-col flex-grow">
              <span className="text-xs font-medium text-gray-400 mb-1">{product.weight}</span>
              <h3 className="font-semibold text-gray-800 text-sm sm:text-base line-clamp-2 min-h-[40px] sm:min-h-[48px] mb-2 leading-tight">
                {product.name}
              </h3>
              
              {/* Price & Add Button Row */}
              <div className="mt-auto">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-bold text-gray-900">₹{product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
                  )}
                </div>
                
                <button onClick={(e) => { e.preventDefault(); addToCart(product); }} className="w-full bg-emerald-50 text-[#10401b] border border-[#10401b]/20 font-semibold py-2 rounded-xl hover:bg-[#10401b] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow active:scale-95">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                  Add
                </button>
              </div>
            </div>

          </Link>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;