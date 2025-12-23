
import React from 'react';
import { ArrowRight } from 'lucide-react';

const DEPARTMENTS = [
  {
    title: 'Branding',
    desc: 'Industrial-grade branding systems engineered for high impact.',
    image: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Print Media',
    desc: 'High-fidelity print solutions for physical presence.',
    image: 'https://images.unsplash.com/photo-1586035133496-d71d37449e75?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Web Design',
    desc: 'Immersive digital experiences and ecommerce.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Marketing',
    desc: 'Data-driven growth strategies and analytics.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Signage',
    desc: 'Large format displays and architectural graphics.',
    image: 'https://images.unsplash.com/photo-1552083855-451978832a85?auto=format&fit=crop&q=80&w=800'
  }
];

const DepartmentPreview: React.FC = () => {
  return (
    <section className="py-24 bg-white border-b border-black/5">
      <div className="max-w-[2200px] mx-auto px-6 lg:px-12 xl:px-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.4em] text-black/40">Departments</h4>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-black">
              Design <span className="text-cyan-500">Systems.</span>
            </h2>
          </div>
          <button className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.25em] text-black/40 hover:text-cyan-600 transition-colors mb-2 md:mb-1">
            Our Archive 
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {DEPARTMENTS.map((dept, idx) => (
            <div key={idx} className="group relative aspect-[3/4] overflow-hidden rounded-[2.5rem] bg-gray-50 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500">
              <img 
                src={dept.image} 
                alt={dept.title} 
                className="absolute inset-0 w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent opacity-90"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-black text-black mb-3">{dept.title}</h3>
                <p className="text-xs text-black/60 font-medium leading-relaxed mb-8 opacity-80 group-hover:opacity-100 transition-opacity">
                  {dept.desc}
                </p>
                <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all duration-300">
                  <ArrowRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DepartmentPreview;
