import React, { useEffect, useRef } from 'react';

interface CloudBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  density?: 'sparse' | 'moderate' | 'dense';
  speed?: 'slow' | 'medium' | 'fast';
}

const CloudBackground: React.FC<CloudBackgroundProps> = ({ 
  children, 
  className = '',
  density = 'moderate',
  speed = 'medium'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<SVGSVGElement[]>([]);
  const animationRef = useRef<number>(0);
  
  // Cloud configurations based on density
  const cloudDensity = {
    sparse: 3,
    moderate: 6,
    dense: 10
  };
  
  const cloudSpeed = {
    slow: 0.5,
    medium: 1,
    fast: 1.5
  };

  // Create a single cloud SVG element
  const createCloud = (id: number) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('className', 'cloud');
    svg.setAttribute('style', `
      position: absolute;
      top: ${Math.random() * 100}vh;
      left: ${-10 - Math.random() * 20}vw;
      width: ${10 + Math.random() * 30}vw;
      opacity: ${0.1 + Math.random() * 0.2};
      z-index: -1;
      pointer-events: none;
      transition: opacity 0.3s ease;
    `);
    svg.setAttribute('viewBox', '0 0 100 60');

    // Create cloud paths with different shapes
    const cloudTypes = [
      // Basic cloud shape
      `<path d="M15,30 Q20,15 35,15 Q40,5 55,10 Q70,5 80,20 Q85,35 70,40 Q60,50 45,45 Q30,50 20,40 Q10,35 15,30 Z" fill="currentColor" />`,
      // Puffy cloud shape
      `<path d="M20,35 Q15,25 25,15 Q35,10 45,15 Q55,10 65,20 Q75,15 85,25 Q90,35 80,40 Q70,45 60,40 Q50,45 40,40 Q30,45 20,40 Z" fill="currentColor" />`,
      // Long cloud shape
      `<path d="M10,30 Q15,20 25,20 Q30,10 40,15 Q50,10 60,15 Q70,10 80,20 Q85,30 80,35 Q70,40 60,35 Q50,40 40,35 Q30,40 20,35 Q15,40 10,30 Z" fill="currentColor" />`
    ];
    
    svg.innerHTML = cloudTypes[Math.floor(Math.random() * cloudTypes.length)];
    return svg;
  };

  // Animate clouds
  const animateClouds = () => {
    cloudsRef.current.forEach((cloud, index) => {
      const currentLeft = parseFloat(cloud.getAttribute('left') || '0');
      const newLeft = currentLeft + (0.1 * cloudSpeed[speed]);
      const containerWidth = window.innerWidth;
      
      if (newLeft > containerWidth + 50) {
        // Reset cloud to the left when it moves off screen
        cloud.setAttribute('left', `${-50 - Math.random() * 50}`);
        cloud.setAttribute('top', `${Math.random() * 100}vh`);
      } else {
        cloud.style.left = `${newLeft}px`;
      }
    });
    
    animationRef.current = requestAnimationFrame(animateClouds);
  };

  useEffect(() => {
    if (!containerRef.current) return;

    // Create clouds
    const cloudCount = cloudDensity[density];
    const container = containerRef.current;
    
    for (let i = 0; i < cloudCount; i++) {
      const cloud = createCloud(i);
      container.appendChild(cloud);
      cloudsRef.current.push(cloud);
      
      // Set initial position
      cloud.setAttribute('left', `${-50 - Math.random() * 50}`);
      cloud.setAttribute('top', `${Math.random() * 100}vh`);
    }

    // Start animation
    animationRef.current = requestAnimationFrame(animateClouds);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationRef.current);
      cloudsRef.current.forEach(cloud => cloud.remove());
      cloudsRef.current = [];
    };
  }, [density, speed]);

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden w-full h-full ${className}`}
      style={{ 
        background: 'linear-gradient(to bottom, #87CEEB, #E0F6FF)',
        minHeight: '100vh'
      }}
    >
      {children}
    </div>
  );
};

export default CloudBackground;