'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import { Crawl, Download, Settings, ExternalLink, Loader2, FileText, Eye, Link as LinkIcon, Clock } from 'lucide-react';

type CrawlResult = {
  id: string;
  url: string;
  status: 'completed' | 'failed' | 'pending';
  crawledAt: string;
  wordCount: number;
  linksFound: number;
  content: string;
  metadata: {
    title: string;
    description: string;
    author?: string;
    date?: string;
  };
};

export default function CrawlerPage() {
  const [urls, setUrls] = useState<string>('');
  const [results, setResults] = useState<CrawlResult[]>([]);
  const [isCrawling, setIsCrawling] = useState(false);
  const [crawlProgress, setCrawlProgress] = useState(0);
  const [crawledData, setCrawledData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('crawl');
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    router.push('/auth/signin');
    return null;
  }

  const handleCrawl = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!urls.trim()) return;
    
    setIsCrawling(true);
    setCrawlProgress(0);
    
    // Split URLs by newline or comma
    const urlList = urls.split(/[\n,]/).map(url => url.trim()).filter(url => url);
    
    // Simulate crawling process
    const interval = setInterval(() => {
      setCrawlProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 10;
      });
    }, 500);
    
    // After simulation, create mock results
    setTimeout(() => {
      clearInterval(interval);
      
      const mockResults: CrawlResult[] = urlList.map((url, index) => ({
        id: `result-${Date.now()}-${index}`,
        url,
        status: 'completed',
        crawledAt: new Date().toISOString(),
        wordCount: Math.floor(Math.random() * 2000) + 500, // Random word count between 500-2500
        linksFound: Math.floor(Math.random() * 50) + 5, // Random links count between 5-55
        content: `# Content from ${url}

This is the crawled content from the URL provided. The actual implementation would use Crawl4AI to extract clean, LLM-ready Markdown from the web page.

## Key Points Extracted

1. Main topic or theme of the page
2. Important findings or data points
3. Notable quotes or statements
4. Additional insights or observations

The content would be structured and cleaned to be ready for AI processing.`,
        metadata: {
          title: `Crawled Content from ${new URL(url).hostname}`,
          description: `Crawled content from ${url} on ${new Date().toLocaleDateString()}`,
          author: 'Crawled by Crawl4AI',
          date: new Date().toISOString().split('T')[0],
        }
      }));
      
      setResults(mockResults);
      setCrawledData(mockResults);
      setCrawlProgress(100);
      setIsCrawling(false);
      setActiveTab('results');
    }, 5000); // Simulate 5 seconds of crawling
  };

  const handleExport = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleViewSource = (url: string) => {
    window.open(url, '_blank');
  };

  const urlsList = urls.split(/[\n,]/).map(url => url.trim()).filter(url => url);

  return (
    <div className="container py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Crawl className="h-8 w-8 text-primary" />
          Web Crawler Tool
        </h1>
        <p className="text-muted-foreground mt-2">
          Crawl and extract clean content from websites using Crawl4AI
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="crawl">Crawl</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="crawl" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Start New Crawl</CardTitle>
              <CardDescription>
                Enter URLs to crawl and extract content using Crawl4AI
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleCrawl}>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="urls" className="text-sm font-medium">
                    URLs to Crawl (one per line or comma-separated)
                  </label>
                  <Textarea
                    id="urls"
                    value={urls}
                    onChange={(e) => setUrls(e.target.value)}
                    placeholder="https://example.com/page1&#10;https://example.com/page2&#10;https://another-site.com"
                    rows={6}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Crawl Settings</label>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Text Only</Badge>
                      <Badge variant="outline">Skip Images</Badge>
                      <Badge variant="outline">Remove Ads</Badge>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">URL Count</label>
                    <div className="text-2xl font-bold">{urlsList.length}</div>
                  </div>
                </div>

                {isCrawling && (
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Crawling URLs...</span>
                      <span>{crawlProgress}%</span>
                    </div>
                    <Progress value={crawlProgress} className="h-2" />
                    <div className="text-sm text-muted-foreground">
                      Processing {urlsList.length} URL{urlsList.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isCrawling || urlsList.length === 0}>
                  {isCrawling ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Crawling...
                    </>
                  ) : (
                    <>
                      <Crawl className="mr-2 h-4 w-4" />
                      Start Crawl
                    </>
                  )}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="results" className="mt-6">
          {results && results.length > 0 ? (
            <div className="space-y-6">
              {results.map((result) => (
                <Card key={result.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {result.metadata.title}
                          <Badge variant={result.status === 'completed' ? 'default' : 'destructive'}>
                            {result.status}
                          </Badge>
                        </CardTitle>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {new Date(result.crawledAt).toLocaleString()}
                          </div>
                          <div className="flex items-center">
                            <FileText className="h-4 w-4 mr-1" />
                            {result.wordCount} words
                          </div>
                          <div className="flex items-center">
                            <LinkIcon className="h-4 w-4 mr-1" />
                            {result.linksFound} links
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewSource(result.url)}
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Source
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleExport(result.content, `crawled-${result.id}.md`)}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="prose max-w-none mb-4">
                      <h2 className="text-xl font-semibold">Crawled Content</h2>
                      <div className="border rounded p-4 bg-muted mt-2">
                        {result.content.split('\n\n').map((paragraph, idx) => (
                          <p key={idx} className="mb-3">{paragraph}</p>
                        ))}
                      </div>
                    </div>
                    
                    <div className="border-t pt-4">
                      <h3 className="font-medium mb-2">Metadata</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-muted-foreground">URL</div>
                          <div className="font-medium">{result.url}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Title</div>
                          <div className="font-medium">{result.metadata.title}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Description</div>
                          <div className="font-medium">{result.metadata.description}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Author</div>
                          <div className="font-medium">{result.metadata.author || 'Unknown'}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Process Content
                    </Button>
                    <Button onClick={() => router.push('/knowledge-base')}>
                      Add to Knowledge Base
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>No Crawl Results</CardTitle>
                <CardDescription>
                  Start a new crawl to see results here
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => setActiveTab('crawl')}>
                  <Crawl className="mr-2 h-4 w-4" />
                  Start New Crawl
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Crawl History</CardTitle>
              <CardDescription>
                Previous crawling sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              {results.length > 0 ? (
                <div className="space-y-4">
                  {results.map((result) => (
                    <div 
                      key={result.id} 
                      className="p-4 border rounded-lg hover:bg-muted cursor-pointer"
                      onClick={() => {
                        setResults([result]);
                        setActiveTab('results');
                      }}
                    >
                      <div className="flex justify-between">
                        <div>
                          <h4 className="font-medium truncate max-w-xs">{result.metadata.title}</h4>
                          <p className="text-sm text-muted-foreground truncate max-w-xs">{result.url}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm">{new Date(result.crawledAt).toLocaleDateString()}</div>
                          <div className="text-sm text-muted-foreground">{result.wordCount} words</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No crawl history yet. Start your first crawl!
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}