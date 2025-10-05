import { Button } from '@/components/ui/button';
import { AICard, AICardContent, AICardDescription, AICardHeader, AICardTitle } from '@/components/ui/ai-card';
import { AIBadge } from '@/components/ui/ai-badge';
import Link from 'next/link';
import { ArrowRight, BookOpen, Search, Database, Code, Sparkles, Brain, Zap, Cpu, Terminal } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted crt-effect">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-16 text-center">
          <div className="inline-block mb-4">
            <AIBadge variant="ai" className="text-sm">
              <Cpu className="h-3 w-3 mr-1" />
              CYBER OCTOPUS MODE
            </AIBadge>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 glitch-text bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-purple-600 pixel-font">
            CLOUDCURIO.CC
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Advanced research tools, AI-powered content generation, and knowledge management platform
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="gap-2 bg-green-600 hover:bg-green-500 text-black" asChild>
              <Link href="/dashboard">
                INITIATE SEQUENCE
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="gap-2 border-green-500 text-green-400 hover:bg-green-500/20" asChild>
              <Link href="/blog">
                EXPLORE BLOG
                <Terminal className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 glitch-text">POWERFUL TOOLS FOR RESEARCHERS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AICard variant="research" className="border border-green-500/30 bg-black/50">
              <AICardHeader>
                <div className="flex items-center gap-2">
                  <Search className="h-6 w-6 text-blue-400" />
                  <AIBadge variant="research" className="text-xs border border-blue-500/30 bg-blue-900/20 text-blue-400">
                    RESEARCH
                  </AIBadge>
                </div>
                <AICardTitle className="text-green-400">DEEP RESEARCH TOOL</AICardTitle>
                <AICardDescription className="text-green-700">AI-powered research with source citations</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <p className="text-green-400">Generate comprehensive research reports with verified sources and clickable citations.</p>
              </AICardContent>
            </AICard>
            
            <AICard variant="blog" className="border border-green-500/30 bg-black/50">
              <AICardHeader>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-emerald-400" />
                  <AIBadge variant="blog" className="text-xs border border-emerald-500/30 bg-emerald-900/20 text-emerald-400">
                    CONTENT
                  </AIBadge>
                </div>
                <AICardTitle className="text-green-400">SOPHISTICATED BLOG</AICardTitle>
                <AICardDescription className="text-green-700">AI-enhanced content creation</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <p className="text-green-400">Create and maintain a professional blog with AI-assisted writing and research.</p>
              </AICardContent>
            </AICard>
            
            <AICard variant="knowledge" className="border border-green-500/30 bg-black/50">
              <AICardHeader>
                <div className="flex items-center gap-2">
                  <Database className="h-6 w-6 text-purple-400" />
                  <AIBadge variant="knowledge" className="text-xs border border-purple-500/30 bg-purple-900/20 text-purple-400">
                    KNOWLEDGE
                  </AIBadge>
                </div>
                <AICardTitle className="text-green-400">KNOWLEDGE BASE</AICardTitle>
                <AICardDescription className="text-green-700">Organize and connect your research</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <p className="text-green-400">Build a personal knowledge base with vector search and semantic connections.</p>
              </AICardContent>
            </AICard>
            
            <AICard variant="analytics" className="border border-green-500/30 bg-black/50">
              <AICardHeader>
                <div className="flex items-center gap-2">
                  <Code className="h-6 w-6 text-amber-400" />
                  <AIBadge variant="analytics" className="text-xs border border-amber-500/30 bg-amber-900/20 text-amber-400">
                    TOOLS
                  </AIBadge>
                </div>
                <AICardTitle className="text-green-400">DOC GATHERER</AICardTitle>
                <AICardDescription className="text-green-700">Automated docs collection</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <p className="text-green-400">Collect and organize documentation from various sources automatically.</p>
              </AICardContent>
            </AICard>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-green-900/20 to-purple-900/20 dark:from-green-900/10 dark:to-purple-900/10 rounded-xl p-8 text-center border border-green-500/30">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2 glitch-text">
              <Brain className="h-5 w-5 text-green-400" />
              READY TO ENHANCE YOUR RESEARCH WORKFLOW?
            </h2>
            <p className="text-green-400 mb-6">
              Join CloudPuzzles.cc today and unlock the power of AI-assisted research and knowledge management.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="gap-2 bg-green-600 hover:bg-green-500 text-black" asChild>
                <Link href="/dashboard">
                  <Zap className="h-4 w-4" />
                  START FREE TRIAL
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-green-500 text-green-400 hover:bg-green-500/20" asChild>
                <Link href="/demo">VIEW DEMO</Link>
              </Button>
            </div>
          </div>
        </section>
        
        {/* Cyberpunk Footer */}
        <div className="mt-12 text-center text-green-700 text-sm">
          <p>SYSTEM STATUS: <span className="text-green-400">ONLINE</span> | TENTACLES DEPLOYED: <span className="text-purple-400">8/8</span></p>
          <p className="mt-2">CthulhuPus v2.0 - Neural Network Operational</p>
        </div>
      </div>
      
      {/* Scanline Effect */}
      <div className="scanline fixed inset-0 pointer-events-none z-50"></div>
    </div>
  );
}