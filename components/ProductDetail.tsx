import React, { useState } from 'react';
import { ArrowLeft, ShoppingCart, Heart, Share2, Check, ChevronDown, ChevronUp, Truck, Shield, RotateCcw, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number, customData?: { text: string; color: string; finish: string }) => void;
}

interface ReviewProps {
  author: string;
  rating: number;
  text: string;
  date: string;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'reviews'>('details');
  const [showCustomizer, setShowCustomizer] = useState(false);
  
  // Customization State
  const [customText, setCustomText] = useState('YOUR LOGO HERE');
  const [customColor, setCustomColor] = useState('#00B9F1');
  const [customFinish, setCustomFinish] = useState('Premium Matte');

  // Product Images (gallery)
  const productImages = [
    product.image,
    'https://images.unsplash.com/photo-1540575467063-178f50002311?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?auto=format&fit=crop&q=80&w=800'
  ];

  // Color Options
  const colorOptions = [
    { name: 'Cyan', hex: '#00B9F1' },
    { name: 'Magenta', hex: '#E6007E' },
    { name: 'Yellow', hex: '#FFF200' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Black', hex: '#000000' }
  ];

  // Finish Options
  const finishOptions = ['Premium Matte', 'Glossy Reflective', 'Textured Canvas', 'Satin Finish'];

  // Related Products (mock)
  const relatedProducts = [
    { id: '1', name: 'Custom Vinyl Banners', price: 45.99 },
    { id: '2', name: 'Roll Up Banner Stands', price: 89.99 },
    { id: '3', name: 'Pole Banners', price: 65.00 }
  ];

  // Reviews (mock)
  const reviews: ReviewProps[] = [
    {
      author: 'John Smith',
      rating: 5,
      text: 'Excellent quality and fast delivery! The customization options were exactly what we needed.',
      date: '2 weeks ago'
    },
    {
      author: 'Sarah Johnson',
      rating: 5,
      text: 'Professional service and high-quality products. Highly recommend for any business needs.',
      date: '1 month ago'
    }
  ];

  const handleAddToCart = () => {
    onAddToCart(product, quantity, {
      text: customText,
      color: customColor,
      finish: customFinish
    });
  };

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-black/5">
        <div className="max-w-[2200px] mx-auto px-6 lg:px-12 xl:px-20 py-6">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-black/60 hover:text-black transition-colors mb-6"
          >
            <ArrowLeft size={16} /> BACK TO CATALOG
          </button>
        </div>
      </div>

      <div className="max-w-[2200px] mx-auto px-6 lg:px-12 xl:px-20 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          
          {/* LEFT: Product Gallery */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative aspect-square bg-zinc-50 rounded-3xl overflow-hidden border border-black/5 shadow-lg">
              <img 
                src={productImages[selectedImage]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isCustomizable && (
                <div className="absolute top-6 left-6 bg-yellow-400 text-black px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                  Customizable
                </div>
              )}
              <div className="absolute bottom-6 right-6 flex gap-2">
                <button 
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all ${isFavorite ? 'bg-magenta-500 text-white' : 'bg-white text-black hover:bg-black hover:text-white'}`}
                >
                  <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
                <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:bg-black hover:text-white transition-all">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-3">
              {productImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square w-20 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-black' : 'border-black/10'}`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Stock Status & Shipping */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Check size={20} className="text-green-600" />
                  <span className="text-sm font-bold text-green-600">In Stock</span>
                </div>
                <p className="text-xs text-green-600">150+ units available</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Truck size={20} className="text-blue-600" />
                  <span className="text-sm font-bold text-blue-600">Fast Delivery</span>
                </div>
                <p className="text-xs text-blue-600">2-5 business days</p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Shield size={20} className="text-purple-600" />
                  <span className="text-sm font-bold text-purple-600">Guaranteed</span>
                </div>
                <p className="text-xs text-purple-600">Quality assurance</p>
              </div>
            </div>
          </div>

          {/* RIGHT: Product Details & Add to Cart */}
          <div>
            {/* Category & Name */}
            <div className="mb-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-black/40 mb-3">{product.category}</p>
              <h1 className="text-5xl md:text-6xl font-black text-black mb-6 leading-tight">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={i < Math.round(averageRating) ? 'fill-yellow-400 text-yellow-400' : 'text-black/20'} />
                  ))}
                </div>
                <span className="text-sm font-bold text-black/60">({reviews.length} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="bg-gradient-to-r from-cyan-50 to-magenta-50 rounded-3xl p-8 mb-8 border border-black/5">
              <p className="text-xs font-bold uppercase tracking-widest text-black/40 mb-2">Price</p>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-black text-black">${product.price.toFixed(2)}</span>
                <span className="text-lg text-black/40 line-through">${(product.price * 1.2).toFixed(2)}</span>
                <span className="text-sm font-bold text-magenta-600">Save 16%</span>
              </div>
              <p className="text-xs text-black/40 mt-4">Quantity discounts available for bulk orders</p>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-3">Overview</h3>
              <p className="text-black/60 leading-relaxed">{product.description}</p>
            </div>

            {/* Customization Options */}
            {product.isCustomizable && (
              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-3xl p-6 mb-8">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <span>🎨</span> Customization Options
                </h3>
                
                <div className="space-y-4">
                  {/* Custom Text */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-black/60 mb-2 block">Product Text</label>
                    <input 
                      type="text"
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400"
                      placeholder="Enter your text..."
                    />
                  </div>

                  {/* Custom Color */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-black/60 mb-2 block">Brand Color</label>
                    <div className="flex gap-2 flex-wrap">
                      {colorOptions.map((c) => (
                        <button 
                          key={c.hex}
                          onClick={() => setCustomColor(c.hex)}
                          className={`w-12 h-12 rounded-full border-3 transition-all transform hover:scale-110 ${customColor === c.hex ? 'border-black ring-2 ring-offset-2' : 'border-white shadow-md'}`}
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Finish Options */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-black/60 mb-2 block">Finish Type</label>
                    <select 
                      value={customFinish}
                      onChange={(e) => setCustomFinish(e.target.value)}
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400 font-medium"
                    >
                      {finishOptions.map((f) => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="bg-black/5 rounded-3xl p-6 mb-8 border border-black/10">
              <label className="text-xs font-bold uppercase tracking-widest text-black/60 mb-4 block">Quantity</label>
              <div className="flex items-center border border-black/20 rounded-xl bg-white w-fit">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-black/5 transition-colors"
                >
                  <ChevronDown size={20} />
                </button>
                <span className="w-16 text-center font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center hover:bg-black/5 transition-colors"
                >
                  <ChevronUp size={20} />
                </button>
              </div>
              <p className="text-xs text-black/50 mt-3">Total: <span className="font-bold text-black">${(product.price * quantity).toFixed(2)}</span></p>
            </div>

            {/* Add to Cart Button */}
            <button 
              onClick={handleAddToCart}
              className="w-full bg-gradient-to-r from-cyan-500 to-magenta-500 text-white py-5 rounded-2xl font-black text-lg uppercase tracking-widest flex items-center justify-center gap-3 hover:opacity-90 transition-opacity shadow-xl mb-4"
            >
              <ShoppingCart size={24} /> Add to Cart
            </button>

            {/* Alternative Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button className="border border-black/10 text-black py-4 rounded-xl font-bold hover:bg-black/5 transition-colors">
                Request Quote
              </button>
              <button className="border border-black/10 text-black py-4 rounded-xl font-bold hover:bg-black/5 transition-colors">
                Ask Expert
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="border-t border-black/5 pt-16 mb-16">
          <div className="flex gap-8 mb-8 border-b border-black/10">
            {['details', 'specs', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`text-sm font-bold uppercase tracking-widest pb-4 border-b-4 transition-colors ${activeTab === tab ? 'border-cyan-500 text-black' : 'border-transparent text-black/40 hover:text-black'}`}
              >
                {tab === 'details' ? 'Product Details' : tab === 'specs' ? 'Specifications' : 'Reviews'}
              </button>
            ))}
          </div>

          {/* Details Tab */}
          {activeTab === 'details' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-black mb-6">Why Choose This Product?</h3>
                <ul className="space-y-4">
                  {[
                    'Industrial-grade quality engineered for durability',
                    'Fast production & delivery within 2-5 business days',
                    'Full customization with text, colors & finishes',
                    'Expert design review before production',
                    'Eco-friendly sustainable materials',
                    '100% satisfaction guarantee'
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-4 items-start">
                      <Check className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-1" />
                      <span className="text-black/70">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-black mb-6">Product Features</h3>
                <div className="space-y-4">
                  <div className="bg-zinc-50 rounded-2xl p-6 border border-black/5">
                    <h4 className="font-bold text-black mb-2">Material Quality</h4>
                    <p className="text-sm text-black/60">Premium vinyl construction with UV-resistant inks for outdoor durability</p>
                  </div>
                  <div className="bg-zinc-50 rounded-2xl p-6 border border-black/5">
                    <h4 className="font-bold text-black mb-2">Installation</h4>
                    <p className="text-sm text-black/60">Easy DIY installation with grommets and hardware included</p>
                  </div>
                  <div className="bg-zinc-50 rounded-2xl p-6 border border-black/5">
                    <h4 className="font-bold text-black mb-2">Design Support</h4>
                    <p className="text-sm text-black/60">Free design consultation and AI-powered quality review included</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Specs Tab */}
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-bold mb-4">Dimensions & Materials</h3>
                {[
                  { label: 'Width', value: 'Customizable (2-20 ft)' },
                  { label: 'Height', value: 'Customizable (2-20 ft)' },
                  { label: 'Material', value: '13oz Vinyl Banner Stock' },
                  { label: 'Weight', value: '~0.5 lbs per sq ft' }
                ].map((spec, idx) => (
                  <div key={idx} className="flex justify-between py-3 border-b border-black/5">
                    <span className="font-bold text-black/60">{spec.label}</span>
                    <span className="font-bold text-black">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold mb-4">Production & Shipping</h3>
                {[
                  { label: 'Production Time', value: '2-3 business days' },
                  { label: 'Shipping Method', value: 'UPS Ground' },
                  { label: 'Setup Fee', value: 'No additional fees' },
                  { label: 'Color Method', value: 'Full Color Digital Print' }
                ].map((spec, idx) => (
                  <div key={idx} className="flex justify-between py-3 border-b border-black/5">
                    <span className="font-bold text-black/60">{spec.label}</span>
                    <span className="font-bold text-black">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div>
              <div className="mb-12">
                <h3 className="text-2xl font-black mb-8">Customer Reviews</h3>
                <div className="space-y-6">
                  {reviews.map((review, idx) => (
                    <div key={idx} className="border border-black/5 rounded-2xl p-8 bg-zinc-50">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-bold text-black mb-1">{review.author}</h4>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-black/20'} />
                            ))}
                          </div>
                        </div>
                        <span className="text-xs text-black/40">{review.date}</span>
                      </div>
                      <p className="text-black/70">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-cyan-50 rounded-3xl p-8 border border-cyan-200">
                <h4 className="font-bold text-black mb-3">Share Your Experience</h4>
                <button className="bg-cyan-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-cyan-600 transition-colors">
                  Write a Review
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        <div className="border-t border-black/5 pt-16">
          <h2 className="text-4xl font-black mb-8">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map((related) => (
              <div key={related.id} className="group bg-white rounded-2xl overflow-hidden border border-black/5 hover:border-black/10 transition-all duration-300 shadow-md hover:shadow-xl">
                <div className="relative aspect-square bg-zinc-100 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?auto=format&fit=crop&q=80&w=500" 
                    alt={related.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-black mb-2 group-hover:text-cyan-600 transition-colors">{related.name}</h3>
                  <p className="text-2xl font-black text-black mb-4">${related.price.toFixed(2)}</p>
                  <button className="w-full bg-black text-white py-3 rounded-xl font-bold hover:bg-zinc-800 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
