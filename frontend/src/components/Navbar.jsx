import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('easybuy_token'));
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('easybuy_token');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <nav className="bg-[#10401b] shadow-md w-full sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Left Side: Logo */}
          <Link to="/" className="flex-shrink-0 flex flex-col justify-center cursor-pointer hover:opacity-90 transition-opacity">
            <span className="text-3xl font-extrabold text-white tracking-tight leading-none">Easybuy</span>
            <span className="text-[10px] text-white/75 font-medium tracking-wide mt-1">Farm fresh, delivered daily</span>
          </Link>
          {/* Middle: Big Search Bar */}
          <div className="flex-1 flex justify-center px-4 lg:ml-6 lg:justify-end">
            <div className="max-w-lg w-full lg:max-w-2xl">
              <label htmlFor="search" className="sr-only">Search</label>
              <div className="relative text-white/80 focus-within:text-gray-500 transition-colors duration-300">
                <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
                  {/* Search Icon */}
                  <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                </div>
                <input 
                  id="search" 
                  className="block w-full bg-white/10 py-2.5 pl-10 pr-3 border border-white/20 rounded-full leading-5 text-white placeholder-white/70 hover:bg-white/20 focus:outline-none focus:bg-white focus:text-gray-900 focus:placeholder:text-gray-400 focus:ring-0 sm:text-sm transition-all duration-300 shadow-inner" 
                  placeholder="Search for groceries, milk, vegetables, puja essentials..." 
                  type="search" 
                  name="search" 
                />
              </div>
            </div>
          </div>

          {/* Right Side: Icons & Buttons */}
          <div className="flex items-center space-x-5 lg:ml-6">
            
            {/* Wishlist Logo */}
            <button className="text-white hover:bg-white/20 p-2 rounded-full transition-all duration-200" aria-label="Wishlist">
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Cart Logo */}
            <Link to="/cart" className="text-white hover:bg-white/20 p-2 rounded-full transition-all duration-200 relative" aria-label="Cart">
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {/* Notification Badge for Cart */}
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border-2 border-[#10401b]">{cartCount}</span>
              )}
            </Link>

            {/* Divider Line */}
            <div className="hidden sm:block h-6 border-l border-white/30 mx-2"></div>

            {/* Auth Buttons */}
            <div className="hidden sm:flex items-center space-x-3">
              {isLoggedIn ? (
                <button onClick={handleLogout} className="text-sm font-semibold text-white hover:bg-white/20 px-4 py-2 rounded-full transition-all duration-200">
                  Logout
                </button>
              ) : (
                <Link to="/login" className="text-sm font-semibold text-white hover:bg-white/20 px-4 py-2 rounded-full transition-all duration-200">
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;