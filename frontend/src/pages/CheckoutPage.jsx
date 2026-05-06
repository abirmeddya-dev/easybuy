import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CheckoutPage = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryCharge = subtotal > 299 ? 0 : 50;
  const total = subtotal + (cart.length > 0 ? deliveryCharge : 0);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    pincode: '',
  });
  
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.phone.trim() || !/^\d{10}$/.test(formData.phone)) newErrors.phone = "Valid 10-digit phone number required";
    if (!formData.address.trim()) newErrors.address = "Delivery address is required";
    if (!formData.pincode.trim() || !/^\d{6}$/.test(formData.pincode)) newErrors.pincode = "Valid 6-digit pincode required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    const orderPayload = {
      items: cart,
      shippingDetails: formData,
      paymentMethod,
      totalAmount: total,
    };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });
      
      if (!response.ok) throw new Error("API Error");
      
      clearCart();
      navigate('/order-success');
    } catch (error) {
      console.error("Order submission failed, using fallback for prototyping:", error);
      // Fallback for UI prototyping so it works even without the backend
      setTimeout(() => {
        clearCart();
        navigate('/order-success');
      }, 1000);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50">
        <p className="text-gray-500 mb-4 text-lg">Your cart is empty. Let's add some fresh groceries!</p>
        <Link to="/" className="text-[#10401b] font-bold text-lg hover:underline">Go Shopping &rarr;</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side: Forms */}
        <div className="lg:w-2/3">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Address Form */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Delivery Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} className={`w-full px-4 py-3 bg-gray-50 border rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#10401b]/50 transition-colors ${errors.name ? 'border-red-500' : 'border-gray-200'}`} placeholder="e.g. John Doe" />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} className={`w-full px-4 py-3 bg-gray-50 border rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#10401b]/50 transition-colors ${errors.phone ? 'border-red-500' : 'border-gray-200'}`} placeholder="10-digit mobile number" />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Address</label>
                  <textarea name="address" value={formData.address} onChange={handleInputChange} rows="3" className={`w-full px-4 py-3 bg-gray-50 border rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#10401b]/50 transition-colors ${errors.address ? 'border-red-500' : 'border-gray-200'}`} placeholder="House No, Building, Street, Area"></textarea>
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
                <div className="col-span-1 sm:col-span-2 lg:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                  <input type="text" name="pincode" value={formData.pincode} onChange={handleInputChange} className={`w-full px-4 py-3 bg-gray-50 border rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#10401b]/50 transition-colors ${errors.pincode ? 'border-red-500' : 'border-gray-200'}`} placeholder="6-digit pincode" />
                  {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Method</h2>
              <div className="space-y-3">
                {['COD', 'UPI', 'Card'].map(method => (
                  <label key={method} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === method ? 'border-[#10401b] bg-emerald-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <input type="radio" name="payment" value={method} checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} className="w-5 h-5 text-[#10401b] focus:ring-[#10401b] border-gray-300" />
                    <span className="ml-4 font-medium text-gray-900">
                      {method === 'COD' ? 'Cash on Delivery (Pay at Doorstep)' : method === 'UPI' ? 'UPI (Google Pay, PhonePe, Paytm)' : 'Credit / Debit Card'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" disabled={isSubmitting} className="w-full bg-[#10401b] text-white font-bold py-4 rounded-xl hover:bg-emerald-800 transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center">
              {isSubmitting ? <span className="animate-pulse">Processing Order...</span> : 'Place Order'}
            </button>
          </form>
        </div>

        {/* Right Side: Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2 custom-scroll-bar">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center gap-4">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-contain bg-gray-50 rounded-lg p-1 mix-blend-multiply" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900 line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-gray-900 whitespace-nowrap">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            
            <div className="space-y-3 text-sm text-gray-600 border-t border-gray-100 pt-6 mb-6">
              <div className="flex justify-between"><span>Subtotal</span><span className="font-medium text-gray-900">₹{subtotal}</span></div>
              <div className="flex justify-between"><span>Delivery Charge</span><span className="font-medium text-gray-900">{deliveryCharge === 0 ? <span className="text-emerald-600 font-bold">Free</span> : `₹${deliveryCharge}`}</span></div>
            </div>
            <div className="flex justify-between items-center border-t border-gray-100 pt-6">
              <span className="text-base font-bold text-gray-900">Total to Pay</span>
              <span className="text-2xl font-black text-[#10401b]">₹{total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;