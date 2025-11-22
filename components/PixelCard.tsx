import React from 'react';

interface PixelCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  color?: string; // Tailwind bg class
  borderColor?: string;
}

export const PixelCard: React.FC<PixelCardProps> = ({ 
  children, 
  className = '', 
  title,
  color = 'bg-white',
}) => {
  return (
    <div className={`relative ${className} p-6 mb-8 font-pixel`}>
      {/* Pixel Border Implementation via Shadows/Borders */}
      <div className={`absolute inset-0 ${color} border-4 border-black shadow-pixel`}></div>
      
      {/* Content Container */}
      <div className="relative z-10">
        {title && (
          <div className="absolute -top-10 left-4 bg-pika-yellow px-4 py-2 border-2 border-black shadow-pixel-sm">
             <h3 className="text-xs md:text-sm uppercase tracking-widest font-bold text-black">{title}</h3>
          </div>
        )}
        {children}
      </div>
    </div>
  );
};