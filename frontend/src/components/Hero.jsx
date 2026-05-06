import React from 'react';

const Hero = () => {
  return (
    <div className="relative w-full h-[300px] md:h-[350px] flex items-center justify-center overflow-hidden border-t-2 border-[#08240f]">
      
      {/* Inline styles for custom smooth floating animations */}
      <style>
        {`
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
          }
          @keyframes float-medium {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-18px); }
          }
        `}
      </style>

      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80&w=2000" 
          alt="Fresh farm groceries and vegetables" 
          className="w-full h-full object-cover"
        />
        {/* Subtle overlay to make text readable against the lighter image */}
        <div className="absolute inset-0 bg-[#10401b]/50 mix-blend-multiply"></div>
      </div>

      {/* Animated Floating Elements - Left Side */}
      <div className="hidden md:block absolute left-12 lg:left-24 top-1/2 -translate-y-1/2 z-20">
        <div className="relative w-32 h-32 lg:w-40 lg:h-40">
          
          {/* Floating Card: Premium */}
          <div 
            className="absolute -top-8 -left-4 lg:-top-10 lg:-left-6 bg-white/20 backdrop-blur-md border border-white/30 px-2 py-1.5 lg:px-3 lg:py-2 rounded-xl lg:rounded-2xl shadow-2xl flex flex-col items-center transform transition-transform hover:scale-110 cursor-default"
            style={{ animation: 'float-medium 4.5s ease-in-out infinite' }}
          >
            <div className="bg-white/90 p-1 lg:p-1.5 rounded-full mb-1 shadow-sm">
              <span className="text-lg lg:text-xl" role="img" aria-label="star">🌟</span>
            </div>
            <span className="text-white text-[7px] lg:text-[9px] font-extrabold tracking-wider uppercase drop-shadow-md">Premium</span>
          </div>

          {/* Floating Card: Dairy */}
          <div 
            className="absolute top-16 left-12 lg:top-20 lg:left-16 bg-white/20 backdrop-blur-md border border-white/30 px-2 py-1.5 lg:px-3 lg:py-2 rounded-xl lg:rounded-2xl shadow-2xl flex flex-col items-center transform transition-transform hover:scale-110 cursor-default"
            style={{ animation: 'float-slow 5.5s ease-in-out infinite' }}
          >
            <div className="bg-white/90 p-1 lg:p-1.5 rounded-full mb-1 shadow-sm">
              <span className="text-lg lg:text-xl" role="img" aria-label="milk">🥛</span>
            </div>
            <span className="text-white text-[7px] lg:text-[9px] font-extrabold tracking-wider uppercase drop-shadow-md">Fresh Dairy</span>
          </div>
          
        </div>
      </div>

      {/* Animated Floating Elements - Right Side */}
      <div className="hidden md:block absolute right-12 lg:right-24 top-1/2 -translate-y-1/2 z-20">
        <div className="relative w-32 h-32 lg:w-40 lg:h-40">
          
          {/* Floating Card 1: Organic */}
          <div 
            className="absolute -top-8 -right-4 lg:-top-10 lg:-right-6 bg-white/20 backdrop-blur-md border border-white/30 px-2 py-1.5 lg:px-3 lg:py-2 rounded-xl lg:rounded-2xl shadow-2xl flex flex-col items-center transform transition-transform hover:scale-110 cursor-default"
            style={{ animation: 'float-slow 4s ease-in-out infinite' }}
          >
            <div className="bg-white/90 p-1 lg:p-1.5 rounded-full mb-1 shadow-sm">
              <span className="text-lg lg:text-xl" role="img" aria-label="leaf">🌿</span>
            </div>
            <span className="text-white text-[7px] lg:text-[9px] font-extrabold tracking-wider uppercase drop-shadow-md">100% Organic</span>
          </div>

          {/* Floating Card 2: Delivery */}
          <div 
            className="absolute top-16 right-12 lg:top-20 lg:right-16 bg-white/20 backdrop-blur-md border border-white/30 px-2 py-1.5 lg:px-3 lg:py-2 rounded-xl lg:rounded-2xl shadow-2xl flex flex-col items-center transform transition-transform hover:scale-110 cursor-default"
            style={{ animation: 'float-medium 5s ease-in-out infinite' }}
          >
            <div className="bg-white/90 p-1 lg:p-1.5 rounded-full mb-1 shadow-sm">
              <span className="text-lg lg:text-xl" role="img" aria-label="scooter">🛵</span>
            </div>
            <span className="text-white text-[7px] lg:text-[9px] font-extrabold tracking-wider uppercase drop-shadow-md">Fast Delivery</span>
          </div>
          
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-lg mb-4">
          Fresh from the farm <br /> to your doorstep
        </h1>
        
        <p className="text-xl md:text-2xl font-semibold text-white/90 drop-shadow-md mb-8 tracking-wide">
          Vegetables &middot; Fruits &middot; Dairy &middot; Flowers
        </p>

        <div className="inline-block bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-lg py-3 px-8 rounded-full shadow-lg cursor-default">
          Free delivery above ₹199
        </div>
      </div>
    </div>
  );
};

export default Hero;