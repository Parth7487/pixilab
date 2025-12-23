
import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const BrandHeritage: React.FC = () => {
  return (
    <section id="contact" className="py-48 bg-white text-black relative overflow-hidden">
      <div className="max-w-[2200px] mx-auto px-6 lg:px-16 xl:px-24 relative z-10">
        {/* Branding Title Section */}
        <div className="text-center mb-40 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-block border-y-2 border-black/10 py-6 px-12 mb-10">
            <span className="text-sm font-black uppercase tracking-[0.6em] opacity-40">Texas Premiere Studio</span>
          </div>
          <h2 className="text-7xl md:text-9xl xl:text-[14rem] font-black tracking-tighter leading-[0.75] uppercase italic">
            AYAAN <br/><span className="text-zinc-200">LAKHANI</span>
          </h2>
        </div>

        {/* Contact Intelligence Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-40">
          {[
            { label: "Direct Phone", val: "+1 469-432-6283", icon: <Phone size={28} /> },
            { label: "Sales Inquiries", val: "sales@pixilab.studio", icon: <Mail size={28} /> },
            { label: "Studio HQ", val: "Fort Worth, Texas", icon: <MapPin size={28} /> },
            { label: "Digital Portal", val: "pixilabdesignstudio.com", icon: <Globe size={28} /> }
          ].map((c, idx) => (
            <div 
              key={idx} 
              className="bg-zinc-50 border border-black/5 p-12 xl:p-16 rounded-[3rem] hover:bg-black hover:text-white transition-all duration-700 cursor-pointer shadow-sm hover:shadow-[0_30px_60px_rgba(0,0,0,0.3)] group/card flex flex-col justify-between aspect-square lg:aspect-auto min-h-[320px]"
            >
              <div className="mb-10 opacity-30 group-hover/card:opacity-100 group-hover/card:scale-110 transition-all duration-500">
                {c.icon}
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.4em] opacity-40 mb-4 group-hover/card:opacity-60 transition-opacity">
                  {c.label}
                </p>
                <p className="text-2xl xl:text-3xl font-black tracking-tight leading-none break-words">
                  {c.val}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-black/5 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 w-px h-full bg-black/5 -translate-x-1/2 pointer-events-none"></div>
    </section>
  );
};

export default BrandHeritage;
