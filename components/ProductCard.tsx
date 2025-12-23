
import React from 'react';
import { ShoppingCart, Edit3 } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onCustomize: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onCustomize }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-black/5 hover:border-black/10 transition-all duration-300 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
      <div className="relative aspect-square overflow-hidden bg-zinc-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.isCustomizable && (
          <div className="absolute top-4 left-4">
            <span className="flex items-center gap-1 bg-yellow-400 text-black px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
              <Edit3 size={10} /> Customizable
            </span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-black/40 font-bold">{product.category}</p>
            <h3 className="text-xl font-bold group-hover:text-cyan-600 transition-colors text-black">{product.name}</h3>
          </div>
          <p className="text-xl font-black text-black">${product.price}</p>
        </div>
        
        <p className="text-sm text-black/50 mb-6 line-clamp-2">{product.description}</p>
        
        <div className="flex gap-2">
          <button 
            onClick={() => onAddToCart(product)}
            className="flex-1 bg-black text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors"
          >
            <ShoppingCart size={16} /> Add to Cart
          </button>
          {product.isCustomizable && (
            <button 
              onClick={() => onCustomize(product)}
              className="px-4 bg-zinc-100 text-black rounded-xl hover:bg-zinc-200 transition-colors border border-black/5"
              title="Customize Product"
            >
              <Edit3 size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
