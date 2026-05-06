import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryCharge = subtotal > 299 ? 0 : 50;
  const total = subtotal + (cart.length > 0 ? deliveryCharge : 0);

  // Empty Cart State
  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center text-center bg-white min-h-[60vh] justify-center rounded-2xl shadow-sm mt-8">
        <svg className="w-32 h-32 text-gray-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
        </svg>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Discover farm-fresh groceries and essentials.</p>
        <Link to="/" className="bg-[#10401b] text-white font-bold py-3 px-8 rounded-full hover:bg-emerald-800 transition-colors shadow-lg">Start Shopping</Link>
      </div>
    );
  }

  // Populated Cart State
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side: Cart Items List */}
        <div className="lg:w-2/3 flex flex-col gap-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6 relative">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-contain rounded-xl bg-gray-50 p-2 mix-blend-multiply" />
              
              <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left w-full">
                <h3 className="font-bold text-gray-900 text-lg mb-1">{item.name}</h3>
                <span className="text-sm text-gray-500 mb-3">{item.weight}</span>
                <div className="flex items-center justify-between w-full">
                  <span className="font-extrabold text-xl text-gray-900">₹{item.price}</span>
                  
                  {/* Quantity Selector */}
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden h-10">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-10 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 font-medium">-</button>
                    <span className="w-10 h-full flex items-center justify-center font-bold text-gray-900 border-x border-gray-300 text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-10 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 font-medium">+</button>
                  </div>
                </div>
              </div>

              {/* Remove Button */}
              <button onClick={() => removeFromCart(item.id)} className="absolute top-4 right-4 sm:relative sm:top-auto sm:right-auto text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors" aria-label="Remove item">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              </button>
            </div>
          ))}
        </div>

        {/* Right Side: Price Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            <div className="space-y-4 text-gray-600 mb-6 border-b border-gray-100 pb-6">
              <div className="flex justify-between"><span>Subtotal</span><span className="font-semibold text-gray-900">₹{subtotal}</span></div>
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="font-semibold text-gray-900">{deliveryCharge === 0 ? <span className="text-emerald-600 font-bold">Free</span> : `₹${deliveryCharge}`}</span>
              </div>
              {subtotal < 299 && <p className="text-xs text-emerald-600 mt-1">Add items worth ₹{299 - subtotal} more to get free delivery!</p>}
            </div>
            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold text-gray-900">Total</span>
              <span className="text-2xl font-black text-gray-900">₹{total}</span>
            </div>
            <Link to="/checkout" className="w-full bg-[#10401b] text-white font-bold py-4 rounded-xl hover:bg-emerald-800 transition-colors shadow-lg flex justify-center items-center gap-2 active:scale-95 duration-200">
              Proceed to Checkout <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;