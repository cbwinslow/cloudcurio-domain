'use client';

import { useState, useEffect } from 'react';
import { useAppTheme } from '@/lib/theme-manager';
import { Button } from '@/components/ui/button';
import { Cloud, Cpu } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export function ThemeToggleButton() {
  const { theme, setTheme } = useAppTheme();
  const [mounted, setMounted] = useState(false);

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="rounded-full">
        <Cloud className="h-5 w-5" />
        <span className="sr-only">Loading theme</span>
      </Button>
    );
  }

  const toggleTheme = () => {
    const newTheme = theme === 'cloud' ? 'octopus' : 'cloud';
    setTheme(newTheme);
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme}
            className="rounded-full relative"
            aria-label={`Switch to ${theme === 'cloud' ? 'octopus' : 'cloud'} theme`}
          >
            <div className="relative h-5 w-5">
              <Cloud 
                className={`h-5 w-5 absolute inset-0 transition-all duration-300 ${
                  theme === 'cloud' 
                    ? 'scale-100 rotate-0 opacity-100' 
                    : 'scale-0 rotate-180 opacity-0'
                }`} 
              />
              <Cpu 
                className={`h-5 w-5 absolute inset-0 transition-all duration-300 ${
                  theme === 'octopus' 
                    ? 'scale-100 rotate-0 opacity-100' 
                    : 'scale-0 -rotate-180 opacity-0'
                }`} 
              />
            </div>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <p>
            {theme === 'cloud' 
              ? 'Switch to Octopus Hacker Theme' 
              : 'Switch to Cloud Theme'}
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}