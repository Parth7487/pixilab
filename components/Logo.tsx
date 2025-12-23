
import React from 'react';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  taglineSize?: 'sm' | 'md';
  variant?: 'light' | 'dark'; // light = white text (for dark bg), dark = black text (for white bg)
}

const Logo: React.FC<LogoProps> = ({ className = "", showTagline = false, taglineSize = 'md', variant = 'dark' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-black';
  const taglineColor = variant === 'light' ? 'text-white' : 'text-black';
  const strokeColor = variant === 'light' ? 'white' : 'black';

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <div className="flex items-center gap-0">
        <span className={`text-5xl md:text-7xl font-bold ${textColor} tracking-tighter leading-none`}>Pi</span>
        
        {/* Precisely Interlaced X Logo per Brand Guidelines */}
        <div className="relative w-14 h-14 md:w-20 md:h-20 mx-1">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(0,0,0,0.05)]">
            {/* Bottom Layer: Magenta & Yellow diagonal */}
            <line x1="15" y1="85" x2="50" y2="50" stroke="#E6007E" strokeWidth="16" strokeLinecap="butt" />
            <line x1="85" y1="85" x2="50" y2="50" stroke="#FFF200" strokeWidth="16" strokeLinecap="butt" />
            
            {/* Top Layer: Variable Color & Cyan diagonal with Interlaced effect */}
            <line x1="15" y1="15" x2="50" y2="50" stroke={strokeColor} strokeWidth="16" strokeLinecap="butt" />
            <line x1="85" y1="15" x2="50" y2="50" stroke="#00B9F1" strokeWidth="16" strokeLinecap="butt" />
            
            {/* Interlacing mask/overlap to create the "under-over" look */}
            <path d="M42 42 L58 58" stroke={strokeColor} strokeWidth="16" strokeLinecap="butt" />
            <path d="M42 58 L50 50" stroke="#E6007E" strokeWidth="16" strokeLinecap="butt" />
            
            {/* Subtle center detail for depth */}
            <circle cx="50" cy="50" r="3" fill={variant === 'light' ? 'black' : 'white'} className="opacity-40" />
          </svg>
        </div>
        
        <span className={`text-5xl md:text-7xl font-bold ${textColor} tracking-tighter leading-none`}>ilab</span>
      </div>
      
      {/* Design Studio Subtitle - Precisely Spaced */}
      <div className={`w-full flex justify-between text-[11px] md:text-[14px] font-extralight uppercase tracking-[0.75em] ${taglineColor} mt-[-6px] px-1.5`}>
        <span>D</span><span>e</span><span>s</span><span>i</span><span>g</span><span>n</span>
        <span className="ml-10">S</span><span>t</span><span>u</span><span>d</span><span>i</span><span>o</span>
      </div>
    </div>
  );
};

export default Logo;
