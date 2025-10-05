'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/navigation';
import { 
  BarChart3,
  DollarSign, 
  Activity, 
  TrendingUp, 
  Calendar,
  Database,
  Cpu,
  MessageCircle,
  BookOpen,
  Search,
  User,
  Filter,
  Settings
} from 'lucide-react';
import { MonetizationService } from '@/lib/monetization/service';

type UsageData = {
  provider: string;
  service: string;
  base_cost: number;
  platform_fee: number;
  total_cost: number;
  tokens_used: number;
  usage_date: string;
  metadata: Record<string, any>;
};

type UsageSummary = {
  totalBaseCost: number;
  totalPlatformFee: number;
  totalCost: number;
  totalTokens: number;
  count: number;
};

type ProviderBreakdown = {
  [provider: string]: {
    totalBaseCost: number;
    totalPlatformFee: number;
    totalCost: number;
    totalTokens: number;
    count: number;
  };
};

export default function AnalyticsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month'>('month');
  const [selectedProvider, setSelectedProvider] = useState<string>('all');
  const [usageData, setUsageData] = useState<UsageData[]>([]);
  const [summary, setSummary] = useState<UsageSummary | null>(null);
  const [providerBreakdown, setProviderBreakdown] = useState<ProviderBreakdown>({});
  const [loadingData, setLoadingData] = useState(true);

  if (loading) {
    return <div className="container py-8">Loading...</div>;
  }

  if (!user) {
    router.push('/auth/signin');
    return null;
  }

  // Load usage data
  useEffect(() => {
    const loadUsageData = async () => {
      try {
        const data = await MonetizationService.getUserUsage(user.id, timeRange, 
          selectedProvider === 'all' ? undefined : selectedProvider);
        
        setUsageData(data.usage);
        setSummary(data.summary);
        setProviderBreakdown(data.providerBreakdown);
      } catch (error) {
        console.error('Error loading usage data:', error);
      } finally {
        setLoadingData(false);
      }
    };

    if (user) {
      loadUsageData();
    }
  }, [user, timeRange, selectedProvider]);

  // Get unique providers for filter
  const uniqueProviders = Array.from(new Set(usageData.map(item => item.provider)));

  // Group usage by date for chart
  const usageByDate: Record<string, UsageData[]> = {};
  usageData.forEach(item => {
    const date = new Date(item.usage_date).toDateString();
    if (!usageByDate[date]) usageByDate[date] = [];
    usageByDate[date].push(item);
  });

  // Calculate daily totals for chart
  const dailyTotals = Object.entries(usageByDate)
    .map(([date, items]) => ({
      date,
      totalCost: items.reduce((sum, item) => sum + item.total_cost, 0),
      tokensUsed: items.reduce((sum, item) => sum + item.tokens_used, 0),
    }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Get top services
  const serviceCounts: Record<string, number> = {};
  usageData.forEach(item => {
    if (!serviceCounts[item.service]) serviceCounts[item.service] = 0;
    serviceCounts[item.service]++;
  });
  
  const topServices = Object.entries(serviceCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="container py-8">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <BarChart3 className="h-8 w-8 text-primary" />
              Usage Analytics
            </h1>
            <p className="text-muted-foreground mt-2">
              Track your API usage, costs, and platform statistics
            </p>
          </div>
          <Button variant="outline" onClick={() => router.push('/api-keys')}>
            <Settings className="h-4 w-4 mr-2" />
            Manage Keys
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="py-4 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Time Range:</span>
            <Select value={timeRange} onValueChange={(value: any) => setTimeRange(value)}>
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="day">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Provider:</span>
            <Select value={selectedProvider} onValueChange={setSelectedProvider}>
              <SelectTrigger className="w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Providers</SelectItem>
                {uniqueProviders.map(provider => (
                  <SelectItem key={provider} value={provider}>
                    {provider.charAt(0).toUpperCase() + provider.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cost</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loadingData ? '...' : `$${summary?.totalCost.toFixed(2) || '0.00'}`}
            </div>
            <p className="text-xs text-muted-foreground">
              {loadingData ? 'Loading...' : `${summary?.count || 0} requests`}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Platform Fee</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loadingData ? '...' : `$${summary?.totalPlatformFee.toFixed(2) || '0.00'}`}
            </div>
            <p className="text-xs text-muted-foreground">
              {loadingData ? 'Loading...' : `${((summary?.totalPlatformFee || 0) / (summary?.totalCost || 1) * 100).toFixed(1)}% of total`}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tokens Used</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loadingData ? '...' : (summary?.totalTokens || 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              {loadingData ? 'Loading...' : 'this period'}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Requests</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loadingData ? '...' : summary?.count || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              {loadingData ? 'Loading...' : 'this period'}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Provider Breakdown */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Provider Breakdown</CardTitle>
            <CardDescription>
              Usage by API provider
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(providerBreakdown).map(([provider, data]) => (
                <div key={provider} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      {provider.toLowerCase().includes('openai') && <Cpu className="h-4 w-4 text-primary" />}
                      {provider.toLowerCase().includes('anthropic') && <MessageCircle className="h-4 w-4 text-primary" />}
                      {provider.toLowerCase().includes('google') && <Database className="h-4 w-4 text-primary" />}
                      {!provider.toLowerCase().includes('openai') && 
                       !provider.toLowerCase().includes('anthropic') && 
                       !provider.toLowerCase().includes('google') && 
                       <User className="h-4 w-4 text-primary" />}
                    </div>
                    <div>
                      <div className="font-medium capitalize">{provider}</div>
                      <div className="text-xs text-muted-foreground">
                        {data.count} requests
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${data.totalCost.toFixed(2)}</div>
                    <div className="text-xs text-muted-foreground">
                      {((data.totalCost / (summary?.totalCost || 1)) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              ))}
              {Object.keys(providerBreakdown).length === 0 && !loadingData && (
                <p className="text-center text-muted-foreground py-4">No usage data for this period</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Top Services and Usage Chart */}
        <div className="lg:col-span-2 space-y-8">
          {/* Top Services */}
          <Card>
            <CardHeader>
              <CardTitle>Top Services</CardTitle>
              <CardDescription>
                Most used Cloud Puzzles services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topServices.map(([service, count], index) => {
                  let icon;
                  switch(service) {
                    case 'blog-generation':
                      icon = <BookOpen className="h-4 w-4 text-primary" />;
                      break;
                    case 'research':
                      icon = <Search className="h-4 w-4 text-primary" />;
                      break;
                    case 'knowledge-search':
                      icon = <Database className="h-4 w-4 text-primary" />;
                      break;
                    default:
                      icon = <Activity className="h-4 w-4 text-primary" />;
                  }

                  return (
                    <div key={service} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-2 rounded-lg">
                          {icon}
                        </div>
                        <div>
                          <div className="font-medium capitalize">{service.replace('-', ' ')}</div>
                          <div className="text-xs text-muted-foreground">
                            Used in {count} requests
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline">{count}</Badge>
                    </div>
                  );
                })}
                {topServices.length === 0 && !loadingData && (
                  <p className="text-center text-muted-foreground py-4">No service data for this period</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Daily Usage Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Daily Usage</CardTitle>
              <CardDescription>
                Cost and token usage over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              {dailyTotals.length > 0 ? (
                <div className="space-y-4">
                  {dailyTotals.map((day, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-24 text-sm text-muted-foreground">
                        {new Date(day.date).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                      </div>
                      <div className="flex-1 ml-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span>${day.totalCost.toFixed(2)}</span>
                          <span>{day.tokensUsed.toLocaleString()} tokens</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2.5">
                          <div 
                            className="bg-primary h-2.5 rounded-full" 
                            style={{ width: `${Math.min(100, (day.totalCost / Math.max(...dailyTotals.map(d => d.totalCost))) * 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : !loadingData ? (
                <p className="text-center text-muted-foreground py-4">No usage data for this period</p>
              ) : (
                <p className="text-center text-muted-foreground py-4">Loading data...</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Detailed Usage Table */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Detailed Usage</CardTitle>
          <CardDescription>
            All API requests made during this period
          </CardDescription>
        </CardHeader>
        <CardContent>
          {usageData.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Provider</th>
                    <th className="text-left py-2">Service</th>
                    <th className="text-left py-2">Tokens Used</th>
                    <th className="text-left py-2">Base Cost</th>
                    <th className="text-left py-2">Platform Fee</th>
                    <th className="text-left py-2">Total Cost</th>
                    <th className="text-left py-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {usageData.map((item, index) => (
                    <tr key={index} className="border-b last:border-b-0 hover:bg-muted/50">
                      <td className="py-2 capitalize">{item.provider}</td>
                      <td className="py-2 capitalize">{item.service.replace('-', ' ')}</td>
                      <td className="py-2">{item.tokens_used.toLocaleString()}</td>
                      <td className="py-2">${item.base_cost.toFixed(2)}</td>
                      <td className="py-2">${item.platform_fee.toFixed(2)}</td>
                      <td className="py-2 font-medium">${item.total_cost.toFixed(2)}</td>
                      <td className="py-2">{new Date(item.usage_date).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : !loadingData ? (
            <p className="text-center text-muted-foreground py-8">No usage data for this period</p>
          ) : (
            <p className="text-center text-muted-foreground py-8">Loading data...</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}