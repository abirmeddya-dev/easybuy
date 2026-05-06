import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sort, setSort] = useState('popularity');
  const [subCategory, setSubCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    setSubCategory('All'); // Reset subcategory filter when the main category changes
  }, [categoryName]);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      
      const queryParams = new URLSearchParams({
        category: categoryName,
        subcategory: subCategory !== 'All' ? subCategory : '',
        sort: sort
      }).toString();

      try {
        const response = await fetch(`/api/products?${queryParams}`);
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setProducts(data.products || data || []); 
      } catch (error) {
        console.error("API failed, falling back to dummy data:", error);
        // --- UI Prototyping Fallback ---
        setTimeout(() => {
          let dummyData = [];
          
          if (categoryName.toLowerCase() === 'fruits') {
            dummyData = [
              { id: 1, name: 'Organic Bananas', price: 120, originalPrice: 150, discountPercent: 20, image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=500&q=80', weight: '1 kg', inStock: true, subcategory: 'Tropical' },
              { id: 2, name: 'Red Apples', price: 180, originalPrice: 220, discountPercent: 18, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fa6c?w=500&q=80', weight: '1 kg', inStock: true, subcategory: 'All' },
              { id: 3, name: 'Sweet Strawberries', price: 250, originalPrice: 300, discountPercent: 15, image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500&q=80', weight: '250 g', inStock: true, subcategory: 'Berries' },
            ];
          } else if (categoryName.toLowerCase() === 'vegetables') {
            dummyData = [
              { id: 4, name: 'Fresh Spinach', price: 45, originalPrice: 60, discountPercent: 25, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&q=80', weight: '500 g', inStock: true, subcategory: 'Leafy' },
              { id: 5, name: 'Fresh Broccoli', price: 70, originalPrice: 70, discountPercent: 0, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500&q=80', weight: '1 pc', inStock: true, subcategory: 'Exotic' },
            ];
          } else {
            dummyData = [
              { id: 6, name: `Fresh ${categoryName} Item`, price: 100, originalPrice: 120, discountPercent: 16, image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&q=80', weight: '1 unit', inStock: true, subcategory: 'Premium' },
            ];
          }

          if (subCategory !== 'All') {
            dummyData = dummyData.filter(p => p.subcategory === subCategory);
          }

          if (sort === 'price_asc') dummyData.sort((a, b) => a.price - b.price);
          if (sort === 'price_desc') dummyData.sort((a, b) => b.price - a.price);
          if (sort === 'discount') dummyData.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
          if (sort === 'newest') dummyData.sort((a, b) => b.id - a.id);

          setProducts(dummyData);
          setIsLoading(false);
        }, 600);
      }
    };

    fetchProducts();
  }, [categoryName, subCategory, sort]);

  // Dynamic theming based on current category
  const getCategoryStyles = () => {
    const cat = categoryName?.toLowerCase() || '';
    if (cat.includes('vegetable')) return { bg: 'from-green-500 to-[#2C5F2E]', icon: '🥦', subs: ['All', 'Leafy', 'Root', 'Gourds', 'Exotic'], img: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=1000&q=80' };
    if (cat.includes('fruit')) return { bg: 'from-orange-400 to-red-500', icon: '🍎', subs: ['All', 'Citrus', 'Berries', 'Tropical', 'Melons'], img: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1000&q=80' };
    if (cat.includes('dairy')) return { bg: 'from-blue-400 to-indigo-600', icon: '🥛', subs: ['All', 'Milk', 'Cheese', 'Butter', 'Yogurt'], img: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=1000&q=80' };
    if (cat.includes('flower')) return { bg: 'from-pink-400 to-rose-500', icon: '🌸', subs: ['All', 'Roses', 'Marigolds', 'Lilies', 'Orchids'], img: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=1000&q=80' };
    return { bg: 'from-[#2C5F2E] to-[#10401b]', icon: '🛒', subs: ['All', 'Daily', 'Premium', 'Organic'], img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&q=80' };
  };

  const { bg, icon, subs, img } = getCategoryStyles();

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      
      {/* Category Hero Banner */}
      <div className={`relative w-full h-48 sm:h-64 overflow-hidden bg-gradient-to-r ${bg}`}>
        <div className="absolute inset-0 opacity-30 mix-blend-overlay">
          <img src={img} alt={categoryName} className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4 text-center z-10">
          <span className="text-4xl sm:text-5xl mb-2 drop-shadow-md">{icon}</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight drop-shadow-lg capitalize">
            {categoryName}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        
        {/* Subcategories Horizontal Scroll */}
        <div className="bg-white rounded-2xl shadow-sm p-2 sm:p-3 flex overflow-x-auto gap-2 mb-8 custom-scroll-bar">
          {subs.map((sub) => (
            <button
              key={sub}
              onClick={() => setSubCategory(sub)}
              className={`px-5 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all duration-200 ${subCategory === sub ? 'bg-[#2C5F2E] text-white shadow-md' : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Top Bar: Count & Sort */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <p className="text-gray-600 font-medium">
            Showing <span className="font-bold text-gray-900">{products.length}</span> products
          </p>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-sm text-gray-500 font-medium hidden sm:block">Sort by:</span>
            <select 
              value={sort} 
              onChange={(e) => setSort(e.target.value)} 
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-[#2C5F2E] focus:border-[#2C5F2E] block p-2.5 w-full sm:w-auto outline-none font-semibold shadow-sm cursor-pointer"
            >
              <option value="popularity">Popularity</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>

        {/* Product Grid / Loading / Empty */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
              <div key={n} className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col animate-pulse">
                <div className="bg-gray-200 w-full h-32 sm:h-40 rounded-xl mb-4"></div>
                <div className="h-3 bg-gray-200 w-1/4 rounded mb-3"></div>
                <div className="h-4 bg-gray-200 w-3/4 rounded mb-4"></div>
                <div className="mt-auto flex justify-between items-center">
                  <div className="h-5 bg-gray-200 w-1/3 rounded"></div>
                  <div className="h-8 bg-gray-200 w-1/3 rounded-xl"></div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100 mt-8">
            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-4 text-3xl">
              {icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 mb-6 max-w-md">We couldn't find any {subCategory !== 'All' ? subCategory.toLowerCase() : ''} {categoryName.toLowerCase()} at the moment.</p>
            <button 
              onClick={() => { setSubCategory('All'); setSort('popularity'); }}
              className="bg-[#2C5F2E] text-white font-bold py-2.5 px-6 rounded-xl hover:bg-[#1f4220] transition-colors shadow-md active:scale-95"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300 group flex flex-col">
                <div className="relative h-40 sm:h-48 overflow-hidden bg-gray-50 flex items-center justify-center p-4">
                  <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300 mix-blend-multiply" />
                  {product.discountPercent > 0 && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wider">
                      {product.discountPercent}% OFF
                    </div>
                  )}
                  {product.inStock === false && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
                      <span className="bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Out of Stock</span>
                    </div>
                  )}
                </div>
                
                <div className="p-4 flex flex-col flex-grow">
                  <span className="text-xs font-medium text-gray-400 mb-1">{product.weight}</span>
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base line-clamp-2 min-h-[40px] sm:min-h-[48px] mb-2 leading-tight">{product.name}</h3>
                  
                  <div className="mt-auto">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-bold text-gray-900 text-lg">₹{product.price}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-gray-400 line-through font-medium">₹{product.originalPrice}</span>
                      )}
                    </div>
                    <button 
                      onClick={(e) => { e.preventDefault(); addToCart(product); }}
                      disabled={product.inStock === false} 
                      className="w-full bg-emerald-50 text-[#10401b] border border-[#10401b]/20 font-bold py-2 rounded-xl hover:bg-[#10401b] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg> Add
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;