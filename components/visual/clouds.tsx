import React from 'react';

interface FloatingCloudProps {
  size?: 'sm' | 'md' | 'lg';
  position?: { x: number; y: number };
  opacity?: number;
  speed?: number;
  delay?: number;
  className?: string;
}

const FloatingCloud: React.FC<FloatingCloudProps> = ({
  size = 'md',
  position = { x: 0, y: 0 },
  opacity = 0.6,
  speed = 1,
  delay = 0,
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-16 h-8',
    md: 'w-32 h-16',
    lg: 'w-48 h-24'
  };

  const cloudSize = sizeClasses[size];

  return (
    <div 
      className={`absolute ${cloudSize} ${className}`}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        opacity,
        animation: `float ${20 / speed}s infinite ease-in-out`,
        animationDelay: `${delay}s`,
        filter: 'blur(1px)'
      }}
    >
      <svg 
        viewBox="0 0 100 50" 
        className="w-full h-full"
        fill="currentColor"
      >
        <path d="M20,30 Q15,20 25,15 Q35,10 45,15 Q55,10 65,15 Q75,10 85,20 Q90,30 80,35 Q70,40 60,35 Q50,40 40,35 Q30,40 20,35 Z" />
      </svg>
    </div>
  );
};

interface CloudSceneProps {
  children?: React.ReactNode;
  className?: string;
  density?: 'sparse' | 'moderate' | 'dense';
  speed?: 'slow' | 'medium' | 'fast';
}

const CloudScene: React.FC<CloudSceneProps> = ({ 
  children, 
  className = '',
  density = 'moderate',
  speed = 'medium'
}) => {
  const cloudCount = density === 'sparse' ? 3 : density === 'dense' ? 7 : 5;
  
  const speedValue = speed === 'slow' ? 0.5 : speed === 'fast' ? 2 : 1;
  
  // Generate random cloud positions
  const clouds = Array.from({ length: cloudCount }, (_, i) => ({
    id: i,
    size: i % 3 === 0 ? 'sm' : i % 3 === 1 ? 'md' : 'lg',
    position: { 
      x: Math.random() * 100, 
      y: Math.random() * 50 
    },
    opacity: 0.3 + Math.random() * 0.4,
    speed: speedValue * (0.8 + Math.random() * 0.4),
    delay: Math.random() * 5
  }));

  return (
    <div 
      className={`relative w-full min-h-screen overflow-hidden ${className}`}
      style={{ 
        background: 'linear-gradient(to bottom, #87CEEB 0%, #E0F6FF 100%)',
      }}
    >
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateX(-10px) translateY(0px);
          }
          50% {
            transform: translateX(10px) translateY(-5px);
          }
          100% {
            transform: translateX(-10px) translateY(0px);
          }
        }
        
        :global(.cloud-layer) {
          color: rgba(255, 255, 255, 0.7);
        }
      `}</style>
      
      <div className="cloud-layer absolute inset-0 pointer-events-none">
        {clouds.map(cloud => (
          <FloatingCloud
            key={cloud.id}
            size={cloud.size}
            position={cloud.position}
            opacity={cloud.opacity}
            speed={cloud.speed}
            delay={cloud.delay}
          />
        ))}
      </div>
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export { CloudScene, FloatingCloud };