'use client';

import { useState, useEffect } from 'react';
import { useAppTheme } from '@/lib/theme-manager';
import { Button } from '@/components/ui/button';
import { AICard, AICardContent, AICardHeader, AICardTitle } from '@/components/ui/ai-card';
import { Cloud, Cpu } from 'lucide-react';

export default function ThemeTestPage() {
  const { theme, setTheme, toggleTheme } = useAppTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div>Loading...</div>;
  }

  const isCyberpunk = theme === 'octopus';

  return (
    <div className={`container py-8 ${isCyberpunk ? 'crt-effect' : ''}`}>
      <h1 className="text-3xl font-bold mb-8">
        {isCyberpunk ? 'CYBERPUNK THEME TEST' : 'Cloud Theme Test'}
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AICard variant="research" className={isCyberpunk ? "border border-green-500/30 bg-black/50" : ""}>
          <AICardHeader>
            <AICardTitle className={isCyberpunk ? "text-green-400" : ""}>
              Current Theme
            </AICardTitle>
          </AICardHeader>
          <AICardContent>
            <div className="flex items-center gap-2 mb-4">
              {theme === 'cloud' ? (
                <Cloud className="h-6 w-6 text-blue-500" />
              ) : (
                <Cpu className="h-6 w-6 text-green-500" />
              )}
              <span className={isCyberpunk ? "text-green-400" : ""}>
                {theme === 'cloud' ? 'Cloud Theme' : 'Octopus Hacker Theme'}
              </span>
            </div>
            <p className={isCyberpunk ? "text-green-700" : "text-muted-foreground"}>
              {isCyberpunk 
                ? 'CURRENTLY OPERATING IN CYBERPUNK MODE' 
                : 'Currently using the default cloud theme'}
            </p>
          </AICardContent>
        </AICard>
        
        <AICard variant="blog" className={isCyberpunk ? "border border-green-500/30 bg-black/50" : ""}>
          <AICardHeader>
            <AICardTitle className={isCyberpunk ? "text-green-400" : ""}>
              Theme Controls
            </AICardTitle>
          </AICardHeader>
          <AICardContent className="space-y-4">
            <Button 
              onClick={() => setTheme('cloud')} 
              variant={theme === 'cloud' ? 'default' : 'outline'}
              className={isCyberpunk && theme !== 'cloud' ? "border border-green-500/30 text-green-400 hover:bg-green-500/20" : ""}
            >
              <Cloud className="h-4 w-4 mr-2" />
              Cloud Theme
            </Button>
            <Button 
              onClick={() => setTheme('octopus')} 
              variant={theme === 'octopus' ? 'default' : 'outline'}
              className={isCyberpunk && theme !== 'octopus' ? "border border-green-500/30 text-green-400 hover:bg-green-500/20" : ""}
            >
              <Cpu className="h-4 w-4 mr-2" />
              Octopus Hacker
            </Button>
            <Button 
              onClick={toggleTheme} 
              className={isCyberpunk ? "bg-green-600 hover:bg-green-500 text-black" : ""}
            >
              Toggle Theme
            </Button>
          </AICardContent>
        </AICard>
      </div>
      
      {isCyberpunk && (
        <div className="mt-8 text-center text-green-700">
          <p>SYSTEM STATUS: <span className="text-green-400">OPERATIONAL</span></p>
          <p className="mt-2">Cyberpunk theme is active with CRT effects and scanlines</p>
        </div>
      )}
    </div>
  );
}