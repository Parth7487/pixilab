import React from 'react';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  taglineSize?: 'sm' | 'md';
  variant?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ className = "", showTagline = false, taglineSize = 'md', variant = 'dark' }) => {
  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <img 
        src="https://cdn.builder.io/api/v1/image/assets%2F858c5f788bec429bb295f35de770848e%2F4d1c06f91875478baeb47632080acd43?format=webp&width=800"
        alt="Pixilab Design Studio"
        className="w-auto h-auto max-w-full"
      />
      
      {showTagline && (
        <div className={`w-full flex justify-between ${taglineSize === 'sm' ? 'text-[9px] md:text-[11px]' : 'text-[11px] md:text-[14px]'} font-extralight uppercase tracking-[0.75em] ${variant === 'light' ? 'text-white' : 'text-black'} mt-[-4px] px-1.5`}>
          <span>D</span><span>e</span><span>s</span><span>i</span><span>g</span><span>n</span>
          <span className="ml-10">S</span><span>t</span><span>u</span><span>d</span><span>i</span><span>o</span>
        </div>
      )}
    </div>
  );
};

export default Logo;
