'use client';

import { useAuth } from '@/components/auth/AuthProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, BookOpen, Database, Code, Package, Settings, BarChart3 } from 'lucide-react';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return <div className="container py-8">Loading...</div>;
  }

  if (!user) {
    router.push('/auth/signin');
    return null;
  }

  const tools = [
    {
      title: 'Deep Research',
      description: 'AI-powered research with source citations',
      icon: Search,
      href: '/tools/research',
    },
    {
      title: 'Web Crawler',
      description: 'Crawl and extract content from websites',
      icon: Package,
      href: '/tools/crawler',
    },
    {
      title: 'Knowledge Base',
      description: 'Organize and connect your research',
      icon: Database,
      href: '/knowledge-base',
    },
    {
      title: 'Documentation Gatherer',
      description: 'Collect software documentation',
      icon: Code,
      href: '/tools/docs-gatherer',
    },
    {
      title: 'Blog Editor',
      description: 'Create AI-enhanced content',
      icon: BookOpen,
      href: '/blog/editor',
    },
    {
      title: 'API Key Management',
      description: 'Manage your API keys',
      icon: Settings,
      href: '/api-keys',
    },
    {
      title: 'Analytics',
      description: 'Track your usage and insights',
      icon: BarChart3,
      href: '/dashboard/analytics',
    },
  ];

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Welcome to CloudCurio.cc</h1>
        <p className="text-muted-foreground mt-2">
          Your AI-powered research and knowledge management platform
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link key={tool.href} href={tool.href}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Icon className="h-5 w-5 text-primary" />
                    <CardTitle>{tool.title}</CardTitle>
                  </div>
                  <CardDescription>{tool.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    Launch Tool
                  </Button>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>1. Add API Keys</CardTitle>
              <CardDescription>Connect your AI service accounts</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/api-keys">Manage Keys</Link>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>2. Start Researching</CardTitle>
              <CardDescription>Begin your first deep research project</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline">
                <Link href="/tools/research">Start Research</Link>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>3. Build Knowledge</CardTitle>
              <CardDescription>Organize your findings in your knowledge base</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline">
                <Link href="/knowledge-base">Create Knowledge Base</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}