'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import { Search, Brain, BookOpen, Link, MessageSquare, Settings, ExternalLink, Loader2, Copy, Check } from 'lucide-react';

type SearchResult = {
  id: string;
  title: string;
  content: string;
  source: string;
  type: 'knowledge-item' | 'research-source' | 'crawled-content';
  similarity: number;
};

export default function AISearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchMode, setSearchMode] = useState<'semantic' | 'keyword'>('semantic');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    router.push('/auth/signin');
    return null;
  }

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    
    // Simulate AI search process
    setTimeout(() => {
      const mockResults: SearchResult[] = [
        {
          id: '1',
          title: 'AI Research Methodologies',
          content: 'Summary of key AI research methodologies including deep learning approaches, reinforcement learning, and transformer architectures. This includes best practices for data preprocessing, model selection, and validation techniques.',
          source: 'Knowledge Item',
          type: 'knowledge-item',
          similarity: 95,
        },
        {
          id: '2',
          title: 'Transformer Architecture Explained',
          content: 'Detailed analysis of transformer architecture, attention mechanisms, and their applications in natural language processing. Covers encoder-decoder structure and self-attention mechanisms.',
          source: 'Research Session #RS12345',
          type: 'research-source',
          similarity: 89,
        },
        {
          id: '3',
          title: 'Web Crawling Best Practices',
          content: 'Best practices for efficient web crawling including respecting robots.txt, handling rate limits, and managing crawl depth. Also covers techniques for handling dynamic content and JavaScript-rendered pages.',
          source: 'Crawled Content',
          type: 'crawled-content',
          similarity: 82,
        },
        {
          id: '4',
          title: 'Vector Database Optimization',
          content: 'Strategies for optimizing vector databases for similarity search, including indexing techniques, dimensionality reduction, and query optimization. Discusses IVFFlat and HNSW indexing methods.',
          source: 'Knowledge Item',
          type: 'knowledge-item',
          similarity: 78,
        },
        {
          id: '5',
          title: 'Ethical AI Considerations',
          content: 'Analysis of ethical considerations in AI development including bias mitigation, fairness, and transparency. Discusses frameworks for responsible AI and regulatory compliance.',
          source: 'Research Session #RS67890',
          type: 'research-source',
          similarity: 74,
        },
      ];

      setResults(mockResults);
      setIsLoading(false);
    }, 2000);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'knowledge-item':
        return <BookOpen className="h-4 w-4" />;
      case 'research-source':
        return <Brain className="h-4 w-4" />;
      case 'crawled-content':
        return <Link className="h-4 w-4" />;
      default:
        return <MessageSquare className="h-4 w-4" />;
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Brain className="h-8 w-8 text-primary" />
          AI-Powered Search
        </h1>
        <p className="text-muted-foreground mt-2">
          Search across your entire knowledge base using semantic similarity
        </p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Search Your Knowledge Base</CardTitle>
          <CardDescription>
            Enter a query to find relevant information across your research, crawled content, and knowledge items
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSearch}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="query" className="text-sm font-medium">
                  Search Query
                </label>
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant={searchMode === 'semantic' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setSearchMode('semantic')}
                  >
                    <Brain className="h-4 w-4 mr-2" />
                    Semantic
                  </Button>
                  <Button 
                    type="button" 
                    variant={searchMode === 'keyword' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setSearchMode('keyword')}
                  >
                    <Search className="h-4 w-4 mr-2" />
                    Keyword
                  </Button>
                </div>
              </div>
              <Textarea
                id="query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask anything about your knowledge base (e.g. 'What are the best practices for AI research?')"
                rows={4}
                required
              />
            </div>
            
            <div className="flex items-center gap-4">
              <Button type="submit" disabled={isLoading || !query.trim()}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Brain className="mr-2 h-4 w-4" />
                    AI Search
                  </>
                )}
              </Button>
              
              <Button variant="outline" type="button">
                <Settings className="mr-2 h-4 w-4" />
                Search Settings
              </Button>
            </div>
          </CardContent>
        </form>
      </Card>

      {results.length > 0 && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Search Results</h2>
            <div className="text-sm text-muted-foreground">
              Found {results.length} results
            </div>
          </div>

          <div className="space-y-4">
            {results.map((result) => (
              <Card key={result.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {result.title}
                        <Badge variant="secondary" className="flex items-center gap-1">
                          {getTypeIcon(result.type)}
                          {result.type.replace('-', ' ')}
                        </Badge>
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-muted-foreground">{result.source}</span>
                        <Badge variant="outline">{result.similarity}% match</Badge>
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => copyToClipboard(result.content, result.id)}
                    >
                      {copiedId === result.id ? (
                        <>
                          <Check className="h-4 w-4 mr-2" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 mr-2" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 line-clamp-4">{result.content}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Source
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Ask AI
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="text-lg">Searching your knowledge base...</p>
          <p className="text-muted-foreground">Analyzing content with AI for the best matches</p>
        </div>
      )}
    </div>
  );
}