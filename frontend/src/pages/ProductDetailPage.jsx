import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // Dummy similar products array for the bottom section
  const similarProducts = [
    {
      id: 101,
      name: 'Fresh Avocados',
      price: 150,
      originalPrice: 180,
      image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&q=80',
      weight: '2 pcs',
    },
    {
      id: 102,
      name: 'Sweet Strawberries',
      price: 250,
      originalPrice: 300,
      image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500&q=80',
      weight: '250 g',
    },
    {
      id: 103,
      name: 'Organic Bananas',
      price: 120,
      originalPrice: 150,
      image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=500&q=80',
      weight: '1 kg',
    },
    {
      id: 104,
      name: 'Fresh Spinach',
      price: 45,
      originalPrice: 60,
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&q=80',
      weight: '500 g',
    }
  ];

  useEffect(() => {
    // Scroll to the top of the page whenever the product ID changes
    window.scrollTo(0, 0);

    const fetchProduct = async () => {
      try {
        setLoading(true);
        // Fetching data using the requested endpoint format
        const response = await fetch(`/api/products/${id}`);
        
        if (!response.ok) throw new Error("Product not found");
        
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product, using fallback dummy data:", error);
        // Fallback to dummy data for immediate UI testing
        setProduct({
          id,
          name: 'Fresh Organic Tomatoes',
          price: 45,
          originalPrice: 60,
          discount: '25% OFF',
          category: 'Fresh Vegetables',
          description: 'Farm fresh, handpicked organic tomatoes. Rich in flavor and perfect for everyday cooking, salads, and homemade sauces. Delivered straight from local farms to ensure maximum freshness and quality.',
          weight: '500 g',
          image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&q=80'
        });
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500 font-medium">Loading product details...</div>;
  }

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500 font-medium">Product not found.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 bg-white">
      
      {/* Top Navigation: Back Button & Breadcrumbs */}
      <div className="mb-8 flex flex-col items-start gap-4 border-b border-gray-100 pb-4">
        {/* Back Button */}
        <button onClick={() => navigate(-1)} className="flex items-center text-gray-600 hover:text-[#2C5F2E] font-semibold transition-colors group">
          <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back
        </button>

        {/* Breadcrumbs */}
        <nav className="text-xs sm:text-sm font-medium text-gray-500">
          <ol className="list-none p-0 inline-flex items-center flex-wrap gap-y-2">
            <li className="flex items-center">
              <Link to="/" className="hover:text-[#2C5F2E] transition-colors">Home</Link>
              <svg className="w-3 h-3 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </li>
            <li className="flex items-center">
              <span className="hover:text-[#2C5F2E] cursor-pointer transition-colors">Grocery</span>
              <svg className="w-3 h-3 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </li>
            <li className="flex items-center">
              <span className="hover:text-[#2C5F2E] cursor-pointer transition-colors">{product.category || 'Fresh Produce'}</span>
              <svg className="w-3 h-3 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </li>
            <li className="text-gray-900 truncate max-w-[150px] sm:max-w-[300px]">
              {product.name}
            </li>
          </ol>
        </nav>
      </div>

      {/* Top Section: Product Details Grid */}
      <div className="flex flex-col md:flex-row gap-10 lg:gap-16">
        
        {/* Left: Large Product Image */}
        <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-50 rounded-3xl p-8 border border-gray-100">
          <img src={product.image} alt={product.name} className="max-w-full h-auto object-contain rounded-xl hover:scale-105 transition-transform duration-500 mix-blend-multiply" />
        </div>

        {/* Right: Product Info */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          {product.discount && (
            <span className="self-start bg-red-100 text-red-600 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider mb-4 shadow-sm">
              {product.discount}
            </span>
          )}
          
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2 leading-tight">{product.name}</h1>
          <span className="text-sm font-medium text-gray-500 mb-4 inline-block">Unit: {product.weight}</span>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-black text-gray-900">₹{product.price}</span>
            {product.originalPrice && <span className="text-lg text-gray-400 line-through font-medium">₹{product.originalPrice}</span>}
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

          {/* Actions: Quantity & Add to Cart */}
          <div className="flex flex-col sm:flex-row items-center gap-4 border-t border-gray-100 pt-6">
            
            {/* Quantity Selector */}
            <div className="flex items-center border border-gray-300 rounded-xl h-14 w-full sm:w-auto overflow-hidden">
              <button onClick={handleDecrease} className="w-12 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors text-2xl font-medium" aria-label="Decrease quantity">-</button>
              <span className="w-12 h-full flex items-center justify-center font-bold text-gray-900 border-x border-gray-300">{quantity}</span>
              <button onClick={handleIncrease} className="w-12 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors text-2xl font-medium" aria-label="Increase quantity">+</button>
            </div>

            {/* Add to Cart Button (Requested Green: #2C5F2E) */}
            <button onClick={handleAddToCart} className="w-full sm:flex-1 h-14 bg-[#2C5F2E] text-white font-bold text-lg rounded-xl hover:bg-[#1f4220] transition-colors shadow-lg hover:shadow-xl flex items-center justify-center gap-2 active:scale-95 duration-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg> Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Similar Products */}
      <div className="mt-20 border-t border-gray-200 pt-10">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Similar Products</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {similarProducts.map((item) => (
            <Link to={`/product/${item.id}`} key={item.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300 group flex flex-col p-4 cursor-pointer block">
              <div className="relative h-32 sm:h-40 flex items-center justify-center bg-gray-50 rounded-xl mb-4 p-2"><img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300 mix-blend-multiply"/></div>
              <span className="text-xs font-medium text-gray-400 mb-1">{item.weight}</span>
              <h3 className="font-semibold text-gray-800 text-sm sm:text-base leading-tight mb-2 flex-grow">{item.name}</h3>
              <div className="flex items-center gap-2"><span className="font-bold text-gray-900">₹{item.price}</span>{item.originalPrice && <span className="text-xs text-gray-400 line-through">₹{item.originalPrice}</span>}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;