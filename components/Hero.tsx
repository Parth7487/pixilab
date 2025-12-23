import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const HERO_IMAGES = [
  "https://cdn.builder.io/api/v1/image/assets%2F858c5f788bec429bb295f35de770848e%2F7bc9859a06914cd3bb213e0c4b1633e8?format=webp&width=800", // Print Press
  "https://cdn.builder.io/api/v1/image/assets%2F858c5f788bec429bb295f35de770848e%2F7c7bdafa6fee4ded859f6f35e350fc3e?format=webp&width=800", // Print Rolls
  "https://cdn.builder.io/api/v1/image/assets%2F858c5f788bec429bb295f35de770848e%2F1983ab11ea4a4df98f9bd48416a9fdb4?format=webp&width=800"  // Color Selection
];

interface HeroProps {
  onNavigate?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative pt-40 pb-24 overflow-hidden bg-white">
      {/* Background Decor - CMYK Glows */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-cyan-500/10 blur-[150px] -z-10 rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-magenta-500/10 blur-[120px] -z-10 rounded-full"></div>
      
      <div className="max-w-[2200px] mx-auto px-6 lg:px-12 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-32 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-zinc-50 border border-black/5 shadow-sm text-[10px] font-black tracking-[0.2em] text-black mb-8 uppercase">
              <Sparkles size={14} className="text-cyan-500" />
              Texas Premiere Print Agency
            </div>
            
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-black leading-[0.9] mb-8 tracking-tighter text-black">
              BEYOND <br/>
              <span className="text-black italic">IMAGINATION.</span>
            </h1>
            
            <p className="text-xl text-black/50 mb-12 max-w-lg leading-relaxed font-light">
              We specialize in <span className="text-black font-medium border-b-2 border-cyan-500">Design</span>, 
              high-impact <span className="text-black font-medium border-b-2 border-magenta-500">Print Media</span>, 
              and strategic <span className="text-black font-medium border-b-2 border-yellow-400">Marketing</span> solutions for elite brands.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onNavigate}
                className="bg-black text-white px-10 py-5 font-black text-lg hover:bg-cyan-500 hover:text-black transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:shadow-[0_20px_40px_rgba(0,185,241,0.3)] hover:-translate-y-1"
              >
                SHOP NOW <ArrowRight size={20} />
              </button>
              <button 
                onClick={onNavigate}
                className="bg-white border border-black/10 px-10 py-5 font-black text-lg text-black hover:bg-black hover:text-white transition-all duration-300 uppercase tracking-widest text-sm hover:-translate-y-1 hover:shadow-xl"
              >
                EXPLORE CATALOG
              </button>
            </div>
          </div>
          
          <div className="relative h-[600px] w-full bg-zinc-100 overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.1)] group">
            {HERO_IMAGES.map((img, index) => (
               <div 
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImage ? 'opacity-100' : 'opacity-0'}`}
               >
                 <img 
                   src={img} 
                   alt={`Slide ${index + 1}`}
                   className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-[2000ms]"
                 />
                 <div className="absolute inset-0 bg-black/5"></div>
               </div>
             ))}

             {/* Slide Indicators */}
             <div className="absolute bottom-8 left-8 flex gap-2 z-20">
                {HERO_IMAGES.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`h-1 transition-all duration-300 shadow-sm ${idx === currentImage ? 'w-12 bg-white' : 'w-4 bg-white/40'}`}
                  ></div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
