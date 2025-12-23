import React, { useState } from 'react';

interface ImageLogoProps {
  className?: string;
  showTagline?: boolean;
  variant?: 'light' | 'dark';
}

const ImageLogo: React.FC<ImageLogoProps> = ({ 
  className = "", 
  showTagline = true,
  variant = 'dark' 
}) => {
  const [imageError, setImageError] = useState(false);
  const textColor = variant === 'light' ? 'text-white' : 'text-black';
  
  if (imageError) {
    // Fallback to SVG logo
    return (
      <div className={`flex flex-col items-center select-none ${className}`}>
        <div className="flex items-center gap-0">
          <span className={`text-5xl md:text-7xl font-bold ${textColor} tracking-tighter leading-none`}>Pi</span>
          
          <div className="relative w-14 h-14 md:w-20 md:h-20 mx-1">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(0,0,0,0.05)]">
              <line x1="15" y1="85" x2="50" y2="50" stroke="#E6007E" strokeWidth="16" strokeLinecap="butt" />
              <line x1="85" y1="85" x2="50" y2="50" stroke="#FFF200" strokeWidth="16" strokeLinecap="butt" />
              <line x1="15" y1="15" x2="50" y2="50" stroke={variant === 'light' ? 'white' : 'black'} strokeWidth="16" strokeLinecap="butt" />
              <line x1="85" y1="15" x2="50" y2="50" stroke="#00B9F1" strokeWidth="16" strokeLinecap="butt" />
              <path d="M42 42 L58 58" stroke={variant === 'light' ? 'white' : 'black'} strokeWidth="16" strokeLinecap="butt" />
              <path d="M42 58 L50 50" stroke="#E6007E" strokeWidth="16" strokeLinecap="butt" />
              <circle cx="50" cy="50" r="3" fill={variant === 'light' ? 'white' : 'black'} className="opacity-40" />
            </svg>
          </div>
          
          <span className={`text-5xl md:text-7xl font-bold ${textColor} tracking-tighter leading-none`}>ilab</span>
        </div>
        
        {showTagline && (
          <div className={`w-full flex justify-between text-[11px] md:text-[14px] font-extralight uppercase tracking-[0.75em] ${variant === 'light' ? 'text-white/80' : 'text-black/80'} mt-[-6px] px-1.5`}>
            <span>D</span><span>e</span><span>s</span><span>i</span><span>g</span><span>n</span>
            <span className="ml-10">S</span><span>t</span><span>u</span><span>d</span><span>i</span><span>o</span>
          </div>
        )}
      </div>
    );
  }
  
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <img 
        src="/pixilab-logo.png" 
        alt="PixiLab Design Studio" 
        className={`h-12 md:h-16 w-auto ${variant === 'light' ? 'invert' : ''}`}
        onError={() => setImageError(true)}
      />
      {showTagline && (
        <p className={`text-[10px] text-center mt-2 ${variant === 'light' ? 'text-white/80' : 'text-black/80'} tracking-widest`}>
          DESIGN STUDIO
        </p>
      )}
    </div>
  );
};

export default ImageLogo;
