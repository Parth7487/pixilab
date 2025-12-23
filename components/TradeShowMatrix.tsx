
import React from 'react';
import { ArrowRight, Box } from 'lucide-react';

const TradeShowMatrix: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[2200px] mx-auto px-6 lg:px-12 xl:px-20">
        <div className="grid grid-cols-1 xl:grid-cols-2 border border-black/5 shadow-2xl">
          
          {/* Cell 1: Main Content */}
          <div className="p-12 lg:p-20 xl:p-24 flex flex-col justify-center border-b xl:border-b-0 xl:border-r border-black/5 bg-white">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-1.5 h-1.5 bg-cyan-500"></div>
               <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/60">Exhibition Systems</span>
            </div>
            
            <h2 className="text-6xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-8 text-black">
              Trade Show <br/>
              <span className="text-black/10">Matrix.</span>
            </h2>
            
            <p className="text-lg text-black/50 font-light leading-relaxed max-w-md mb-12">
              Modular frameworks engineered for rapid deployment. We build environments that convert.
            </p>
            
            <div className="flex gap-16 mb-12">
              <div>
                <h4 className="text-3xl font-black text-black tracking-tight">100%</h4>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/40 mt-1">Tool-Free</p>
              </div>
              <div>
                <h4 className="text-3xl font-black text-black tracking-tight">48H</h4>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/40 mt-1">Production</p>
              </div>
            </div>
            
            <button className="bg-black text-white px-10 py-5 text-[10px] font-black uppercase tracking-[0.25em] flex items-center gap-3 hover:bg-cyan-600 transition-colors w-max shadow-xl hover:shadow-cyan-500/20 group">
              Request Quote <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Cell 2: Hero Image */}
          <div className="relative min-h-[400px] xl:min-h-auto overflow-hidden group border-b xl:border-b-0 bg-black">
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1600" 
              alt="Trade Show Meeting" 
              className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 flex items-center gap-2">
               <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div> 
               <span className="text-white text-[9px] font-black uppercase tracking-[0.2em]">Enterprise Config</span>
            </div>
          </div>

          {/* Cell 3: Product Feature (Pop Up Display) */}
          <div className="relative aspect-[4/3] xl:aspect-[16/9] border-b xl:border-b-0 xl:border-r border-black/5 bg-zinc-50 overflow-hidden group">
             <div className="absolute top-8 left-8 bg-black text-white px-3 py-1.5 text-[9px] font-black uppercase tracking-widest z-10 shadow-lg">
               10x10 Kit
             </div>
             <img 
               src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
               className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-20 group-hover:opacity-40 transition-all duration-700 scale-100 group-hover:scale-110"
               alt="Pop Up Display"
             />
             <div className="absolute bottom-8 left-8 z-10">
               <h3 className="text-3xl font-black text-black uppercase tracking-tight">Pop-Up Display</h3>
             </div>
          </div>

          {/* Cell 4: Custom Fabrication */}
          <div className="aspect-[4/3] xl:aspect-auto p-12 lg:p-24 flex flex-col items-center justify-center text-center bg-white hover:bg-zinc-50 transition-colors group cursor-pointer relative overflow-hidden">
             {/* Hover Decor */}
             <div className="absolute inset-0 bg-cyan-500/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
             
             <div className="relative z-10">
                <div className="w-24 h-24 mb-8 border-2 border-black/5 rounded-2xl flex items-center justify-center mx-auto group-hover:border-black transition-colors duration-500 bg-white shadow-sm">
                  <Box size={32} strokeWidth={1} className="text-black" />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tight leading-none mb-4">
                  Custom <br/> Fabrication
                </h3>
             </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default TradeShowMatrix;
