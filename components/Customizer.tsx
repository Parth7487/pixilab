
import React, { useState } from 'react';
import { X, Check, PenTool, Type, Palette } from 'lucide-react';
import { Product } from '../types';

interface CustomizerProps {
  product: Product;
  onClose: () => void;
  onSave: (customData: { text: string; color: string }) => void;
}

const Customizer: React.FC<CustomizerProps> = ({ product, onClose, onSave }) => {
  const [text, setText] = useState('YOUR LOGO HERE');
  const [color, setColor] = useState('#00B9F1');

  const colors = [
    { name: 'Cyan', hex: '#00B9F1' },
    { name: 'Magenta', hex: '#E6007E' },
    { name: 'Yellow', hex: '#FFF200' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Black', hex: '#000000' }
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4">
      <div className="bg-zinc-900 w-full max-w-5xl rounded-3xl overflow-hidden flex flex-col md:flex-row border border-white/10 max-h-[90vh]">
        {/* Preview Area */}
        <div className="flex-1 bg-zinc-800 p-8 flex items-center justify-center relative overflow-hidden">
           <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
           
           <div className="relative shadow-2xl transition-all duration-300">
             <img src={product.image} alt="Preview" className="max-h-[500px] rounded-xl" />
             <div className="absolute inset-0 flex items-center justify-center p-12 pointer-events-none">
                <div 
                  className="w-full h-full border-4 border-dashed border-white/20 rounded flex items-center justify-center transform rotate-[-5deg]"
                  style={{ backgroundColor: `${color}44` }}
                >
                  <span className="text-3xl font-black text-center mix-blend-difference" style={{ color: color }}>
                    {text || 'TEXT AREA'}
                  </span>
                </div>
             </div>
           </div>
        </div>

        {/* Controls Area */}
        <div className="w-full md:w-96 p-8 border-l border-white/10 overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black">Customize</h2>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
              <X size={24} />
            </button>
          </div>

          <div className="space-y-8">
            <div>
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 mb-4">
                <Type size={14} /> Product Text
              </label>
              <input 
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400"
                placeholder="Enter text..."
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 mb-4">
                <Palette size={14} /> Brand Color
              </label>
              <div className="flex flex-wrap gap-3">
                {colors.map((c) => (
                  <button 
                    key={c.hex}
                    onClick={() => setColor(c.hex)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${color === c.hex ? 'border-white scale-110 shadow-lg' : 'border-transparent'}`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 mb-4">
                <PenTool size={14} /> Finish Options
              </label>
              <select className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none">
                <option>Premium Matte Finish</option>
                <option>Glossy Reflective</option>
                <option>Textured Canvas</option>
              </select>
            </div>
            
            <div className="pt-8 space-y-4">
              <button 
                onClick={() => onSave({ text, color })}
                className="w-full pixi-gradient py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Check size={20} /> Apply Design
              </button>
              <p className="text-[10px] text-center text-white/40 italic">
                Our AI will review this design for optimal print quality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customizer;
