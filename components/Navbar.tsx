
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Search, User, ChevronDown, ArrowRight, Plus, Minus } from 'lucide-react';
import Logo from './Logo';
import { NAV_STRUCTURE } from '../constants';

interface NavbarProps {
  cartCount: number;
  onNavigate: (view: 'home' | 'catalog') => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const handleNavClick = (view: 'home' | 'catalog') => {
    onNavigate(view);
    setIsOpen(false);
  };

  const toggleMobileMenu = (name: string) => {
    setMobileExpanded(mobileExpanded === name ? null : name);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-in-out bg-black border-b border-white/10 shadow-lg py-2 md:py-4`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex justify-between items-center h-14 md:h-16 lg:h-20">
            
            {/* Brand Logo - Fully Responsive Container */}
            <div 
              className="flex-shrink-0 cursor-pointer relative z-[101] w-[110px] sm:w-[130px] md:w-[160px] h-full flex items-center" 
              onClick={() => handleNavClick('home')}
            >
              <div className="absolute left-0 transition-transform duration-500 origin-left hover:scale-105">
                 <Logo 
                    showTagline={true} 
                    taglineSize="sm"
                    variant="light"
                    className="scale-[0.35] sm:scale-[0.45] md:scale-[0.55] origin-left" 
                  />
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex flex-1 justify-center items-center gap-4 xl:gap-8 mx-4">
              {NAV_STRUCTURE.map((nav) => (
                <div 
                  key={nav.name} 
                  className="relative group py-4"
                  onMouseEnter={() => setActiveMenu(nav.name)}
                >
                  <button 
                    onClick={() => handleNavClick('catalog')}
                    className={`flex items-center gap-1.5 text-[11px] xl:text-[13px] font-bold uppercase tracking-wide transition-colors duration-300 ${
                      activeMenu === nav.name ? 'text-cyan-400' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {nav.name}
                    {nav.sections && (
                      <ChevronDown 
                        size={12} 
                        className={`transition-transform duration-300 ${activeMenu === nav.name ? 'rotate-180 text-cyan-400' : 'text-white/40'}`} 
                      />
                    )}
                  </button>
                  <span className={`absolute bottom-2 left-0 h-[2px] bg-cyan-400 transition-all duration-300 ease-out ${activeMenu === nav.name ? 'w-full' : 'w-0'}`}></span>
                </div>
              ))}
            </div>

            {/* Action Tools */}
            <div className="flex items-center gap-2 sm:gap-4 md:gap-6 justify-end z-[101]">
              <div className="hidden md:flex items-center bg-white/10 border border-white/5 rounded-full px-3 py-1.5 lg:px-4 lg:py-2 hover:border-cyan-500/50 hover:bg-white/20 transition-all duration-300 group w-[140px] lg:w-[180px]">
                <Search size={14} className="text-white/40 group-hover:text-cyan-400 transition-colors" />
                <input 
                  type="text" 
                  placeholder="SEARCH" 
                  className="bg-transparent border-none outline-none text-[10px] font-bold uppercase tracking-widest pl-2 w-full placeholder:text-white/30 text-white"
                />
              </div>
              
              <div className="flex items-center gap-1 sm:gap-2 lg:gap-4 pl-2 lg:pl-6 border-l border-transparent lg:border-white/10">
                <button className="hidden xl:block p-2 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/10">
                  <User size={18} />
                </button>
                
                <button className="p-2 text-white/60 hover:text-white transition-all relative group rounded-full hover:bg-white/10">
                  <ShoppingCart size={20} className="group-hover:scale-110 group-hover:text-magenta-500 transition-transform" />
                  {cartCount > 0 && (
                    <span className="absolute top-0 right-0 bg-magenta-500 text-white text-[9px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center shadow-sm border border-white">
                      {cartCount}
                    </span>
                  )}
                </button>
                
                {/* Mobile Toggle Button */}
                <button 
                  onClick={() => setIsOpen(!isOpen)} 
                  className="lg:hidden p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors ml-1"
                  aria-label="Toggle Menu"
                >
                  {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Mega Menu Overlay */}
        <div 
          className={`hidden lg:block absolute left-0 right-0 top-full bg-zinc-900 border-t border-white/10 backdrop-blur-xl transition-all duration-500 ease-out overflow-hidden shadow-2xl ${
          activeMenu ? 'max-h-[85vh] opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-2 pointer-events-none'
        }`}>
          <div className="max-w-[1800px] mx-auto px-8 py-12">
            <div className="grid grid-cols-5 gap-12">
              {NAV_STRUCTURE.find(n => n.name === activeMenu)?.sections ? (
                <>
                  <div className="col-span-4 grid grid-cols-4 gap-x-8 gap-y-12">
                    {NAV_STRUCTURE.find(n => n.name === activeMenu)?.sections?.map((section, idx) => (
                      <div key={section.title} className="space-y-6" style={{ animationDelay: `${idx * 50}ms` }}>
                        <h4 className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.25em] flex items-center gap-2 border-b border-white/10 pb-2">
                          {section.title}
                        </h4>
                        <ul className="space-y-2">
                          {section.items.map((item) => (
                            <li key={item}>
                              <button onClick={() => handleNavClick('catalog')} className="text-left w-full group">
                                <span className="block text-xs font-medium text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all duration-200 uppercase tracking-wide">
                                  {item}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  
                  <div className="col-span-1 border-l border-white/10 pl-10">
                    <div 
                      className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer shadow-lg border border-white/10"
                      onClick={() => handleNavClick('catalog')}
                    >
                      <img 
                        src={NAV_STRUCTURE.find(n => n.name === activeMenu)?.image} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" 
                        alt="Featured" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                      <div className="absolute bottom-6 left-6 right-6 text-white">
                         <span className="bg-magenta-500 text-white text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded mb-3 inline-block">Featured</span>
                         <h5 className="text-xl font-black italic uppercase tracking-tight mb-3 leading-none">
                           {activeMenu} <br/> Collection
                         </h5>
                         <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                           Shop Now <ArrowRight size={12} />
                         </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer - Slide Over */}
      <div 
        className={`lg:hidden fixed inset-0 z-[99] bg-black text-white flex flex-col transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '0', height: '100dvh' }} // dvh for mobile browsers
      >
           <div className="h-14 md:h-16 flex-shrink-0" /> {/* Spacer for top bar */}
           
           <div className="flex-1 overflow-y-auto px-6 py-8 pb-32">
             <div className="flex flex-col space-y-1">
                {NAV_STRUCTURE.map((nav, idx) => (
                  <div key={nav.name} className="border-b border-white/10 last:border-0" style={{ transitionDelay: `${idx * 50}ms` }}>
                    <button 
                      onClick={() => toggleMobileMenu(nav.name)}
                      className="w-full flex items-center justify-between py-5 group active:bg-white/5 -mx-4 px-4 rounded-lg transition-colors"
                    >
                      <span className={`text-xl sm:text-2xl font-black uppercase tracking-tight transition-colors ${mobileExpanded === nav.name ? 'text-cyan-400' : 'text-white'}`}>
                        {nav.name}
                      </span>
                      <div className={`p-2 rounded-full transition-colors ${mobileExpanded === nav.name ? 'bg-cyan-500/10 text-cyan-400' : 'bg-white/5 text-white/40'}`}>
                         {mobileExpanded === nav.name ? <Minus size={16} /> : <Plus size={16} />}
                      </div>
                    </button>
                    
                    {/* Mobile Accordion Content */}
                    <div 
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        mobileExpanded === nav.name ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-8 pt-2 space-y-8">
                           {nav.sections?.map(section => (
                              <div key={section.title} className="space-y-3">
                                <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400 pl-3 border-l-2 border-cyan-500">
                                  {section.title}
                                </h5>
                                <div className="grid grid-cols-1 gap-2 pl-4">
                                  {section.items.map(item => (
                                    <button 
                                      key={item} 
                                      onClick={() => handleNavClick('catalog')}
                                      className="text-left text-sm font-medium text-white/60 hover:text-white py-1 transition-colors"
                                    >
                                      {item}
                                    </button>
                                  ))}
                                </div>
                              </div>
                           ))}
                           <button 
                             onClick={() => handleNavClick('catalog')} 
                             className="w-full bg-white text-black py-4 rounded-xl text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                           >
                             View All {nav.name} <ArrowRight size={14} />
                           </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
             </div>
           </div>
          
          <div className="p-6 border-t border-white/10 bg-zinc-900 flex flex-col gap-3 sticky bottom-0 w-full z-10 pb-8 sm:pb-6">
             <button onClick={() => handleNavClick('catalog')} className="w-full pixi-gradient py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-lg text-white active:scale-[0.98] transition-transform">
               Client Portal Access
             </button>
             <div className="grid grid-cols-2 gap-3">
                <button className="border border-white/10 bg-black py-3 rounded-xl font-bold uppercase text-[9px] tracking-widest text-white hover:bg-white hover:text-black transition-colors">
                  Login
                </button>
                <button className="border border-white/10 bg-black py-3 rounded-xl font-bold uppercase text-[9px] tracking-widest text-white hover:bg-white hover:text-black transition-colors">
                  Support
                </button>
             </div>
          </div>
      </div>
    </>
  );
};

export default Navbar;
