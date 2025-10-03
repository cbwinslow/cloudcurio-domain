'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { Button } from '@/components/ui/button';
import { AICard, AICardContent, AICardDescription, AICardHeader, AICardTitle } from '@/components/ui/ai-card';
import { AIBadge } from '@/components/ui/ai-badge';
import { Progress } from '@/components/ui/progress';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Search, 
  BookOpen, 
  Database, 
  Code, 
  Package, 
  Settings, 
  BarChart3,
  TrendingUp,
  DollarSign,
  Zap,
  ExternalLink,
  Activity,
  User,
  ArrowRight,
  Sparkles,
  Cloud
} from 'lucide-react';
import { CloudScene } from '@/components/visual/clouds';
import { MonetizationService } from '@/lib/monetization/service';

type Tool = {
  title: string;
  description: string;
  icon: any;
  href: string;
  status: 'active' | 'beta' | 'coming-soon';
};

type UsageStats = {
  totalMonthlyCost: number;
  totalWeeklyCost: number;
  totalDailyCost: number;
  tokensThisMonth: number;
  usageCountThisMonth: number;
  topProvider: string;
};

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [usageStats, setUsageStats] = useState<UsageStats | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);

  if (loading) {
    return <div className="container py-8">Loading...</div>;
  }

  if (!user) {
    router.push('/auth/signin');
    return null;
  }

  // Load usage stats
  useEffect(() => {
    const loadStats = async () => {
      try {
        const stats = await MonetizationService.getUserUsageStats(user.id);
        setUsageStats(stats.stats as UsageStats);
      } catch (error) {
        console.error('Error loading usage stats:', error);
      } finally {
        setLoadingStats(false);
      }
    };

    if (user) {
      loadStats();
    }
  }, [user]);

  const tools: Tool[] = [
    {
      title: 'Deep Research',
      description: 'AI-powered research with source citations',
      icon: Search,
      href: '/tools/research',
      status: 'active',
    },
    {
      title: 'Web Crawler',
      description: 'Crawl and extract content from websites',
      icon: Package,
      href: '/tools/crawler',
      status: 'active',
    },
    {
      title: 'Knowledge Base',
      description: 'Organize and connect your research',
      icon: Database,
      href: '/knowledge-base',
      status: 'active',
    },
    {
      title: 'Documentation Gatherer',
      description: 'Collect software documentation',
      icon: Code,
      href: '/tools/docs-gatherer',
      status: 'active',
    },
    {
      title: 'Blog Editor',
      description: 'Create AI-enhanced content',
      icon: BookOpen,
      href: '/blog/editor',
      status: 'active',
    },
    {
      title: 'External DBs',
      description: 'Connect your own databases',
      icon: ExternalLink,
      href: '/external-dbs',
      status: 'beta',
    },
    {
      title: 'AI Assistant',
      description: 'Chat with RAG-powered assistant',
      icon: Zap,
      href: '/chat',
      status: 'active',
    },
    {
      title: 'API Key Management',
      description: 'Manage your API keys',
      icon: Settings,
      href: '/api-keys',
      status: 'active',
    },
    {
      title: 'Usage Analytics',
      description: 'Track your usage and costs',
      icon: BarChart3,
      href: '/dashboard/analytics',
      status: 'active',
    },
  ];

  return (
    <CloudScene density="sparse" speed="slow">
      <div className="container py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-3xl font-bold">Welcome back, {user.email?.split('@')[0]}</h1>
            <Cloud className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-muted-foreground">
            Your AI-powered research and knowledge management platform
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <AICard variant="analytics" className="border">
            <AICardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <AICardTitle className="text-sm font-medium">Monthly Cost</AICardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </AICardHeader>
            <AICardContent>
              <div className="text-2xl font-bold">
                {loadingStats ? '...' : `$${usageStats?.totalMonthlyCost.toFixed(2) || '0.00'}`}
              </div>
              <p className="text-xs text-muted-foreground">
                {loadingStats ? 'Loading...' : `+${usageStats?.totalWeeklyCost.toFixed(2)} from last week`}
              </p>
            </AICardContent>
          </AICard>
          <AICard variant="analytics" className="border">
            <AICardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <AICardTitle className="text-sm font-medium">API Usage</AICardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </AICardHeader>
            <AICardContent>
              <div className="text-2xl font-bold">
                {loadingStats ? '...' : usageStats?.usageCountThisMonth || 0}
              </div>
              <p className="text-xs text-muted-foreground">
                {loadingStats ? 'Loading...' : 'requests this month'}
              </p>
            </AICardContent>
          </AICard>
          <AICard variant="analytics" className="border">
            <AICardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <AICardTitle className="text-sm font-medium">Tokens Used</AICardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </AICardHeader>
            <AICardContent>
              <div className="text-2xl font-bold">
                {loadingStats ? '...' : (usageStats?.tokensThisMonth || 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                {loadingStats ? 'Loading...' : 'this month'}
              </p>
            </AICardContent>
          </AICard>
          <AICard variant="analytics" className="border">
            <AICardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <AICardTitle className="text-sm font-medium">Top Provider</AICardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </AICardHeader>
            <AICardContent>
              <div className="text-2xl font-bold">
                {loadingStats ? '...' : usageStats?.topProvider || 'None'}
              </div>
              <p className="text-xs text-muted-foreground">
                {loadingStats ? 'Loading...' : 'by usage'}
              </p>
            </AICardContent>
          </AICard>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.href} href={tool.href}>
                <AICard 
                  className="hover:shadow-md transition-shadow cursor-pointer h-full border"
                  variant={
                    tool.title.includes('Research') ? 'research' : 
                    tool.title.includes('Blog') || tool.title.includes('Editor') ? 'blog' : 
                    tool.title.includes('Knowledge') ? 'knowledge' : 
                    'analytics'
                  }
                >
                  <AICardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-2">
                        <Icon className="h-5 w-5 text-primary" />
                        <AICardTitle>{tool.title}</AICardTitle>
                      </div>
                      <AIBadge variant={
                        tool.status === 'active' ? 'default' : 
                        tool.status === 'beta' ? 'secondary' : 
                        'outline'
                      }>
                        {tool.status.replace('-', ' ')}
                      </AIBadge>
                    </div>
                    <AICardDescription>{tool.description}</AICardDescription>
                  </AICardHeader>
                  <AICardContent>
                    <Button variant="outline" className="w-full">
                      Launch Tool
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </AICardContent>
                </AICard>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Getting Started */}
          <AICard variant="blog" className="border">
            <AICardHeader>
              <AICardTitle>Getting Started</AICardTitle>
              <AICardDescription>
                Follow these steps to get the most out of CloudCurio
              </AICardDescription>
            </AICardHeader>
            <AICardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-primary text-primary-foreground rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold mt-0.5">1</div>
                  <div>
                    <h4 className="font-medium">Add API Keys</h4>
                    <p className="text-sm text-muted-foreground">Connect your AI service accounts to unlock all features</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-primary text-primary-foreground rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold mt-0.5">2</div>
                  <div>
                    <h4 className="font-medium">Connect External DBs</h4>
                    <p className="text-sm text-muted-foreground">Link your own databases for enhanced RAG capabilities</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-primary text-primary-foreground rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold mt-0.5">3</div>
                  <div>
                    <h4 className="font-medium">Start Creating</h4>
                    <p className="text-sm text-muted-foreground">Generate content, conduct research, and build your knowledge base</p>
                  </div>
                </div>
              </div>
              <Button className="mt-6 w-full gap-2" asChild>
                <Link href="/api-keys">
                  <Sparkles className="h-4 w-4" />
                  Get Started
                </Link>
              </Button>
            </AICardContent>
          </AICard>

          {/* Recent Activity */}
          <AICard variant="knowledge" className="border">
            <AICardHeader>
              <AICardTitle>Recent Activity</AICardTitle>
              <AICardDescription>
                Your latest interactions with CloudCurio tools
              </AICardDescription>
            </AICardHeader>
            <AICardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Research Session</h4>
                    <p className="text-sm text-muted-foreground">Completed new AI research</p>
                  </div>
                  <span className="text-sm text-muted-foreground">2 hours ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Blog Post</h4>
                    <p className="text-sm text-muted-foreground">Published new article</p>
                  </div>
                  <span className="text-sm text-muted-foreground">1 day ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Knowledge Base</h4>
                    <p className="text-sm text-muted-foreground">Added new resources</p>
                  </div>
                  <span className="text-sm text-muted-foreground">3 days ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">API Usage</h4>
                    <p className="text-sm text-muted-foreground">Used 1,240 tokens</p>
                  </div>
                  <span className="text-sm text-muted-foreground">4 days ago</span>
                </div>
              </div>
            </AICardContent>
          </AICard>
        </div>
      </div>
    </CloudScene>
  );
}