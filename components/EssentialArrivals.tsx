
import React, { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const ESSENTIALS = [
  {
    id: 1,
    name: 'Rectangle Flags',
    oldPrice: 20.00,
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 2,
    name: 'Custom Canopy Tents 10 x 10',
    oldPrice: 441.67,
    price: 265.00,
    image: 'https://images.unsplash.com/photo-1565538950580-60b63e8a55cc?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 3,
    name: 'Car Flags',
    oldPrice: 11.65,
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1556740714-a8395b3bf3ea?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 4,
    name: 'Roll Up Banner Stands',
    oldPrice: 97.53,
    price: 58.52,
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 5,
    name: '8ft x 8ft Step and Repeat Banners',
    oldPrice: 231.67,
    price: 139.00,
    image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=600'
  }
];

const ARRIVALS = [
  {
    id: 6,
    name: 'Portable LED Digital Display Signage with Floor Stand',
    oldPrice: 1915.00,
    price: 1149.00,
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 7,
    name: 'Portable LED Digital Display Signage with Wheels',
    oldPrice: 3165.00,
    price: 1899.00,
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 8,
    name: 'Portable LED Wall Mount Digital Display Signage',
    oldPrice: 1581.67,
    price: 949.00,
    image: 'https://images.unsplash.com/photo-1552975084-6e027cd345c2?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 9,
    name: 'Horizontal A Frame with Banner',
    oldPrice: 324.20,
    price: 194.52,
    image: 'https://images.unsplash.com/photo-1587578016785-bea48a73d326?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 10,
    name: 'SEG Backlit Promotional Pop-Up Counter',
    oldPrice: 841.65,
    price: 504.99,
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=600'
  }
];

interface ProductRowProps {
  title: string;
  items: typeof ESSENTIALS;
}

const ProductRow: React.FC<ProductRowProps> = ({ title, items }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = current.clientWidth * 0.75; // Scroll 75% of view
      current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-20 last:mb-0 relative group/row">
       <div className="flex justify-between items-end mb-8 px-6 lg:px-12 xl:px-20">
          <h3 className="text-2xl md:text-3xl font-black text-black tracking-tight max-w-2xl">{title}</h3>
          <button className="text-[10px] font-bold uppercase tracking-widest text-cyan-600 hover:text-cyan-700 flex items-center gap-2 group cursor-pointer">
            View All <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </button>
       </div>
       
       <div className="relative px-6 lg:px-12 xl:px-20">
          {/* Nav Buttons */}
          <button 
             onClick={() => scroll('left')}
             className="absolute left-8 lg:left-14 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 border border-black/10 shadow-lg flex items-center justify-center text-black/40 hover:text-black hover:scale-110 transition-all opacity-0 group-hover/row:opacity-100 backdrop-blur-sm"
          >
             <ChevronLeft size={20} />
          </button>
          
          <button 
             onClick={() => scroll('right')}
             className="absolute right-8 lg:right-14 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 border border-black/10 shadow-lg flex items-center justify-center text-black/40 hover:text-black hover:scale-110 transition-all opacity-0 group-hover/row:opacity-100 backdrop-blur-sm"
          >
             <ChevronRight size={20} />
          </button>

          {/* Scroll Area */}
          <div 
            ref={scrollRef}
            className="flex gap-4 md:gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-none -mx-6 px-6 lg:-mx-0 lg:px-0 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
             {items.map(item => (
                <div 
                  key={item.id} 
                  className="min-w-[260px] md:min-w-[300px] bg-white rounded-2xl border border-black/5 p-4 flex flex-col group/card hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 snap-start cursor-pointer"
                >
                   <div className="relative aspect-[4/3] bg-zinc-50 rounded-xl mb-4 overflow-hidden border border-black/5">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover mix-blend-multiply group-hover/card:scale-105 transition-transform duration-700 opacity-90 group-hover/card:opacity-100" 
                      />
                   </div>
                   
                   <h4 className="text-sm font-bold text-black mb-3 line-clamp-2 h-[2.5em] leading-tight group-hover/card:text-cyan-600 transition-colors">
                     {item.name}
                   </h4>

                   <div className="mt-auto pt-4 border-t border-black/5 flex items-center gap-3">
                      <span className="text-xs text-black/40 line-through font-medium tracking-wide decoration-black/30">${item.oldPrice.toFixed(2)}</span>
                      <span className="text-lg font-black text-black tracking-tight">${item.price.toFixed(2)}</span>
                   </div>
                </div>
             ))}
          </div>
       </div>
    </div>
  );
};

const EssentialArrivals: React.FC = () => {
  return (
    <section className="py-24 bg-white border-b border-black/5">
      <div className="max-w-[2200px] mx-auto">
        {/* Added Section Header */}
        <div className="px-6 lg:px-12 xl:px-20 mb-12">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.4em] text-black/40 mb-4">Current Stock</h4>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-black">
              Market <span className="text-magenta-500">Selections.</span>
            </h2>
        </div>

        <ProductRow title="Business Essentials" items={ESSENTIALS} />
        <ProductRow title="New Arrivals" items={ARRIVALS} />
      </div>
    </section>
  );
};

export default EssentialArrivals;
