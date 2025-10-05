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
  Cpu,
  Terminal
} from 'lucide-react';
import { MonetizationService } from '@/lib/monetization/service';
import { useAppTheme } from '@/lib/theme-manager';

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
  const { theme } = useAppTheme();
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
        // Mock data for now
        const mockStats: UsageStats = {
          totalMonthlyCost: 42.75,
          totalWeeklyCost: 12.30,
          totalDailyCost: 3.45,
          tokensThisMonth: 12480,
          usageCountThisMonth: 86,
          topProvider: 'OpenAI'
        };
        setUsageStats(mockStats);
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

  const isCyberpunk = theme === 'octopus';

  return (
    <div className={`container py-8 ${isCyberpunk ? 'crt-effect' : ''}`}>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            {isCyberpunk ? (
              <>
                <Cpu className="h-6 w-6 text-green-500" />
                <span className="glitch-text">WELCOME BACK, {user.email?.split('@')[0].toUpperCase()}</span>
              </>
            ) : (
              `Welcome back, ${user.email?.split('@')[0]}`
            )}
          </h1>
        </div>
        <p className={isCyberpunk ? "text-green-400" : "text-muted-foreground"}>
          {isCyberpunk 
            ? "YOUR AI-POWERED RESEARCH AND KNOWLEDGE MANAGEMENT PLATFORM IS OPERATIONAL" 
            : "Your AI-powered research and knowledge management platform"}
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <AICard variant="analytics" className={isCyberpunk ? "border border-green-500/30 bg-black/50" : ""}>
          <AICardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <AICardTitle className={`text-sm font-medium ${isCyberpunk ? "text-green-400" : ""}`}>
              Monthly Cost
            </AICardTitle>
            <DollarSign className={`h-4 w-4 ${isCyberpunk ? "text-green-500" : "text-muted-foreground"}`} />
          </AICardHeader>
          <AICardContent>
            <div className={`text-2xl font-bold ${isCyberpunk ? "text-green-400" : ""}`}>
              {loadingStats ? '...' : `$${usageStats?.totalMonthlyCost.toFixed(2) || '0.00'}`}
            </div>
            <p className={`text-xs ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
              {loadingStats ? 'Loading...' : `+${usageStats?.totalWeeklyCost.toFixed(2)} from last week`}
            </p>
          </AICardContent>
        </AICard>
        <AICard variant="analytics" className={isCyberpunk ? "border border-green-500/30 bg-black/50" : ""}>
          <AICardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <AICardTitle className={`text-sm font-medium ${isCyberpunk ? "text-green-400" : ""}`}>
              API Usage
            </AICardTitle>
            <Activity className={`h-4 w-4 ${isCyberpunk ? "text-green-500" : "text-muted-foreground"}`} />
          </AICardHeader>
          <AICardContent>
            <div className={`text-2xl font-bold ${isCyberpunk ? "text-green-400" : ""}`}>
              {loadingStats ? '...' : usageStats?.usageCountThisMonth || 0}
            </div>
            <p className={`text-xs ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
              {loadingStats ? 'Loading...' : 'requests this month'}
            </p>
          </AICardContent>
        </AICard>
        <AICard variant="analytics" className={isCyberpunk ? "border border-green-500/30 bg-black/50" : ""}>
          <AICardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <AICardTitle className={`text-sm font-medium ${isCyberpunk ? "text-green-400" : ""}`}>
              Tokens Used
            </AICardTitle>
            <TrendingUp className={`h-4 w-4 ${isCyberpunk ? "text-green-500" : "text-muted-foreground"}`} />
          </AICardHeader>
          <AICardContent>
            <div className={`text-2xl font-bold ${isCyberpunk ? "text-green-400" : ""}`}>
              {loadingStats ? '...' : (usageStats?.tokensThisMonth || 0).toLocaleString()}
            </div>
            <p className={`text-xs ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
              {loadingStats ? 'Loading...' : 'this month'}
            </p>
          </AICardContent>
        </AICard>
        <AICard variant="analytics" className={isCyberpunk ? "border border-green-500/30 bg-black/50" : ""}>
          <AICardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <AICardTitle className={`text-sm font-medium ${isCyberpunk ? "text-green-400" : ""}`}>
              Top Provider
            </AICardTitle>
            <Zap className={`h-4 w-4 ${isCyberpunk ? "text-green-500" : "text-muted-foreground"}`} />
          </AICardHeader>
          <AICardContent>
            <div className={`text-2xl font-bold ${isCyberpunk ? "text-green-400" : ""}`}>
              {loadingStats ? '...' : usageStats?.topProvider || 'None'}
            </div>
            <p className={`text-xs ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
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
                className={`hover:shadow-md transition-shadow cursor-pointer h-full ${
                  isCyberpunk ? "border border-green-500/30 bg-black/50 hover:bg-black/70" : ""
                }`}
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
                      <Icon className={`h-5 w-5 ${isCyberpunk ? "text-green-500" : "text-primary"}`} />
                      <AICardTitle className={isCyberpunk ? "text-green-400" : ""}>
                        {tool.title}
                      </AICardTitle>
                    </div>
                    <AIBadge 
                      variant={
                        tool.status === 'active' ? 'default' : 
                        tool.status === 'beta' ? 'secondary' : 
                        'outline'
                      }
                      className={isCyberpunk ? "border border-green-500/30 bg-green-900/20 text-green-400" : ""}
                    >
                      {tool.status.replace('-', ' ')}
                    </AIBadge>
                  </div>
                  <AICardDescription className={isCyberpunk ? "text-green-700" : ""}>
                    {tool.description}
                  </AICardDescription>
                </AICardHeader>
                <AICardContent>
                  <Button 
                    variant="outline" 
                    className={`w-full ${
                      isCyberpunk 
                        ? "border border-green-500/30 text-green-400 hover:bg-green-500/20" 
                        : ""
                    }`}
                  >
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
        <AICard 
          variant="blog" 
          className={isCyberpunk ? "border border-green-500/30 bg-black/50" : ""}
        >
          <AICardHeader>
            <AICardTitle className={isCyberpunk ? "text-green-400" : ""}>
              {isCyberpunk ? "INITIATION PROTOCOL" : "Getting Started"}
            </AICardTitle>
            <AICardDescription className={isCyberpunk ? "text-green-700" : ""}>
              {isCyberpunk 
                ? "FOLLOW THESE STEPS TO INITIALIZE YOUR CLOUDCURIO SYSTEM" 
                : "Follow these steps to get the most out of Cloud Puzzles"}
            </AICardDescription>
          </AICardHeader>
          <AICardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className={`bg-primary text-primary-foreground rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold mt-0.5 ${isCyberpunk ? "bg-green-600" : ""}`}>
                  1
                </div>
                <div>
                  <h4 className={`font-medium ${isCyberpunk ? "text-green-400" : ""}`}>
                    {isCyberpunk ? "ADD API KEYS" : "Add API Keys"}
                  </h4>
                  <p className={`text-sm ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
                    {isCyberpunk 
                      ? "CONNECT YOUR AI SERVICE ACCOUNTS TO UNLOCK ALL FEATURES" 
                      : "Connect your AI service accounts to unlock all features"}
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className={`bg-primary text-primary-foreground rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold mt-0.5 ${isCyberpunk ? "bg-green-600" : ""}`}>
                  2
                </div>
                <div>
                  <h4 className={`font-medium ${isCyberpunk ? "text-green-400" : ""}`}>
                    {isCyberpunk ? "CONNECT EXTERNAL DBS" : "Connect External DBs"}
                  </h4>
                  <p className={`text-sm ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
                    {isCyberpunk 
                      ? "LINK YOUR OWN DATABASES FOR ENHANCED RAG CAPABILITIES" 
                      : "Link your own databases for enhanced RAG capabilities"}
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className={`bg-primary text-primary-foreground rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold mt-0.5 ${isCyberpunk ? "bg-green-600" : ""}`}>
                  3
                </div>
                <div>
                  <h4 className={`font-medium ${isCyberpunk ? "text-green-400" : ""}`}>
                    {isCyberpunk ? "START CREATING" : "Start Creating"}
                  </h4>
                  <p className={`text-sm ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
                    {isCyberpunk 
                      ? "GENERATE CONTENT, CONDUCT RESEARCH, AND BUILD YOUR KNOWLEDGE BASE" 
                      : "Generate content, conduct research, and build your knowledge base"}
                  </p>
                </div>
              </div>
            </div>
            <Button 
              className={`mt-6 w-full gap-2 ${isCyberpunk ? "bg-green-600 hover:bg-green-500 text-black" : ""}`} 
              asChild
            >
              <Link href="/api-keys">
                {isCyberpunk ? (
                  <>
                    <Terminal className="h-4 w-4" />
                    INITIATE SYSTEM
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Get Started
                  </>
                )}
              </Link>
            </Button>
          </AICardContent>
        </AICard>

        {/* Recent Activity */}
        <AICard 
          variant="knowledge" 
          className={isCyberpunk ? "border border-green-500/30 bg-black/50" : ""}
        >
          <AICardHeader>
            <AICardTitle className={isCyberpunk ? "text-green-400" : ""}>
              {isCyberpunk ? "RECENT SYSTEM ACTIVITY" : "Recent Activity"}
            </AICardTitle>
            <AICardDescription className={isCyberpunk ? "text-green-700" : ""}>
              {isCyberpunk 
                ? "YOUR LATEST INTERACTIONS WITH CLOUDCURIO TOOLS" 
                : "Your latest interactions with Cloud Puzzles tools"}
            </AICardDescription>
          </AICardHeader>
          <AICardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className={`font-medium ${isCyberpunk ? "text-green-400" : ""}`}>
                    {isCyberpunk ? "RESEARCH SESSION" : "Research Session"}
                  </h4>
                  <p className={`text-sm ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
                    {isCyberpunk ? "COMPLETED NEW AI RESEARCH" : "Completed new AI research"}
                  </p>
                </div>
                <span className={`text-sm ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
                  {isCyberpunk ? "2 HOURS AGO" : "2 hours ago"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className={`font-medium ${isCyberpunk ? "text-green-400" : ""}`}>
                    {isCyberpunk ? "BLOG POST" : "Blog Post"}
                  </h4>
                  <p className={`text-sm ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
                    {isCyberpunk ? "PUBLISHED NEW ARTICLE" : "Published new article"}
                  </p>
                </div>
                <span className={`text-sm ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
                  {isCyberpunk ? "1 DAY AGO" : "1 day ago"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className={`font-medium ${isCyberpunk ? "text-green-400" : ""}`}>
                    {isCyberpunk ? "KNOWLEDGE BASE" : "Knowledge Base"}
                  </h4>
                  <p className={`text-sm ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
                    {isCyberpunk ? "ADDED NEW RESOURCES" : "Added new resources"}
                  </p>
                </div>
                <span className={`text-sm ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
                  {isCyberpunk ? "3 DAYS AGO" : "3 days ago"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className={`font-medium ${isCyberpunk ? "text-green-400" : ""}`}>
                    {isCyberpunk ? "API USAGE" : "API Usage"}
                  </h4>
                  <p className={`text-sm ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
                    {isCyberpunk ? "USED 1,240 TOKENS" : "Used 1,240 tokens"}
                  </p>
                </div>
                <span className={`text-sm ${isCyberpunk ? "text-green-700" : "text-muted-foreground"}`}>
                  {isCyberpunk ? "4 DAYS AGO" : "4 days ago"}
                </span>
              </div>
            </div>
          </AICardContent>
        </AICard>
      </div>
      
      {isCyberpunk && (
        <div className="mt-8 text-center text-green-700 text-sm">
          <p>SYSTEM STATUS: <span className="text-green-400">OPERATIONAL</span> | TENTACLES DEPLOYED: <span className="text-purple-400">8/8</span></p>
          <p className="mt-1">CthulhuPus Neural Network - ACTIVE</p>
        </div>
      )}
    </div>
  );
}