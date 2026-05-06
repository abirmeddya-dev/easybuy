import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ActiveOrderTracker = () => {
  const [activeOrder, setActiveOrder] = useState(null);

  useEffect(() => {
    // For prototyping: We mock an active order check. 
    // In production, this would call an API like /api/orders/active
    setActiveOrder({
      id: 'ORD-782912',
      status: 'Out for Delivery',
      eta: '12 mins',
      progress: 85, // 85% complete
      driver: 'Ramesh'
    });
  }, []);

  if (!activeOrder) return null;

  return (
    <div className="fixed bottom-[72px] left-0 w-full z-40 pointer-events-none px-4">
      <div className="max-w-xl mx-auto pointer-events-auto">
        <div className="bg-emerald-50 rounded-full p-1.5 pr-2.5 shadow-lg border border-[#10401b]/20 flex items-center justify-between gap-3 text-gray-800">
          
          {/* Icon and ETA */}
          <div className="flex items-center gap-3 flex-1 overflow-hidden pl-1">
            <div className="w-8 h-8 bg-emerald-50 rounded-full flex items-center justify-center shrink-0 border border-emerald-100">
              <span className="text-base animate-bounce" role="img" aria-label="scooter">🛵</span>
            </div>
            <div className="flex items-center gap-2 truncate">
              <h3 className="font-bold text-sm tracking-tight text-[#10401b] whitespace-nowrap">Arriving in {activeOrder.eta}</h3>
              <span className="hidden sm:inline text-xs text-gray-500 font-medium whitespace-nowrap truncate">• {activeOrder.status}</span>
              <span className="relative flex h-2 w-2 shrink-0 ml-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2C5F2E]"></span>
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="hidden md:block w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden shrink-0">
            <div className="h-full bg-[#2C5F2E] rounded-full relative" style={{ width: `${activeOrder.progress}%` }}></div>
          </div>

          {/* Action Button */}
          <Link to={`/orders/${activeOrder.id}`} className="px-4 py-1.5 bg-[#2C5F2E] text-white font-bold text-xs rounded-full hover:bg-[#10401b] transition-colors shadow-sm text-center shrink-0 whitespace-nowrap active:scale-95 duration-200">
            Track
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ActiveOrderTracker;