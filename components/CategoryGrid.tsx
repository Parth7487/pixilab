import React, { useState } from 'react';
import { Search, Grid, List, Star, ChevronDown, Filter, X } from 'lucide-react';

// Mock Data matching the screenshot requirements
const PRODUCTS = [
  { id: 1, name: 'Custom Vinyl Banners', category: 'Banners', price: 6.99, rating: 5, size: "3' x 2'", image: 'https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?auto=format&fit=crop&q=80&w=600' },
  { id: 2, name: 'Outdoor Heavy Duty', category: 'Banners', price: 12.99, rating: 4, size: "4' x 3'", image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600' },
  { id: 3, name: 'Pole Banners', category: 'Banners', price: 24.50, rating: 5, size: "2' x 4'", image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=600' },
  { id: 4, name: 'Mesh Fence Banners', category: 'Banners', price: 9.99, rating: 4, size: "3' x 5'", image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=600' },
  { id: 5, name: 'Step & Repeat Media', category: 'Displays', price: 89.00, rating: 5, size: "8' x 8'", image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600' },
  { id: 6, name: 'Fabric Tension Displays', category: 'Displays', price: 249.00, rating: 5, size: "10' x 8'", image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=600' },
  { id: 7, name: 'Retractable Banner Stands', category: 'Displays', price: 55.00, rating: 4, size: "33\" x 81\"", image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=600' },
  { id: 8, name: 'Industrial Safety Decals', category: 'Stickers', price: 2.50, rating: 5, size: "Var", image: 'https://images.unsplash.com/photo-1572916194726-25917812588e?auto=format&fit=crop&q=80&w=600' },
  { id: 9, name: 'Die-Cut Stickers', category: 'Stickers', price: 0.45, rating: 5, size: "2\" x 2\"", image: 'https://images.unsplash.com/photo-1616406432452-92134329a71d?auto=format&fit=crop&q=80&w=600' },
  { id: 10, name: 'Feather Flags', category: 'Flags', price: 65.00, rating: 4, size: "10 ft", image: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80&w=600' },
  { id: 11, name: 'Custom Table Covers', category: 'Table Covers', price: 115.00, rating: 5, size: "6 ft", image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=600' },
  { id: 12, name: 'Neon LED Signs', category: 'Signs', price: 180.00, rating: 5, size: "Custom", image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=600' },
];

interface CategoryGridProps {
  onSelectProduct?: (product: any) => void;
}

const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectProduct }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [priceRange, setPriceRange] = useState<string>('All Prices');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categories = ['All Categories', 'Banners', 'Displays', 'Stickers', 'Flags', 'Signs', 'Table Covers'];
  const prices = ['All Prices', 'Under $10', '$10 - $50', '$50+'];

  // Filter Logic
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'All Categories' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesPrice = true;
    if (priceRange === 'Under $10') matchesPrice = product.price < 10;
    if (priceRange === '$10 - $50') matchesPrice = product.price >= 10 && product.price <= 50;
    if (priceRange === '$50+') matchesPrice = product.price > 50;

    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <section className="bg-zinc-50 min-h-screen pb-20">
      
      {/* Header Title */}
      <div className="bg-white border-b border-black/5 pt-12 pb-12">
        <div className="max-w-[2400px] mx-auto px-6 lg:px-12">
           <div className="flex flex-col md:flex-row justify-between items-end mb-4">
              <div>
                  <h6 className="text-cyan-500 font-black text-[10px] uppercase tracking-[0.3em] mb-4">Global Inventory</h6>
                  <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                    Catalog <span className="text-black/20">Index.</span>
                  </h1>
              </div>
           </div>
        </div>
      </div>

      <div className="max-w-[2400px] mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12">
          
          {/* Sidebar Filters */}
          <aside className={`lg:w-64 flex-shrink-0 space-y-12 ${mobileFiltersOpen ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden lg:block'}`}>
            
            {mobileFiltersOpen && (
              <div className="flex justify-between items-center mb-8 lg:hidden">
                <h3 className="text-xl font-black uppercase">Filters</h3>
                <button onClick={() => setMobileFiltersOpen(false)}><X /></button>
              </div>
            )}

            {/* Search */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40">Search Asset</h4>
              <div className="relative group">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-black/30 group-focus-within:text-cyan-600 transition-colors" />
                <input 
                  type="text" 
                  placeholder="SKU / NAME..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-black/10 rounded-xl py-3 pl-12 pr-4 text-xs font-bold uppercase tracking-wide focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40">Department</h4>
              <div className="space-y-1">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full flex justify-between items-center py-2 text-left transition-colors ${selectedCategory === cat ? 'text-cyan-600 font-bold' : 'text-black/60 hover:text-black font-medium'}`}
                  >
                    <span className="text-[11px] uppercase tracking-widest">{cat}</span>
                    {selectedCategory === cat && <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40">Budget</h4>
              <div className="space-y-2">
                {prices.map(price => (
                  <label key={price} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${priceRange === price ? 'border-cyan-500' : 'border-black/20 group-hover:border-black/40'}`}>
                      {priceRange === price && <div className="w-2 h-2 rounded-full bg-cyan-500" />}
                    </div>
                    <input 
                      type="radio" 
                      name="price" 
                      className="hidden" 
                      checked={priceRange === price}
                      onChange={() => setPriceRange(price)}
                    />
                    <span className={`text-[11px] uppercase tracking-widest ${priceRange === price ? 'text-black font-bold' : 'text-black/60'}`}>{price}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sort Order */}
            <div className="space-y-4">
               <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40">Sort Order</h4>
               <button className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 flex justify-between items-center text-[11px] font-bold uppercase tracking-widest hover:border-black/30 transition-colors">
                  <span>Featured</span>
                  <ChevronDown size={14} />
               </button>
            </div>

            <button 
              onClick={() => {setSelectedCategory('All Categories'); setPriceRange('All Prices'); setSearchQuery('');}}
              className="w-full py-4 border border-black/10 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all"
            >
              Reset Filters
            </button>

          </aside>

          {/* Main Grid Area */}
          <div className="flex-1">
            
            {/* Toolbar */}
            <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl border border-black/5 shadow-sm sticky top-24 z-30">
               <p className="text-[10px] font-bold uppercase tracking-widest text-black/40">
                 Showing {filteredProducts.length} Results
               </p>
               
               <div className="flex items-center gap-4">
                 <button 
                    onClick={() => setMobileFiltersOpen(true)}
                    className="lg:hidden flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest border border-black/10 px-3 py-2 rounded-lg"
                 >
                    <Filter size={14} /> Filters
                 </button>
                 <div className="flex items-center bg-zinc-100 rounded-lg p-1 border border-black/5">
                    <button 
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white text-black shadow-sm' : 'text-black/40 hover:text-black'}`}
                    >
                      <Grid size={16} />
                    </button>
                    <button 
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white text-black shadow-sm' : 'text-black/40 hover:text-black'}`}
                    >
                      <List size={16} />
                    </button>
                 </div>
               </div>
            </div>

            {/* Products Grid - UPDATED to 5 Columns */}
            <div className={`grid gap-4 xl:gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5' : 'grid-cols-1'}`}>
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct?.(product)}
                  className={`group bg-white rounded-[1.5rem] p-4 border border-black/5 hover:border-black/10 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] transition-all duration-300 flex cursor-pointer ${viewMode === 'list' ? 'flex-row items-center gap-6 h-40' : 'flex-col h-full'}`}
                >
                  {/* Image */}
                  <div className={`relative overflow-hidden rounded-xl bg-zinc-50 ${viewMode === 'list' ? 'w-32 h-32 flex-shrink-0' : 'aspect-[4/3] w-full mb-6'}`}>
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-white/90 backdrop-blur px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest border border-black/5">
                        Quick View
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className={`flex flex-col ${viewMode === 'list' ? 'flex-1 pr-4' : 'flex-1'}`}>
                    
                    <div className="mb-1">
                      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/30">{product.category}</span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-black leading-tight mb-2 group-hover:text-cyan-600 transition-colors">
                      {product.name}
                    </h3>
                    
                    <div className="flex items-center gap-0.5 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={10} 
                          className={i < product.rating ? "text-yellow-400 fill-yellow-400" : "text-zinc-200 fill-zinc-200"} 
                        />
                      ))}
                    </div>

                    <div className="mt-auto flex justify-between items-end border-t border-black/5 pt-4">
                      <div>
                        <p className="text-[8px] font-bold uppercase tracking-wider text-black/40 mb-0.5">Starting</p>
                        <p className="text-2xl font-black tracking-tight text-black">${product.price.toFixed(2)}</p>
                      </div>
                      <div className="px-2 py-1 border border-black/10 rounded text-[9px] font-bold text-black/60 bg-zinc-50">
                        {product.size}
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
               <div className="py-20 text-center">
                 <h3 className="text-2xl font-black text-black/20 uppercase tracking-widest">No Assets Found</h3>
                 <p className="text-black/40 mt-2">Try adjusting your filters</p>
               </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
