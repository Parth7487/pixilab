
import React from 'react';
import { ArrowRight } from 'lucide-react';

const SOLUTIONS = [
  { id: '01', title: 'Brand Identity', tag: 'CORE' },
  { id: '02', title: 'Logo Design', tag: 'AESTHETIC' },
  { id: '03', title: 'Web Design', tag: 'DIGITAL' },
  { id: '04', title: 'UI/UX Audit', tag: 'STRATEGY' },
  { id: '05', title: 'SEO Strategy', tag: 'GROWTH' },
  { id: '06', title: 'Print Media', tag: 'PHYSICAL' },
  { id: '07', title: 'Business Cards', tag: 'PREMIUM' },
  { id: '08', title: 'Vinyl Banners', tag: 'IMPACT' },
  { id: '09', title: 'Social Media', tag: 'SOCIAL' },
  { id: '10', title: 'Packaging', tag: 'PRODUCT' },
];

const IndustrialSolutions: React.FC = () => {
  return (
    <section className="py-32 bg-white relative">
      <div className="max-w-[2200px] mx-auto px-6 lg:px-12 xl:px-20">
        <div className="mb-20">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.4em] text-black/40 mb-6">Capabilities</h4>
            <h2 className="text-6xl md:text-7xl font-black tracking-tighter text-black mb-8">
              Industrial <span className="text-cyan-500">Solutions.</span>
            </h2>
            <div className="w-24 h-1.5 bg-cyan-500"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border-t border-l border-black/5 shadow-sm">
            {SOLUTIONS.map((item, idx) => (
                <div key={item.id} className="group relative p-10 border-r border-b border-black/5 hover:bg-zinc-50 transition-all duration-500 min-h-[280px] flex flex-col justify-between overflow-hidden cursor-pointer">
                    <div className="flex justify-between items-start relative z-10">
                        <span className="text-[10px] font-bold text-black/20">{item.id}</span>
                        <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border bg-white shadow-sm ${getTagStyle(idx)}`}>
                            {item.tag}
                        </span>
                    </div>

                    <div className="relative z-10 mt-auto">
                        <h3 className="text-2xl font-black text-black mb-4">{item.title}</h3>
                        <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-cyan-600 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                            Specs <ArrowRight size={12} />
                        </div>
                    </div>

                    {/* Large Background Number */}
                     <span className="absolute -bottom-8 -right-4 text-[10rem] font-black text-black/[0.02] group-hover:text-black/[0.04] transition-colors leading-none select-none pointer-events-none tracking-tighter">
                        {item.id}
                     </span>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

const getTagStyle = (index: number) => {
    const styles = [
        'border-cyan-500/20 text-cyan-600',
        'border-magenta-500/20 text-magenta-500',
        'border-yellow-500/20 text-yellow-600'
    ];
    return styles[index % 3];
}

export default IndustrialSolutions;
