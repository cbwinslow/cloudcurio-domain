import React from 'react';
import { Cloud, Zap, Sparkles } from 'lucide-react';

interface CloudLoaderProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'cloud' | 'sparkle' | 'zap';
}

const CloudLoader: React.FC<CloudLoaderProps> = ({ 
  message = 'Processing with AI magic...', 
  size = 'md',
  variant = 'cloud'
}) => {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  const textSize = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  const IconComponent = variant === 'sparkle' ? Sparkles : variant === 'zap' ? Zap : Cloud;

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="relative mb-4">
        <IconComponent 
          className={`${sizeClasses[size]} text-blue-500 animate-pulse`} 
        />
        <div className="absolute inset-0">
          <IconComponent 
            className={`${sizeClasses[size]} text-blue-300 animate-ping opacity-30`} 
          />
        </div>
      </div>
      <p className={`${textSize[size]} text-muted-foreground text-center`}>
        {message}
      </p>
      <div className="mt-4 flex space-x-1">
        {[...Array(3)].map((_, i) => (
          <div 
            key={i}
            className="h-2 w-2 rounded-full bg-blue-500 animate-bounce"
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    </div>
  );
};

export default CloudLoader;