import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCancelling, setIsCancelling] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const fetchOrderDetails = async () => {
      try {
        const token = localStorage.getItem('easybuy_token');
        const response = await fetch(`/api/orders/${id}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!response.ok) throw new Error('Failed to fetch order details');
        
        const data = await response.json();
        setOrder(data);
      } catch (error) {
        console.error(error);
        // Fallback for UI prototyping
        setTimeout(() => {
          setOrder({
            id: id || 'ORD-782912',
            date: '2026-05-01T10:30:00Z',
            expectedDelivery: '2026-05-03T18:00:00Z',
            status: 'Confirmed', // Try changing to 'Pending', 'Out for Delivery', 'Delivered', or 'Cancelled' to see UI states
            items: [
              { id: 1, name: 'Fresh Avocados', quantity: 2, price: 150, image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=150&q=80', weight: '2 pcs' },
              { id: 2, name: 'Organic Bananas', quantity: 1, price: 120, image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=150&q=80', weight: '1 kg' },
              { id: 3, name: 'Fresh Milk', quantity: 2, price: 32, image: 'https://images.unsplash.com/photo-1563636619276-23911c6bcdcb?w=150&q=80', weight: '500 ml' }
            ],
            shippingAddress: {
              name: 'John Doe',
              phone: '9876543210',
              address: '123 Green Valley, Sector 4, Near Central Park',
              pincode: '110022'
            },
            payment: {
              method: 'UPI',
              status: 'Paid'
            },
            summary: {
              subtotal: 484,
              delivery: 0,
              discount: 44,
              total: 440
            }
          });
          setIsLoading(false);
        }, 1000);
      }
    };

    fetchOrderDetails();
  }, [id]);

  const handleCancelOrder = async () => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    
    setIsCancelling(true);
    try {
      const token = localStorage.getItem('easybuy_token');
      const response = await fetch(`/api/orders/${id}/cancel`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!response.ok) throw new Error('Failed to cancel order');
      
      setOrder(prev => ({ ...prev, status: 'Cancelled' }));
    } catch (error) {
      console.error(error);
      // Fallback for UI testing
      setTimeout(() => {
        setOrder(prev => ({ ...prev, status: 'Cancelled' }));
        setIsCancelling(false);
      }, 800);
    }
  };

  // Date formatter
  const formatDate = (dateString) => {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Stepper Logic
  const steps = ['Order Placed', 'Order Confirmed', 'Out for Delivery', 'Delivered'];
  const getStepIndex = (status) => {
    switch(status) {
      case 'Pending': return 0;
      case 'Confirmed': return 1;
      case 'Out for Delivery': return 2;
      case 'Delivered': return 3;
      default: return -1; // For Cancelled
    }
  };
  
  const currentStep = getStepIndex(order?.status);

  if (isLoading) {
    return <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-500 font-medium">Loading order details...</div>;
  }

  if (!order) {
    return <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-500 font-medium">Order not found.</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 bg-gray-50 min-h-screen">
      
      {/* Header & Back Button */}
      <div className="mb-6 flex items-center justify-between">
        <button onClick={() => navigate('/orders')} className="flex items-center text-gray-600 hover:text-[#2C5F2E] font-semibold transition-colors group">
          <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Orders
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left Column: Order Status & Items */}
        <div className="lg:w-2/3 space-y-6">
          
          {/* Order Overview Card */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-extrabold text-gray-900 flex items-center gap-3">
                  Order {order.id}
                  {order.status === 'Cancelled' && (
                    <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full uppercase tracking-wider">Cancelled</span>
                  )}
                </h1>
                <p className="text-sm text-gray-500 mt-1">Placed on {formatDate(order.date)}</p>
              </div>
              {order.status !== 'Cancelled' && (
                <div className="text-left sm:text-right">
                  <p className="text-sm font-medium text-gray-500">Expected Delivery</p>
                  <p className="text-base font-bold text-[#2C5F2E]">{formatDate(order.expectedDelivery)}</p>
                </div>
              )}
            </div>

            {/* Tracking Stepper */}
            {order.status !== 'Cancelled' && (
              <div className="mt-10 mb-4 relative">
                {/* Background Line */}
                <div className="absolute top-5 left-4 right-4 h-1 bg-gray-100 rounded-full -z-10"></div>
                {/* Progress Line */}
                <div 
                  className="absolute top-5 left-4 h-1 bg-[#2C5F2E] rounded-full -z-10 transition-all duration-700"
                  style={{ width: `calc(${(currentStep / (steps.length - 1)) * 100}% - 2rem)` }}
                ></div>
                
                <div className="flex justify-between relative">
                  {steps.map((step, index) => {
                    const isCompleted = index <= currentStep;
                    const isCurrent = index === currentStep;
                    
                    return (
                      <div key={step} className="flex flex-col items-center w-1/4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-colors duration-500 z-10 ${isCompleted ? 'bg-[#2C5F2E] text-white' : 'bg-gray-200 text-gray-400'} ${isCurrent ? 'ring-4 ring-[#2C5F2E]/20 animate-pulse' : ''}`}>
                          {isCompleted ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg> : index + 1}
                        </div>
                        <span className={`mt-3 text-xs sm:text-sm font-bold text-center ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>{step}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Ordered Items List */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-extrabold text-gray-900 mb-6">Items in your order</h2>
            <div className="space-y-6">
              {order.items.map(item => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-xl p-2 border border-gray-100 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500 mt-0.5">{item.weight} &times; {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-gray-900">₹{item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Details & Summary */}
        <div className="lg:w-1/3 space-y-6">
          
          {/* Delivery & Payment Info */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-4 border-b border-gray-100">Delivery Details</h3>
            <div className="text-gray-600 space-y-1 mb-6 text-sm leading-relaxed">
              <p className="font-bold text-gray-900 text-base">{order.shippingAddress.name}</p>
              <p>{order.shippingAddress.address}</p>
              <p>Pincode: {order.shippingAddress.pincode}</p>
              <p className="pt-2 font-medium">Phone: {order.shippingAddress.phone}</p>
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-4 border-b border-gray-100">Payment Information</h3>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600 font-medium">Method: {order.payment.method}</span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${order.payment.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {order.payment.status}
              </span>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-4 border-b border-gray-100">Price Breakdown</h3>
            <div className="space-y-3 text-sm text-gray-600 mb-4">
              <div className="flex justify-between"><span>Subtotal</span><span className="font-semibold text-gray-900">₹{order.summary.subtotal}</span></div>
              <div className="flex justify-between"><span>Delivery Fee</span><span className="font-semibold text-gray-900">{order.summary.delivery === 0 ? 'Free' : `₹${order.summary.delivery}`}</span></div>
              {order.summary.discount > 0 && (
                <div className="flex justify-between text-[#2C5F2E]"><span>Discount</span><span className="font-semibold">-₹{order.summary.discount}</span></div>
              )}
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
              <span className="text-base font-bold text-gray-900">Total</span>
              <span className="text-2xl font-black text-[#2C5F2E]">₹{order.summary.total}</span>
            </div>
          </div>

          {/* Cancel Order Button */}
          {(order.status === 'Pending' || order.status === 'Confirmed') && (
            <button 
              onClick={handleCancelOrder} 
              disabled={isCancelling}
              className="w-full py-3.5 px-4 bg-white border-2 border-red-100 text-red-600 font-bold rounded-xl hover:bg-red-50 hover:border-red-200 transition-colors shadow-sm disabled:opacity-50 flex justify-center items-center active:scale-95 duration-200"
            >
              {isCancelling ? 'Cancelling...' : 'Cancel Order'}
            </button>
          )}

        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;