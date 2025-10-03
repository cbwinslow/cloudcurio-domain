import React from 'react';
import { Cloud } from 'lucide-react';

interface CloudProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  className?: string;
}

const CloudProgressBar: React.FC<CloudProgressBarProps> = ({
  value,
  max = 100,
  label,
  showPercentage = true,
  className = ''
}) => {
  const percentage = Math.round((value / max) * 100);
  
  return (
    <div className={`space-y-2 ${className}`}>
      {(label || showPercentage) && (
        <div className="flex justify-between text-sm">
          {label && <span className="font-medium">{label}</span>}
          {showPercentage && <span className="text-muted-foreground">{percentage}%</span>}
        </div>
      )}
      
      <div className="relative w-full h-4 bg-secondary rounded-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute inset-0 bg-white/30 animate-pulse" />
        </div>
        
        {/* Floating cloud indicators */}
        {[...Array(5)].map((_, i) => {
          const position = (i + 1) * 20;
          return (
            <div
              key={i}
              className="absolute top-1/2 transform -translate-y-1/2 text-blue-300"
              style={{ left: `${position}%` }}
            >
              <Cloud className="h-3 w-3 opacity-50" />
            </div>
          );
        })}
      </div>
      
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{value.toLocaleString()}</span>
        <span>{max.toLocaleString()}</span>
      </div>
    </div>
  );
};

export default CloudProgressBar;