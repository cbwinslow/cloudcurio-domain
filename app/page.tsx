import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight, BookOpen, Search, Database, Code } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-16 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
            CloudCurio.cc
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Advanced research tools, AI-powered content generation, and knowledge management platform
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/blog">Explore Blog</Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Powerful Tools for Researchers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <Search className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Deep Research Tool</CardTitle>
                <CardDescription>AI-powered research with source citations</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Generate comprehensive research reports with verified sources and clickable citations.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <BookOpen className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Sophisticated Blog</CardTitle>
                <CardDescription>AI-enhanced content creation</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Create and maintain a professional blog with AI-assisted writing and research.</p>
              </CardContent>
            >
            
            <Card>
              <CardHeader>
                <Database className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Knowledge Base</CardTitle>
                <CardDescription>Organize and connect your research</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Build a personal knowledge base with vector search and semantic connections.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <Code className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Documentation Gatherer</CardTitle>
                <CardDescription>Automated docs collection</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Collect and organize documentation from various sources automatically.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary/5 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to enhance your research workflow?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join CloudCurio.cc today and unlock the power of AI-assisted research and knowledge management.
          </p>
          <Button size="lg" asChild>
            <Link href="/dashboard">
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </section>
      </div>
    </div>
  );
}