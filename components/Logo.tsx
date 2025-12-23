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
        src="https://cdn.builder.io/api/v1/image/assets%2F858c5f788bec429bb295f35de770848e%2F6dfbac271ed74c8e9b11cf0bcc29698f?format=webp&width=800"
        alt="Pixilab Design Studio"
        className="w-auto h-auto max-w-full"
      />
    </div>
  );
};

export default Logo;
