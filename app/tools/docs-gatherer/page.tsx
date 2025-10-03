'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import { BookOpen, Settings, Download, Upload, ExternalLink, Loader2, Link as LinkIcon, Code, FileText, Search, CheckCircle, AlertCircle } from 'lucide-react';

type DocSource = {
  id: string;
  name: string;
  url: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  lastUpdated: string;
  contentCount: number;
};

type GatheredDoc = {
  id: string;
  title: string;
  source: string;
  content: string;
  format: 'markdown' | 'api-spec' | 'documentation';
  gatheredAt: string;
  wordCount: number;
  tags: string[];
};

export default function DocsGathererPage() {
  const [sources, setSources] = useState<DocSource[]>([
    {
      id: '1',
      name: 'React Documentation',
      url: 'https://react.dev',
      status: 'completed',
      progress: 100,
      lastUpdated: '2025-01-15T08:30:00Z',
      contentCount: 42,
    },
    {
      id: '2',
      name: 'Next.js API Reference',
      url: 'https://nextjs.org/docs',
      status: 'completed',
      progress: 100,
      lastUpdated: '2025-01-14T14:20:00Z',
      contentCount: 68,
    },
    {
      id: '3',
      name: 'Tailwind CSS Docs',
      url: 'https://tailwindcss.com',
      status: 'pending',
      progress: 0,
      lastUpdated: '2025-01-10T09:15:00Z',
      contentCount: 0,
    }
  ]);
  const [gatheredDocs, setGatheredDocs] = useState<GatheredDoc[]>([
    {
      id: 'doc1',
      title: 'React Components Overview',
      source: 'React Documentation',
      content: '# React Components\n\nComponents are the building blocks of any React application...',
      format: 'documentation',
      gatheredAt: '2025-01-15T08:30:00Z',
      wordCount: 1240,
      tags: ['react', 'components', 'frontend'],
    },
    {
      id: 'doc2',
      title: 'Next.js Data Fetching',
      source: 'Next.js API Reference',
      content: '# Data Fetching in Next.js\n\nNext.js provides several methods for fetching data...',
      format: 'documentation',
      gatheredAt: '2025-01-14T14:20:00Z',
      wordCount: 2100,
      tags: ['nextjs', 'data-fetching', 'ssr'],
    }
  ]);
  const [newSource, setNewSource] = useState({ name: '', url: '' });
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState('sources');
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    router.push('/auth/signin');
    return null;
  }

  const handleAddSource = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newSource.name || !newSource.url) return;
    
    const newDocSource: DocSource = {
      id: `source-${Date.now()}`,
      name: newSource.name,
      url: newSource.url,
      status: 'pending',
      progress: 0,
      lastUpdated: new Date().toISOString(),
      contentCount: 0,
    };
    
    setSources([...sources, newDocSource]);
    setNewSource({ name: '', url: '' });
    setIsAdding(false);
    
    // Simulate gathering process
    setTimeout(() => {
      setSources(prev => prev.map(source => 
        source.id === newDocSource.id 
          ? { ...source, status: 'processing', progress: 30 } 
          : source
      ));
    }, 1000);
    
    setTimeout(() => {
      setSources(prev => prev.map(source => 
        source.id === newDocSource.id 
          ? { ...source, status: 'processing', progress: 70 } 
          : source
      ));
    }, 3000);
    
    setTimeout(() => {
      setSources(prev => prev.map(source => 
        source.id === newDocSource.id 
          ? { 
              ...source, 
              status: 'completed', 
              progress: 100,
              contentCount: Math.floor(Math.random() * 50) + 10
            } 
          : source
      ));
      
      // Add some gathered docs
      const newGatheredDocs: GatheredDoc[] = Array.from({ length: 5 }, (_, i) => ({
        id: `new-doc-${Date.now()}-${i}`,
        title: `Sample Doc ${i+1} from ${newSource.name}`,
        source: newSource.name,
        content: `Content from ${newSource.url} - Document ${i+1}...`,
        format: 'documentation',
        gatheredAt: new Date().toISOString(),
        wordCount: Math.floor(Math.random() * 1500) + 500,
        tags: ['auto-generated', newSource.name.toLowerCase().replace(/\s+/g, '-'), 'documentation'],
      }));
      
      setGatheredDocs(prev => [...newGatheredDocs, ...prev]);
    }, 5000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'failed':
        return 'Failed';
      case 'processing':
        return 'Processing';
      default:
        return 'Pending';
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'completed':
        return 'default';
      case 'failed':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="container py-8 max-w-6xl">
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-primary" />
              Documentation Gatherer
            </h1>
            <p className="text-muted-foreground mt-2">
              Automatically gather and organize software documentation using MCP
            </p>
          </div>
          <Button onClick={() => setIsAdding(true)}>
            <Upload className="h-4 w-4 mr-2" />
            Add Source
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 flex items-center">
            <div className="bg-primary/10 p-3 rounded-lg mr-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">{sources.length}</div>
              <div className="text-sm text-muted-foreground">Documentation Sources</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center">
            <div className="bg-primary/10 p-3 rounded-lg mr-4">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">{gatheredDocs.length}</div>
              <div className="text-sm text-muted-foreground">Gathered Documents</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center">
            <div className="bg-primary/10 p-3 rounded-lg mr-4">
              <Code className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {gatheredDocs.reduce((acc, doc) => acc + doc.wordCount, 0).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Total Words</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add source form */}
      {isAdding && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Add New Documentation Source</CardTitle>
            <CardDescription>
              Connect to a documentation site or API to gather content automatically
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleAddSource}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Source Name</label>
                <Input
                  id="name"
                  value={newSource.name}
                  onChange={(e) => setNewSource({...newSource, name: e.target.value})}
                  placeholder="e.g. React Documentation"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="url" className="text-sm font-medium">Documentation URL</label>
                <Input
                  id="url"
                  value={newSource.url}
                  onChange={(e) => setNewSource({...newSource, url: e.target.value})}
                  placeholder="e.g. https://react.dev"
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <Upload className="h-4 w-4 mr-2" />
                Add Source
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="sources">Documentation Sources</TabsTrigger>
          <TabsTrigger value="gathered">Gathered Content</TabsTrigger>
        </TabsList>

        <TabsContent value="sources" className="mt-6">
          <div className="space-y-4">
            {sources.map((source) => (
              <Card key={source.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {source.name}
                        <Badge variant={getStatusVariant(source.status)}>
                          {getStatusIcon(source.status)}
                          {getStatusLabel(source.status)}
                        </Badge>
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <LinkIcon className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground truncate max-w-xs">{source.url}</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Content gathered</span>
                      <span>{source.contentCount} items</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Last updated</span>
                      <span>{new Date(source.lastUpdated).toLocaleDateString()}</span>
                    </div>
                    {source.status !== 'completed' && (
                      <Progress value={source.progress} className="h-2" />
                    )}
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">Re-gather Content</Button>
                  <div className="flex gap-2">
                    <Button variant="outline">Settings</Button>
                    <Button variant="outline">Export</Button>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="gathered" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gatheredDocs.length > 0 ? (
              gatheredDocs.map((doc) => (
                <Card key={doc.id} className="h-full flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-lg">{doc.title}</CardTitle>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{doc.source}</Badge>
                      <Badge variant="secondary">{doc.format}</Badge>
                    </div>
                    <CardDescription>
                      {new Date(doc.gatheredAt).toLocaleDateString()} • {doc.wordCount} words
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="line-clamp-4 text-muted-foreground mb-4">
                      {doc.content.substring(0, 200)}...
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {doc.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                      <Button variant="outline" size="sm">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Add to KB
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No gathered documentation yet</h3>
                <p className="text-muted-foreground mb-4">
                  Add a documentation source to start gathering content
                </p>
                <Button onClick={() => setIsAdding(true)}>
                  <Upload className="h-4 w-4 mr-2" />
                  Add Source
                </Button>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* MCP Configuration Section */}
      <div className="mt-12">
        <Card>
          <CardHeader>
            <CardTitle>MCP Server Configuration</CardTitle>
            <CardDescription>
              Connect to your Model Context Protocol server for documentation gathering
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">MCP Connection Status</h4>
                  <p className="text-sm text-muted-foreground">Connected to documentation server</p>
                </div>
                <Badge variant="default" className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4" />
                  Active
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Server URL</label>
                  <Input defaultValue="https://mcp-server.example.com" disabled />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">API Token</label>
                  <Input type="password" placeholder="Enter your MCP token" />
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Configuration
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}