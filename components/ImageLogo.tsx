import React from 'react';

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
  const logoSource = '/pixilab-logo.png';
  
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <img 
        src={logoSource} 
        alt="PixiLab Design Studio" 
        className={`h-12 md:h-16 w-auto ${variant === 'light' ? 'invert' : ''}`}
      />
      {showTagline && (
        <p className="text-[10px] text-center mt-2 text-white/80 tracking-widest">
          DESIGN STUDIO
        </p>
      )}
    </div>
  );
};

export default ImageLogo;
