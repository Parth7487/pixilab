
import React, { useState, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const ASSETS = [
  {
    id: 1,
    name: 'Custom Vinyl Banners',
    category: 'BANNERS',
    price: '6.99',
    size: "3' X 2'",
    image: 'https://images.unsplash.com/photo-1586035133496-d71d37449e75?auto=format&fit=crop&q=80&w=800',
    type: 'Banners'
  },
  {
    id: 2,
    name: 'Outdoor Heavy Duty',
    category: 'BANNERS',
    price: '12.99',
    size: "4' X 3'",
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800',
    type: 'Banners'
  },
  {
    id: 3,
    name: 'Pole Banners',
    category: 'BANNERS',
    price: '24.50',
    size: "2' X 4'",
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800',
    type: 'Displays'
  },
  {
    id: 4,
    name: 'Mesh Fence Banners',
    category: 'BANNERS',
    price: '9.99',
    size: "3' X 5'",
    image: 'https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?auto=format&fit=crop&q=80&w=800',
    type: 'Banners'
  },
  {
    id: 5,
    name: 'Fabric Backdrops',
    category: 'DISPLAYS',
    price: '149.00',
    size: "8' X 8'",
    image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=800',
    type: 'Displays'
  },
  {
    id: 6,
    name: 'Retractable Stands',
    category: 'DISPLAYS',
    price: '89.50',
    size: "33' X 80'",
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
    type: 'Displays'
  },
  {
    id: 7,
    name: 'Die-Cut Stickers',
    category: 'STICKERS',
    price: '0.45',
    size: "3' X 3'",
    image: 'https://images.unsplash.com/photo-1616406432452-92134329a71d?auto=format&fit=crop&q=80&w=800',
    type: 'Stickers'
  },
  {
    id: 8,
    name: 'Window Decals',
    category: 'STICKERS',
    price: '14.99',
    size: "VARIES",
    image: 'https://images.unsplash.com/photo-1606166325683-e6deb697d301?auto=format&fit=crop&q=80&w=800',
    type: 'Stickers'
  }
];

const TABS = ['Banners', 'Displays', 'Stickers'];

const SignatureAssets: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Banners');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = container.clientWidth / 2; // Scroll half view width
      const targetScroll = direction === 'left' 
        ? container.scrollLeft - scrollAmount 
        : container.scrollLeft + scrollAmount;
      
      container.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-24 bg-white border-b border-black/5 overflow-hidden">
      <div className="max-w-[2200px] mx-auto px-6 lg:px-12 xl:px-20">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.4em] text-black/40 mb-4">Featured Drops</h4>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-black">
              Signature Assets<span className="text-cyan-500">.</span>
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex gap-8 border-b border-black/10 pb-1">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-xs font-bold uppercase tracking-widest pb-4 transition-all relative ${
                  activeTab === tab ? 'text-black' : 'text-black/40 hover:text-black'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-500"></span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative group/carousel">
          
          {/* Navigation Buttons */}
          <button 
            onClick={() => scroll('left')}
            className="absolute -left-6 lg:-left-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 lg:w-16 lg:h-16 bg-white/80 backdrop-blur-md border border-black/5 shadow-2xl rounded-full flex items-center justify-center text-black/40 hover:text-black hover:scale-110 transition-all duration-300 disabled:opacity-0"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={() => scroll('right')}
            className="absolute -right-6 lg:-right-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 lg:w-16 lg:h-16 bg-white/80 backdrop-blur-md border border-black/5 shadow-2xl rounded-full flex items-center justify-center text-black/40 hover:text-black hover:scale-110 transition-all duration-300"
          >
            <ChevronRight size={24} />
          </button>

          {/* Scrollable Flex Area */}
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-12 snap-x snap-mandatory scrollbar-none"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {ASSETS.map((asset) => (
              <div 
                key={asset.id} 
                className="min-w-[85%] sm:min-w-[45%] md:min-w-[40%] lg:min-w-[28%] xl:min-w-[19%] snap-start group border border-black/5 bg-white p-6 flex flex-col justify-between h-full rounded-2xl"
              >
                {/* Image Area */}
                <div className="aspect-[4/3] bg-zinc-50 mb-8 overflow-hidden relative rounded-xl">
                  <img 
                    src={asset.image} 
                    alt={asset.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                  
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest text-black/60 border border-black/5">
                    {asset.type}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/30 mb-2">
                    {asset.category}
                  </p>
                  <h3 className="text-xl font-bold text-black mb-6 tracking-tight leading-tight min-h-[3rem]">
                    {asset.name}
                  </h3>

                  <div className="flex items-end justify-between mb-8 border-t border-black/5 pt-4">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-wider text-black/30 mb-1">Starting At</p>
                      <p className="text-3xl font-black text-black tracking-tighter">${asset.price}</p>
                    </div>
                    <div className="border border-black/10 px-2 py-1 text-[10px] font-bold text-black/60 rounded">
                      {asset.size}
                    </div>
                  </div>

                  <button className="w-full bg-black text-white py-4 text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-cyan-500 hover:text-white transition-all duration-300 shadow-lg hover:shadow-cyan-500/20">
                    Personalize
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default SignatureAssets;
