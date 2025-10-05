import { Button } from '@/components/ui/button';
import { AICard, AICardContent, AICardDescription, AICardHeader, AICardTitle } from '@/components/ui/ai-card';
import { AIBadge } from '@/components/ui/ai-badge';
import { CloudScene } from '@/components/visual/clouds';
import CloudLoader from '@/components/visual/cloud-loader';
import CloudProgressBar from '@/components/visual/cloud-progress';
import Link from 'next/link';
import { 
  Cloud, 
  Zap, 
  Sparkles, 
  Wind, 
  Sun, 
  Droplets, 
  Thermometer,
  Eye,
  EyeOff
} from 'lucide-react';
import { useState } from 'react';

export default function CloudDemoPage() {
  const [showLoader, setShowLoader] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const startLoader = () => {
    setShowLoader(true);
    setTimeout(() => setShowLoader(false), 3000);
  };
  
  const startProgress = () => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  return (
    <CloudScene density="dense" speed="medium">
      <div className="container py-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600">
            Cloud Components Demo
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of all the beautiful cloud-themed components in CloudPuzzles.cc
          </p>
        </div>

        {/* Cloud Scene Variants */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
            <Cloud className="h-6 w-6 text-blue-500" />
            Cloud Scene Variants
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <AICard variant="blog">
              <AICardHeader>
                <AICardTitle>Sparse Clouds</AICardTitle>
                <AICardDescription>Fewer clouds for minimal distraction</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <div className="h-32 bg-gradient-to-b from-blue-100 to-blue-50 rounded-lg relative overflow-hidden">
                  <CloudScene density="sparse" speed="slow" className="absolute inset-0" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-white/80 px-3 py-1 rounded-full text-sm font-medium">
                      Sparse Cloud Scene
                    </span>
                  </div>
                </div>
              </AICardContent>
            </AICard>
            
            <AICard variant="knowledge">
              <AICardHeader>
                <AICardTitle>Moderate Clouds</AICardTitle>
                <AICardDescription>Balanced cloud density</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <div className="h-32 bg-gradient-to-b from-blue-100 to-blue-50 rounded-lg relative overflow-hidden">
                  <CloudScene density="moderate" speed="medium" className="absolute inset-0" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-white/80 px-3 py-1 rounded-full text-sm font-medium">
                      Moderate Cloud Scene
                    </span>
                  </div>
                </div>
              </AICardContent>
            </AICard>
            
            <AICard variant="analytics">
              <AICardHeader>
                <AICardTitle>Dense Clouds</AICardTitle>
                <AICardDescription>Many clouds for atmospheric effect</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <div className="h-32 bg-gradient-to-b from-blue-100 to-blue-50 rounded-lg relative overflow-hidden">
                  <CloudScene density="dense" speed="fast" className="absolute inset-0" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-white/80 px-3 py-1 rounded-full text-sm font-medium">
                      Dense Cloud Scene
                    </span>
                  </div>
                </div>
              </AICardContent>
            </AICard>
          </div>
        </section>

        {/* Cloud Loaders */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
            <Zap className="h-6 w-6 text-yellow-500" />
            Cloud Loaders
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AICard variant="research">
              <AICardHeader>
                <AICardTitle>Cloud Loader</AICardTitle>
                <AICardDescription>Standard cloud-themed loader</AICardDescription>
              </AICardHeader>
              <AICardContent className="flex flex-col items-center">
                <CloudLoader message="Processing your request..." size="md" variant="cloud" />
                <Button onClick={startLoader} className="mt-4">
                  Show Loader
                </Button>
              </AICardContent>
            </AICard>
            
            <AICard variant="blog">
              <AICardHeader>
                <AICardTitle>Sparkle Loader</AICardTitle>
                <AICardDescription>Magical sparkle-themed loader</AICardDescription>
              </AICardHeader>
              <AICardContent className="flex flex-col items-center">
                <CloudLoader message="Generating content..." size="md" variant="sparkle" />
                <Button onClick={startLoader} className="mt-4">
                  Show Loader
                </Button>
              </AICardContent>
            </AICard>
            
            <AICard variant="knowledge">
              <AICardHeader>
                <AICardTitle>Zap Loader</AICardTitle>
                <AICardDescription>Energetic zap-themed loader</AICardDescription>
              </AICardHeader>
              <AICardContent className="flex flex-col items-center">
                <CloudLoader message="Charging up..." size="md" variant="zap" />
                <Button onClick={startLoader} className="mt-4">
                  Show Loader
                </Button>
              </AICardContent>
            </AICard>
          </div>
          
          {showLoader && (
            <AICard className="mt-6">
              <AICardContent>
                <CloudLoader message="Demonstrating cloud loader in action..." size="lg" />
              </AICardContent>
            </AICard>
          )}
        </section>

        {/* Cloud Progress Bar */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
            <Wind className="h-6 w-6 text-green-500" />
            Cloud Progress Bar
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AICard variant="analytics">
              <AICardHeader>
                <AICardTitle>Animated Progress</AICardTitle>
                <AICardDescription>Progress bar with floating cloud indicators</AICardDescription>
              </AICardHeader>
              <AICardContent className="space-y-6">
                <CloudProgressBar 
                  value={progress} 
                  max={100} 
                  label="AI Processing" 
                  showPercentage={true} 
                />
                <Button onClick={startProgress} disabled={progress > 0 && progress < 100}>
                  {progress > 0 && progress < 100 ? 'Processing...' : 'Start Progress'}
                </Button>
              </AICardContent>
            </AICard>
            
            <AICard variant="research">
              <AICardHeader>
                <AICardTitle>Custom Labels</AICardTitle>
                <AICardDescription>Progress bar with custom labels and values</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <CloudProgressBar 
                  value={750} 
                  max={1000} 
                  label="Documents Processed" 
                  showPercentage={false} 
                />
                <div className="mt-4 flex justify-between text-sm">
                  <span className="flex items-center gap-1">
                    <Sun className="h-4 w-4 text-yellow-500" />
                    Sunny Day
                  </span>
                  <span className="flex items-center gap-1">
                    <Droplets className="h-4 w-4 text-blue-500" />
                    65% Humidity
                  </span>
                  <span className="flex items-center gap-1">
                    <Thermometer className="h-4 w-4 text-red-500" />
                    72°F
                  </span>
                </div>
              </AICardContent>
            </AICard>
          </div>
        </section>

        {/* Cloud Badges */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-purple-500" />
            Cloud Badges
          </h2>
          
          <AICard>
            <AICardHeader>
              <AICardTitle>Variety of Cloud Badges</AICardTitle>
              <AICardDescription>Different styles and themes for various contexts</AICardDescription>
            </AICardHeader>
            <AICardContent>
              <div className="flex flex-wrap gap-4">
                <AIBadge variant="ai">AI Powered</AIBadge>
                <AIBadge variant="research">Research</AIBadge>
                <AIBadge variant="blog">Content</AIBadge>
                <AIBadge variant="knowledge">Knowledge</AIBadge>
                <AIBadge variant="analytics">Analytics</AIBadge>
                <AIBadge variant="default">Default</AIBadge>
                <AIBadge variant="secondary">Secondary</AIBadge>
                <AIBadge variant="outline">Outline</AIBadge>
                <AIBadge variant="destructive">Destructive</AIBadge>
              </div>
              
              <div className="mt-6 flex flex-wrap gap-4">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Visible
                </Button>
                <Button variant="outline" size="sm">
                  <EyeOff className="h-4 w-4 mr-2" />
                  Hidden
                </Button>
              </div>
            </AICardContent>
          </AICard>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <AICard className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <AICardContent>
              <h2 className="text-2xl font-bold mb-4">Ready to Float with Clouds?</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Experience the full power of CloudPuzzles.cc with our cloud-themed interface that makes research feel like floating on air.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/dashboard">
                    <Cloud className="h-4 w-4 mr-2" />
                    Get Started
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/blog">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Explore Features
                  </Link>
                </Button>
              </div>
            </AICardContent>
          </AICard>
        </section>
      </div>
    </CloudScene>
  );
}