import React, { useState } from 'react';

interface ImageWithSkeletonProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  containerClassName?: string;
}

const ImageWithSkeleton: React.FC<ImageWithSkeletonProps> = ({ 
  src, 
  alt, 
  className, 
  containerClassName = "",
  ...props 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden w-full h-full bg-[#0c1e30] ${containerClassName}`}>
      {/* Skeleton Pulse Animation - Visible until loaded */}
      {!isLoaded && (
        <div className="absolute inset-0 z-0 animate-pulse bg-white/5 flex items-center justify-center">
            <span aria-hidden="true" className="material-symbols-outlined text-white/20 text-4xl animate-bounce-slow">image</span>
        </div>
      )}
      
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-all duration-[1200ms] ease-out will-change-transform ${
          isLoaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-xl scale-110'
        } ${className || ''}`}
        onLoad={() => setIsLoaded(true)}
        loading="lazy"
        decoding="async"
        {...props}
      />
    </div>
  );
};

export default ImageWithSkeleton;