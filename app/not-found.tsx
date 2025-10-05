import { Button } from '@/components/ui/button';
import { CloudScene } from '@/components/visual/clouds';
import Link from 'next/link';
import { Home, Search, Cloud } from 'lucide-react';

export default function NotFound() {
  return (
    <CloudScene density="dense" speed="medium">
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-block mb-6">
            <Cloud className="h-24 w-24 text-blue-400 mx-auto animate-pulse" />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            404
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            Lost in the Clouds?
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8">
            Even the best researchers sometimes lose their way. The page you're looking for seems to have drifted away like a digital cloud.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2" asChild>
              <Link href="/">
                <Home className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <Link href="/search">
                <Search className="h-4 w-4" />
                Search Cloud Puzzles
              </Link>
            </Button>
          </div>
          
          <div className="mt-12 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <h3 className="text-xl font-semibold mb-2">Fun Fact</h3>
            <p className="text-muted-foreground">
              Just like real clouds, digital clouds are made up of tiny particles—except ours are made of data! 
              Our cloud platform can process over 1 million research queries per hour.
            </p>
          </div>
        </div>
      </div>
    </CloudScene>
  );
}