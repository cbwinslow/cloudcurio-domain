import { Button } from '@/components/ui/button';
import { AICard, AICardContent, AICardDescription, AICardHeader, AICardTitle } from '@/components/ui/ai-card';
import { AIBadge } from '@/components/ui/ai-badge';
import { CloudScene } from '@/components/visual/clouds';
import Link from 'next/link';
import { ArrowRight, BookOpen, Search, Database, Code, Sparkles, Brain, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <CloudScene density="moderate" speed="slow">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-16 text-center">
          <div className="inline-block mb-4">
            <AIBadge variant="ai" className="text-sm">
              <Sparkles className="h-3 w-3 mr-1" />
              AI-Powered
            </AIBadge>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
            CloudPuzzles.cc
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Advanced research tools, AI-powered content generation, and knowledge management platform
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="gap-2" asChild>
              <Link href="/dashboard">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <Link href="/blog">
                Explore Blog
                <BookOpen className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Powerful Tools for Researchers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AICard variant="research">
              <AICardHeader>
                <div className="flex items-center gap-2">
                  <Search className="h-6 w-6 text-blue-600" />
                  <AIBadge variant="research" className="text-xs">Research</AIBadge>
                </div>
                <AICardTitle>Deep Research Tool</AICardTitle>
                <AICardDescription>AI-powered research with source citations</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <p>Generate comprehensive research reports with verified sources and clickable citations.</p>
              </AICardContent>
            </AICard>
            
            <AICard variant="blog">
              <AICardHeader>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-emerald-600" />
                  <AIBadge variant="blog" className="text-xs">Content</AIBadge>
                </div>
                <AICardTitle>Sophisticated Blog</AICardTitle>
                <AICardDescription>AI-enhanced content creation</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <p>Create and maintain a professional blog with AI-assisted writing and research.</p>
              </AICardContent>
            </AICard>
            
            <AICard variant="knowledge">
              <AICardHeader>
                <div className="flex items-center gap-2">
                  <Database className="h-6 w-6 text-purple-600" />
                  <AIBadge variant="knowledge" className="text-xs">Knowledge</AIBadge>
                </div>
                <AICardTitle>Knowledge Base</AICardTitle>
                <AICardDescription>Organize and connect your research</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <p>Build a personal knowledge base with vector search and semantic connections.</p>
              </AICardContent>
            </AICard>
            
            <AICard variant="analytics">
              <AICardHeader>
                <div className="flex items-center gap-2">
                  <Code className="h-6 w-6 text-amber-600" />
                  <AIBadge variant="analytics" className="text-xs">Tools</AIBadge>
                </div>
                <AICardTitle>Documentation Gatherer</AICardTitle>
                <AICardDescription>Automated docs collection</AICardDescription>
              </AICardHeader>
              <AICardContent>
                <p>Collect and organize documentation from various sources automatically.</p>
              </AICardContent>
            </AICard>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary/10 to-purple-500/10 dark:from-primary/5 dark:to-purple-500/5 rounded-xl p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Ready to enhance your research workflow?
            </h2>
            <p className="text-muted-foreground mb-6">
              Join CloudPuzzles.cc today and unlock the power of AI-assisted research and knowledge management.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/dashboard">
                  <Zap className="h-4 w-4" />
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/demo">View Demo</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </CloudScene>
  );
}