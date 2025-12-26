import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DepartmentPreview from './components/DepartmentPreview';
import CategoryGrid from './components/CategoryGrid';
import Customizer from './components/Customizer';
import BrandHeritage from './components/BrandHeritage';
import IndustrialSolutions from './components/IndustrialSolutions';
import SignatureAssets from './components/SignatureAssets';
import EssentialArrivals from './components/EssentialArrivals';
import TradeShowMatrix from './components/TradeShowMatrix';
import ProductDetail from './components/ProductDetail';
import Logo from './components/Logo';
import { Product, CartItem } from './types';
import { Sparkle, MousePointer2, Globe, Star, Facebook, Twitter, Youtube, Instagram, Linkedin, CreditCard, ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCustomizing, setIsCustomizing] = useState<Product | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'catalog' | 'product'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handleCustomizeSave = (customData: { text: string; color: string }) => {
    if (isCustomizing) {
      setCart(prev => [...prev, { ...isCustomizing, quantity: 1, customText: customData.text, customColor: customData.color }]);
      setIsCustomizing(null);
    }
  };

  const handleProductDetailAdd = (product: Product, quantity: number, customData?: { text: string; color: string; finish: string }) => {
    const cartItem: CartItem = {
      ...product,
      quantity,
      customText: customData?.text,
      customColor: customData?.color
    };
    setCart(prev => [...prev, cartItem]);
    // Show success notification (you can add a toast here)
    alert(`${product.name} x${quantity} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden text-black selection:bg-cyan-500/40">
      <Navbar 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
        onNavigate={setCurrentView}
      />
      
      <main>
        {currentView === 'product' && selectedProduct ? (
          <ProductDetail
            product={selectedProduct}
            onBack={() => setCurrentView('catalog')}
            onAddToCart={handleProductDetailAdd}
          />
        ) : currentView === 'home' ? (
          <>
            {/* Section 1: Hero */}
            <Hero onNavigate={() => setCurrentView('catalog')} />

            {/* Section 2: Departments Preview (Design Systems) */}
            <DepartmentPreview />

            {/* Section 3: Signature Assets (New) */}
            <SignatureAssets />

            {/* Section 4: Essential & New Arrivals (Added) */}
            <EssentialArrivals />
            
            {/* REMOVED GLOBAL CATALOGUE FROM HOME */}

            {/* Section 5: Industry Standards (COMPACT VERSION) */}
            <section id="services" className="py-20 border-y border-black/5 bg-white">
              <div className="max-w-[2200px] mx-auto px-6 lg:px-16 xl:px-24 grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">
                 <div className="relative group max-h-[600px] overflow-hidden rounded-[2.5rem]">
                   <div className="absolute -inset-20 bg-cyan-500/5 blur-[100px] rounded-full"></div>
                   <div className="relative aspect-[4/3] xl:aspect-[16/10] overflow-hidden rounded-[2.5rem] border border-black/10 shadow-xl">
                     <img src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" alt="Design Lab" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80"></div>
                   </div>
                 </div>

                 <div className="space-y-12">
                   <div className="space-y-6">
                     <div className="flex items-center gap-4 text-yellow-500 font-black text-[9px] uppercase tracking-[0.5em]">
                        <span className="w-8 h-px bg-yellow-500"></span>
                        <span>GLOBAL BENCHMARK</span>
                     </div>
                     <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic leading-[0.9] text-black">
                       INDUSTRY <br/>
                       <span className="text-magenta-500">STANDARDS.</span>
                     </h2>
                     <p className="text-black/40 text-lg font-light leading-relaxed">Global-scale production from the heart of Texas. We bridge the gap between creative UI/UX design and industrial-grade physical media.</p>
                   </div>

                   <div className="grid grid-cols-1 gap-6">
                     {[
                       { title: "Strategic Design", desc: "Premium Logo, Brand ID, and full-scale UI/UX lab services.", icon: <MousePointer2 className="text-cyan-600" /> },
                       { title: "Print-On-Demand", desc: "Custom industrial printing on luxury fabric and hardware.", icon: <Sparkle className="text-magenta-500" /> },
                       { title: "Digital Performance", desc: "Technical SEO, Social Ads, and growth-based marketing.", icon: <Globe className="text-yellow-500" /> }
                     ].map((service, idx) => (
                       <div key={idx} className="flex gap-6 group cursor-default">
                          <div className="w-16 h-16 rounded-2xl bg-white border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500 shrink-0 shadow-sm">
                            {React.cloneElement(service.icon as React.ReactElement<any>, { size: 20 })}
                          </div>
                          <div className="space-y-1 pt-1">
                            <h4 className="text-lg font-black uppercase tracking-[0.1em] group-hover:text-cyan-600 transition-colors text-black">{service.title}</h4>
                            <p className="text-black/40 text-sm font-light leading-relaxed max-w-lg">{service.desc}</p>
                          </div>
                       </div>
                     ))}
                   </div>
                 </div>
              </div>
            </section>

            {/* Section 6: Capabilities (New) */}
            <IndustrialSolutions />

            {/* Section 7: Trade Show Matrix (Added) */}
            <TradeShowMatrix />

            {/* Section 8: Heritage & Contact CTA */}
            <BrandHeritage />
          </>
        ) : (
          /* CATALOG PAGE VIEW */
          <div className="pt-20 min-h-screen bg-zinc-50">
             <div className="max-w-[2560px] mx-auto">
                <CategoryGrid onSelectProduct={(product) => {
                  setSelectedProduct({
                    id: product.id.toString(),
                    name: product.name,
                    category: product.category,
                    price: product.price,
                    image: product.image,
                    description: `Premium ${product.name} perfect for all your display needs. High quality, fast delivery, and full customization options available.`,
                    isCustomizable: true
                  });
                  setCurrentView('product');
                }} />
             </div>
             <BrandHeritage />
          </div>
        )}
      </main>

      {/* Extended Footer */}
      <footer className="bg-[#050505] text-white pt-24 pb-12 border-t border-white/5">
        <div className="max-w-[2200px] mx-auto px-6 lg:px-12 xl:px-20">
            
            {/* Top Grid: Links & Contact */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-x-8 gap-y-12 mb-24">
                
                {/* 1. Brand & Contact (Replaced with Ayaan Lakhani details) */}
                <div className="space-y-8">
                    {/* Personal Details */}
                    <div className="pb-6 border-b border-white/10">
                        <h4 className="text-2xl font-black text-white uppercase tracking-tight mb-1">Ayaan Lakhani</h4>
                        <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-[0.2em]">Graphic Designer / Founder</p>
                    </div>

                    <div className="space-y-5">
                        <div className="flex items-center gap-4 group">
                             <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-500 transition-colors shrink-0">
                                <Phone size={14} className="text-zinc-400 group-hover:text-black" />
                             </div>
                             <div>
                                <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold mb-0.5">Mobile</p>
                                <p className="text-sm font-bold text-white group-hover:text-cyan-500 transition-colors">+1 469-432-6283</p>
                             </div>
                        </div>

                        <div className="flex items-center gap-4 group">
                             <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-magenta-500 transition-colors shrink-0">
                                <Mail size={14} className="text-zinc-400 group-hover:text-white" />
                             </div>
                             <div>
                                <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold mb-0.5">Email</p>
                                <a href="mailto:sales@pixilabdesignstudio.com" className="text-sm font-bold text-white group-hover:text-magenta-500 transition-colors break-all">sales@pixilabdesignstudio.com</a>
                             </div>
                        </div>
                        
                        <div className="flex items-center gap-4 group">
                             <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-yellow-500 transition-colors shrink-0">
                                <Globe size={14} className="text-zinc-400 group-hover:text-black" />
                             </div>
                             <div>
                                <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold mb-0.5">Web</p>
                                <a href="https://www.pixilabdesignstudio.com" target="_blank" rel="noreferrer" className="text-sm font-bold text-white group-hover:text-yellow-500 transition-colors">www.pixilabdesignstudio.com</a>
                             </div>
                        </div>

                        <div className="flex items-center gap-4 group">
                             <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-500 transition-colors shrink-0">
                                <MapPin size={14} className="text-zinc-400 group-hover:text-black" />
                             </div>
                             <div>
                                <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold mb-0.5">Location</p>
                                <p className="text-sm font-bold text-white group-hover:text-cyan-500 transition-colors">Fort Worth, Tx.</p>
                             </div>
                        </div>
                    </div>
                </div>

                {/* 2. Category */}
                <div>
                     <h5 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Category</h5>
                     <ul className="space-y-2.5 text-[11px] text-zinc-400 font-medium">
                        {['Custom Banners', 'Vinyl Banners', 'Banner Stand', 'Step & Repeat Displays', 'Canopy Tents', 'Neon Signs', 'Custom Flags', 'Asset Tags', 'Business Cards'].map(item => (
                            <li key={item}><a href="#" className="hover:text-white hover:pl-1 transition-all">{item}</a></li>
                        ))}
                     </ul>
                </div>

                {/* 3. Information */}
                 <div>
                     <h5 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Information</h5>
                     <ul className="space-y-2.5 text-[11px] text-zinc-400 font-medium">
                        {['Order Tracking', 'Refer and Earn', 'Wallet', 'International Shipping', 'Customer Reviews', 'Special Offers', 'Sitemap', 'Blog', 'Buzz Catalog', 'Banners for a Cause'].map(item => (
                            <li key={item}><a href="#" className="hover:text-white hover:pl-1 transition-all">{item}</a></li>
                        ))}
                     </ul>
                </div>

                {/* 4. Customer Service */}
                 <div>
                     <h5 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Customer Service</h5>
                     <ul className="space-y-2.5 text-[11px] text-zinc-400 font-medium">
                        {['About Us', 'Contact us', 'Privacy Policy', 'Terms of Use', 'Affiliate Program', 'Areas of Service'].map(item => (
                            <li key={item}><a href="#" className="hover:text-white hover:pl-1 transition-all">{item}</a></li>
                        ))}
                     </ul>
                </div>

                {/* 5. Help Station */}
                 <div>
                     <h5 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Help Station</h5>
                     <ul className="space-y-2.5 text-[11px] text-zinc-400 font-medium">
                        {['FAQs', 'Return Policy', 'Free Design Proofs', 'Shipping', 'Sample Kit', 'Vectorization', 'Instant Quote', 'Business Inquiries'].map(item => (
                            <li key={item}><a href="#" className="hover:text-white hover:pl-1 transition-all">{item}</a></li>
                        ))}
                     </ul>
                </div>

                 {/* 6. Website Logo (Replaced Customer Reviews) */}
                <div>
                     <Logo variant="light" className="scale-[2.4] origin-left" showTagline={true} />
                     <div className="mt-8">
                       <p className="text-[10px] text-zinc-500 font-medium leading-relaxed max-w-[200px]">
                         Your trusted partner for industrial-grade design and print marketing solutions.
                       </p>
                     </div>
                </div>
            </div>

            {/* Bottom Bar: Socials, Trust, Payments */}
            <div className="pt-12 border-t border-white/10 flex flex-col xl:flex-row justify-between items-center gap-12">
                
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
                    {/* Social Media */}
                    <div className="flex items-center gap-4">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest hidden md:block">Add us on social media?</span>
                         <div className="flex gap-4">
                            {[Facebook, Twitter, Youtube, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="text-zinc-500 hover:text-white transition-colors transform hover:scale-110">
                                   <Icon size={18} />
                                </a>
                            ))}
                         </div>
                    </div>

                    {/* Powerful Shoppers / Trust Badges */}
                    <div className="flex items-center gap-6 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                        <div className="flex items-center gap-2">
                            <ShieldCheck size={24} />
                            <div className="flex flex-col">
                                <span className="text-[8px] font-black uppercase leading-none">Accredited</span>
                                <span className="text-[8px] uppercase leading-none">Business</span>
                            </div>
                        </div>
                        <div className="h-8 w-px bg-white/20"></div>
                        <div className="flex items-center gap-2">
                            <CreditCard size={24} />
                            <div className="flex flex-col">
                                <span className="text-[8px] font-black uppercase leading-none">Secure</span>
                                <span className="text-[8px] uppercase leading-none">Checkout</span>
                            </div>
                        </div>
                    </div>
                </div>

                 {/* Copyright & Payments */}
                 <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                     <p className="text-[10px] text-zinc-600 uppercase tracking-widest order-2 md:order-1">
                        © 2009-2025 Pixilab Design Studio. All rights reserved.
                     </p>
                     
                     <div className="flex gap-3 order-1 md:order-2">
                        {/* Payment Icons Simulation */}
                        <div className="bg-white px-2 py-1 rounded w-10 h-6 flex items-center justify-center"><div className="w-3 h-3 rounded-full bg-red-500 opacity-80"></div><div className="w-3 h-3 rounded-full bg-yellow-500 opacity-80 -ml-1"></div></div>
                        <div className="bg-white px-2 py-1 rounded w-10 h-6 flex items-center justify-center font-bold text-[8px] text-blue-800 italic">VISA</div>
                        <div className="bg-white px-2 py-1 rounded w-10 h-6 flex items-center justify-center font-bold text-[8px] text-blue-500">AMEX</div>
                        <div className="bg-white px-2 py-1 rounded w-10 h-6 flex items-center justify-center font-bold text-[8px] text-blue-900">Pay</div>
                     </div>
                 </div>
            </div>

        </div>
      </footer>

      {isCustomizing && (
        <Customizer 
          product={isCustomizing} 
          onClose={() => setIsCustomizing(null)} 
          onSave={handleCustomizeSave}
        />
      )}
    </div>
  );
};

export default App;
