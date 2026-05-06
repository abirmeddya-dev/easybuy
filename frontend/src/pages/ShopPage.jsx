import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();

  // State for Filters
  const initialCategory = searchParams.get('category');
  const [selectedCategories, setSelectedCategories] = useState(initialCategory ? [initialCategory] : []);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [discountFilter, setDiscountFilter] = useState('all'); // 'all', '10', '25'
  const [inStockOnly, setInStockOnly] = useState(false);
  
  // State for Sorting & View
  const [sort, setSort] = useState('popularity'); // 'popularity', 'newest', 'price_asc', 'price_desc'
  const [view, setView] = useState('grid'); // 'grid', 'list'
  const [page, setPage] = useState(1);

  // Data States
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);

  // Mobile Filter Drawer State
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category) 
        : [...prev, category]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setMaxPrice(1000);
    setDiscountFilter('all');
    setInStockOnly(false);
    setSort('popularity');
    setSearchParams({}); // Clear URL params
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      
      // Build Query String
      const queryParams = new URLSearchParams({
        categories: selectedCategories.join(','),
        maxPrice: maxPrice,
        discount: discountFilter,
        inStock: inStockOnly,
        sort: sort,
        page: page
      }).toString();

      try {
        const response = await fetch(`/api/products?${queryParams}`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setProducts(data.products);
        setTotalProducts(data.total);
      } catch (error) {
        console.error("API failed, falling back to dummy data filtering:", error);
        
        // --- UI Prototyping Fallback ---
        setTimeout(() => {
          let dummyData = [
            { id: 1, name: 'Organic Bananas', category: 'Fruits', price: 120, originalPrice: 150, discountPercent: 20, image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=500&q=80', weight: '1 kg', inStock: true },
            { id: 2, name: 'Fresh Spinach', category: 'Vegetables', price: 45, originalPrice: 60, discountPercent: 25, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&q=80', weight: '500 g', inStock: true },
            { id: 3, name: 'Fresh Milk', category: 'Dairy', price: 32, originalPrice: 32, discountPercent: 0, image: 'https://images.unsplash.com/photo-1563636619276-23911c6bcdcb?w=500&q=80', weight: '500 ml', inStock: false },
            { id: 4, name: 'Red Roses Bouquet', category: 'Flowers', price: 250, originalPrice: 300, discountPercent: 16, image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=500&q=80', weight: '1 bunch', inStock: true },
            { id: 5, name: 'Farm Fresh Eggs', category: 'Dairy', price: 80, originalPrice: 90, discountPercent: 11, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500&q=80', weight: '6 pcs', inStock: true },
            { id: 6, name: 'Red Apples', category: 'Fruits', price: 180, originalPrice: 220, discountPercent: 18, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fa6c?w=500&q=80', weight: '1 kg', inStock: true },
            { id: 7, name: 'Fresh Broccoli', category: 'Vegetables', price: 70, originalPrice: 70, discountPercent: 0, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500&q=80', weight: '1 pc', inStock: true },
            { id: 8, name: 'Marigold Garland', category: 'Flowers', price: 100, originalPrice: 120, discountPercent: 16, image: 'https://images.unsplash.com/photo-1603525287311-66ea19e1b782?w=500&q=80', weight: '1 pc', inStock: false },
            { id: 9, name: 'Whole Wheat Bread', category: 'Dairy', price: 55, originalPrice: 65, discountPercent: 15, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80', weight: '400 g', inStock: true },
            { id: 10, name: 'Fresh Avocados', category: 'Fruits', price: 150, originalPrice: 180, discountPercent: 16, image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&q=80', weight: '2 pcs', inStock: true },
          ];

          // Client-side filtering for prototyping
          if (selectedCategories.length > 0) {
            dummyData = dummyData.filter(p => selectedCategories.includes(p.category));
          }
          dummyData = dummyData.filter(p => p.price <= maxPrice);
          if (inStockOnly) dummyData = dummyData.filter(p => p.inStock);
          if (discountFilter === '10') dummyData = dummyData.filter(p => p.discountPercent >= 10);
          if (discountFilter === '25') dummyData = dummyData.filter(p => p.discountPercent >= 25);

          // Client-side sorting
          if (sort === 'price_asc') dummyData.sort((a, b) => a.price - b.price);
          if (sort === 'price_desc') dummyData.sort((a, b) => b.price - a.price);
          if (sort === 'newest') dummyData.sort((a, b) => b.id - a.id);

          setProducts(dummyData);
          setTotalProducts(dummyData.length);
          setIsLoading(false);
        }, 800);
      }
    };

    fetchProducts();
  }, [selectedCategories, maxPrice, discountFilter, inStockOnly, sort, page]);

  const FiltersContent = () => (
    <div className="space-y-8">
      <div className="flex justify-between items-center pb-4 border-b border-gray-100">
        <h3 className="font-bold text-gray-900 text-lg">Filters</h3>
        <button onClick={clearFilters} className="text-sm font-semibold text-red-500 hover:text-red-600 transition-colors">Clear All</button>
      </div>

      {/* Categories */}
      <div>
        <h4 className="font-bold text-gray-900 mb-3">Categories</h4>
        <div className="space-y-2">
          {['Vegetables', 'Fruits', 'Dairy', 'Flowers'].map(cat => (
            <label key={cat} className="flex items-center cursor-pointer group">
              <input type="checkbox" checked={selectedCategories.includes(cat)} onChange={() => handleCategoryChange(cat)} className="w-4 h-4 text-[#2C5F2E] border-gray-300 rounded focus:ring-[#2C5F2E]" />
              <span className="ml-3 text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-bold text-gray-900">Price</h4>
          <span className="text-sm font-bold text-[#2C5F2E]">Up to ₹{maxPrice}</span>
        </div>
        <input type="range" min="0" max="1000" step="50" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-[#2C5F2E] h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>₹0</span>
          <span>₹1000</span>
        </div>
      </div>

      {/* Discount */}
      <div>
        <h4 className="font-bold text-gray-900 mb-3">Discount</h4>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer group">
            <input type="radio" name="discount" value="all" checked={discountFilter === 'all'} onChange={(e) => setDiscountFilter(e.target.value)} className="w-4 h-4 text-[#2C5F2E] border-gray-300 focus:ring-[#2C5F2E]" />
            <span className="ml-3 text-sm text-gray-600 group-hover:text-gray-900">Any Discount</span>
          </label>
          <label className="flex items-center cursor-pointer group">
            <input type="radio" name="discount" value="10" checked={discountFilter === '10'} onChange={(e) => setDiscountFilter(e.target.value)} className="w-4 h-4 text-[#2C5F2E] border-gray-300 focus:ring-[#2C5F2E]" />
            <span className="ml-3 text-sm text-gray-600 group-hover:text-gray-900">10% and above</span>
          </label>
          <label className="flex items-center cursor-pointer group">
            <input type="radio" name="discount" value="25" checked={discountFilter === '25'} onChange={(e) => setDiscountFilter(e.target.value)} className="w-4 h-4 text-[#2C5F2E] border-gray-300 focus:ring-[#2C5F2E]" />
            <span className="ml-3 text-sm text-gray-600 group-hover:text-gray-900">25% and above</span>
          </label>
        </div>
      </div>

      {/* Availability */}
      <div>
        <h4 className="font-bold text-gray-900 mb-3">Availability</h4>
        <label className="flex items-center cursor-pointer group">
          <div className="relative">
            <input type="checkbox" className="sr-only" checked={inStockOnly} onChange={() => setInStockOnly(!inStockOnly)} />
            <div className={`block w-10 h-6 rounded-full transition-colors ${inStockOnly ? 'bg-[#2C5F2E]' : 'bg-gray-200'}`}></div>
            <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${inStockOnly ? 'translate-x-4' : ''}`}></div>
          </div>
          <span className="ml-3 text-sm text-gray-600 group-hover:text-gray-900">In Stock Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-gray-50 min-h-screen">
      
      {/* Breadcrumb */}
      <nav className="text-sm font-medium text-gray-500 mb-6 flex items-center">
        <Link to="/" className="hover:text-[#2C5F2E] transition-colors">Home</Link>
        <svg className="w-4 h-4 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        <span className="text-gray-900">Shop All</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Desktop Sidebar Filters */}
        <div className="hidden lg:block w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
            <FiltersContent />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1">
          
          {/* Top Bar */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
              <button onClick={() => setIsMobileFilterOpen(true)} className="lg:hidden flex items-center gap-2 text-gray-700 font-semibold px-4 py-2 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-200">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
                Filters
              </button>
              <span className="text-gray-600 font-medium">Showing <span className="text-gray-900 font-bold">{totalProducts}</span> products</span>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 hidden sm:block">Sort by:</span>
                <select value={sort} onChange={e => setSort(e.target.value)} className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-[#2C5F2E] focus:border-[#2C5F2E] block p-2 outline-none font-medium cursor-pointer">
                  <option value="popularity">Popularity</option>
                  <option value="newest">Newest Arrivals</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
              </div>

              <div className="hidden sm:flex bg-gray-50 border border-gray-200 rounded-xl p-1">
                <button onClick={() => setView('grid')} className={`p-1.5 rounded-lg transition-colors ${view === 'grid' ? 'bg-white shadow-sm text-[#2C5F2E]' : 'text-gray-400 hover:text-gray-600'}`}>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
                </button>
                <button onClick={() => setView('list')} className={`p-1.5 rounded-lg transition-colors ${view === 'list' ? 'bg-white shadow-sm text-[#2C5F2E]' : 'text-gray-400 hover:text-gray-600'}`}>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
                </button>
              </div>
            </div>
          </div>

          {/* Product Grid / List */}
          {isLoading ? (
            <div className={`grid gap-4 sm:gap-6 ${view === 'grid' ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1'}`}>
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className={`bg-white border border-gray-100 rounded-2xl p-4 flex ${view === 'grid' ? 'flex-col' : 'flex-row items-center gap-6'}`}>
                  <div className={`bg-gray-200 animate-pulse rounded-xl ${view === 'grid' ? 'w-full h-40 mb-4' : 'w-32 h-32'}`}></div>
                  <div className="flex-1 space-y-3 w-full">
                    <div className="h-3 bg-gray-200 animate-pulse w-1/4 rounded"></div>
                    <div className="h-5 bg-gray-200 animate-pulse w-3/4 rounded"></div>
                    <div className="h-6 bg-gray-200 animate-pulse w-1/3 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100">
              <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl" role="img" aria-label="sad face">🛒</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-500 mb-8 max-w-sm">We couldn't find anything matching your current filters. Try adjusting them or clear all filters.</p>
              <button onClick={clearFilters} className="bg-[#2C5F2E] text-white font-bold py-3 px-8 rounded-xl hover:bg-[#1f4220] transition-colors shadow-lg active:scale-95 duration-200">
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className={`grid gap-4 sm:gap-6 ${view === 'grid' ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1'}`}>
                {products.map((product) => (
                  <Link to={`/product/${product.id}`} key={product.id} className={`bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 group ${view === 'list' ? 'flex flex-row p-4 gap-6 items-center' : 'flex flex-col'}`}>
                    
                    <div className={`relative bg-gray-50 flex items-center justify-center overflow-hidden ${view === 'list' ? 'w-32 h-32 sm:w-40 sm:h-40 rounded-xl p-2 shrink-0' : 'h-40 sm:h-48 p-4'}`}>
                      <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300 mix-blend-multiply" />
                      {product.discountPercent > 0 && (
                        <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wider">
                          {product.discountPercent}% OFF
                        </div>
                      )}
                      {!product.inStock && (
                        <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
                          <span className="bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Out of Stock</span>
                        </div>
                      )}
                    </div>
                    
                    <div className={`flex flex-col flex-grow ${view === 'list' ? 'justify-center' : 'p-4'}`}>
                      <span className="text-xs font-medium text-gray-400 mb-1">{product.weight}</span>
                      <h3 className="font-semibold text-gray-800 text-sm sm:text-base line-clamp-2 mb-2 leading-tight">
                        {product.name}
                      </h3>
                      
                      <div className={`flex items-center gap-4 ${view === 'list' ? 'flex-row' : 'flex-col sm:flex-row mt-auto'}`}>
                        <div className="flex flex-col flex-grow">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-gray-900 text-lg">₹{product.price}</span>
                            {product.originalPrice > product.price && (
                              <span className="text-xs text-gray-400 line-through font-medium">₹{product.originalPrice}</span>
                            )}
                          </div>
                        </div>
                        
                        <button 
                          onClick={(e) => { e.preventDefault(); addToCart(product); }} 
                          disabled={!product.inStock}
                          className={`bg-emerald-50 text-[#10401b] border border-[#10401b]/20 font-bold py-2 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${view === 'list' ? 'px-6' : 'w-full'}`}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                          Add
                        </button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-12 flex justify-center">
                <nav className="flex items-center gap-2">
                  <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                  </button>
                  {[1, 2, 3].map(num => (
                    <button key={num} onClick={() => setPage(num)} className={`w-10 h-10 rounded-lg font-bold transition-colors ${page === num ? 'bg-[#2C5F2E] text-white shadow-md' : 'border border-gray-200 text-gray-700 hover:bg-gray-50'}`}>
                      {num}
                    </button>
                  ))}
                  <button onClick={() => setPage(p => p + 1)} className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </button>
                </nav>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mobile Filters Bottom Sheet */}
      <div className={`fixed inset-0 z-[60] transition-opacity duration-300 lg:hidden ${isMobileFilterOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileFilterOpen(false)}></div>
        <div className={`absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 transition-transform duration-300 transform max-h-[85vh] overflow-y-auto ${isMobileFilterOpen ? 'translate-y-0' : 'translate-y-full'}`}>
          <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
          <FiltersContent />
          <button onClick={() => setIsMobileFilterOpen(false)} className="w-full mt-8 bg-[#2C5F2E] text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform">
            Apply Filters
          </button>
        </div>
      </div>

    </div>
  );
};

export default ShopPage;