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
import { Search, BookOpen, FileText, ExternalLink, Loader2, Settings, History, Quote } from 'lucide-react';

type ResearchSource = {
  id: string;
  title: string;
  url: string;
  snippet: string;
  relevance: number;
};

type ResearchResult = {
  id: string;
  query: string;
  date: string;
  sources: ResearchSource[];
  content: string;
};

// Updated type for citation tracking
type Citation = {
  id: string;
  sourceId: string;
  text: string;
  position: number;
};

// Updated component to handle citations in the research content
const ResearchContentWithCitations = ({ content, sources }: { content: string, sources: ResearchSource[] }) => {
  // This function would identify and mark citations in the content
  // For now, we'll simulate this with placeholders
  const contentWithCitations = content.split('\n\n').map((paragraph, index) => {
    if (paragraph.startsWith('# ')) {
      return (
        <h1 key={index} className="text-2xl font-bold mt-8 mb-4">
          {paragraph.substring(2)}
        </h1>
      );
    } else if (paragraph.startsWith('## ')) {
      return (
        <h2 key={index} className="text-xl font-semibold mt-6 mb-3">
          {paragraph.substring(3)}
        </h2>
      );
    } else if (paragraph.startsWith('### ')) {
      return (
        <h3 key={index} className="text-lg font-medium mt-5 mb-2">
          {paragraph.substring(4)}
        </h3>
      );
    } else if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
      return <p key={index} className="ml-4 list-disc">{paragraph}</p>;
    } else {
      // Process paragraph to find and mark citations (simulated)
      // In a real implementation, this would parse the content to find citation patterns
      // and replace them with interactive elements
      return <p key={index} className="mb-4">{paragraph}</p>;
    }
  });

  return (
    <div className="prose max-w-none">
      {contentWithCitations}
    </div>
  );
};

// Component to render citations as interactive elements
const CitationReference = ({ sourceId, sources }: { sourceId: string, sources: ResearchSource[] }) => {
  const source = sources.find(s => s.id === sourceId);
  
  if (!source) {
    return <span className="text-primary underline cursor-pointer">[Citation]</span>;
  }

  return (
    <span 
      className="text-primary underline cursor-pointer hover:bg-primary/10 rounded px-1"
      onClick={() => window.open(source.url, '_blank')}
      title={source.title}
    >
      [{source.id}]
    </span>
  );
};

export default function ResearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ResearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('search');
  const [searchHistory, setSearchHistory] = useState<ResearchResult[]>([]);
  const [citations, setCitations] = useState<Citation[]>([]);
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
    
    // Simulate research process
    setTimeout(() => {
      const mockResult: ResearchResult = {
        id: Date.now().toString(),
        query,
        date: new Date().toISOString(),
        sources: [
          {
            id: '1',
            title: 'AI Research Methods in 2025',
            url: 'https://example.com/ai-research-2025',
            snippet: 'This comprehensive article explores the latest methods in AI research, focusing on deep learning approaches that have emerged this year.',
            relevance: 95,
          },
          {
            id: '2',
            title: 'The Impact of Large Language Models on Academic Research',
            url: 'https://example.com/llm-impact',
            snippet: 'A detailed analysis of how large language models are changing the landscape of academic research and the implications for researchers.',
            relevance: 89,
          },
          {
            id: '3',
            title: 'Ethical Considerations in AI-Assisted Research',
            url: 'https://example.com/ai-ethics',
            snippet: 'An exploration of the ethical challenges that arise when using AI tools in research, including concerns about bias and verification.',
            relevance: 82,
          },
        ],
        content: `# Deep Research Results for: "${query}"

## Summary

Recent research on ${query} reveals several key trends and findings[1]. The most significant developments include advancements in methodology, new theoretical frameworks, and practical applications that are reshaping the field[2].

## Key Findings

1. **Methodological Advancements[1]**: Researchers are increasingly leveraging AI tools to augment their research process, leading to more comprehensive analyses.
2. **Interdisciplinary Integration**: The convergence of ${query} with related fields is creating new opportunities for innovation[3].
3. **Ethical Considerations**: As the field evolves, ethical considerations around accuracy, bias, and verification are becoming increasingly important[2].

## Implications

These findings suggest that ${query} is at a pivotal point, with new methodologies creating both opportunities and challenges. Researchers who adapt to these changes are likely to see significant benefits in their work[1].

## Future Directions

Based on the current trajectory, we expect to see continued growth in AI-assisted research tools, more sophisticated validation methods, and an increased focus on ethical research practices in the coming years[2,3].`
      };

      // Extract citations from the content (simplified for this example)
      const citationMatches = mockResult.content.match(/\[(\d+(?:,\s*\d+)*)\]/g) || [];
      const extractedCitations: Citation[] = [];
      
      citationMatches.forEach((match, index) => {
        const numbers = match.slice(1, -1).split(',').map(num => num.trim());
        numbers.forEach(num => {
          extractedCitations.push({
            id: `${mockResult.id}-${index}-${num}`,
            sourceId: num,
            text: `[${num}]`,
            position: mockResult.content.indexOf(match)
          });
        });
      });

      setCitations(extractedCitations);
      setResults(mockResult);
      setSearchHistory(prev => [mockResult, ...prev.slice(0, 9)]); // Keep last 10 searches
      setIsLoading(false);
      setActiveTab('results');
    }, 2000);
  };

  const handleSourceClick = (url: string) => {
    window.open(url, '_blank');
  };

  // Function to render the content with interactive citations
  const renderContentWithInteractiveCitations = (content: string, sources: ResearchSource[]) => {
    // Split content into parts based on citations
    const parts = content.split(/(\[\d\s,]+\])/);
    
    return parts.map((part, index) => {
      if (part.startsWith('[') && part.endsWith(']')) {
        // Extract source IDs from citation (e.g., [1, 2, 3])
        const sourceIds = part.slice(1, -1).split(',').map(id => id.trim());
        
        return (
          <span key={index} className="relative group">
            {sourceIds.map((sourceId, idx) => (
              <span key={idx}>
                <CitationReference sourceId={sourceId} sources={sources} />
                {idx < sourceIds.length - 1 && ', '}
              </span>
            ))}
            <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-popover text-popover-foreground text-xs p-2 rounded shadow-lg z-10 max-w-xs">
              {sourceIds.map(sourceId => {
                const source = sources.find(s => s.id === sourceId);
                return source ? (
                  <div key={sourceId} className="mb-1 last:mb-0">
                    <div className="font-medium">{source.title}</div>
                    <div className="text-muted-foreground truncate max-w-xs">{source.url}</div>
                  </div>
                ) : null;
              })}
            </div>
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="container py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Search className="h-8 w-8 text-primary" />
          Deep Research Tool
        </h1>
        <p className="text-muted-foreground mt-2">
          AI-powered research with source citations and verification
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="search">Search</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Start New Research</CardTitle>
              <CardDescription>
                Enter your research question to begin AI-assisted deep research
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="query" className="text-sm font-medium">
                      Research Question
                    </label>
                    <Button type="button" variant="outline" size="sm" onClick={() => setActiveTab('history')}>
                      <History className="h-4 w-4 mr-2" />
                      History
                    </Button>
                  </div>
                  <Textarea
                    id="query"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter your research question (e.g. 'What are the latest advancements in AI research methodology?')"
                    rows={4}
                    required
                  />
                </div>
                
                <div className="flex items-center gap-4">
                  <Button type="submit" disabled={isLoading || !query.trim()}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Researching...
                      </>
                    ) : (
                      <>
                        <Search className="mr-2 h-4 w-4" />
                        Start Deep Research
                      </>
                    )}
                  </Button>
                  
                  <Button variant="outline" type="button">
                    <Settings className="mr-2 h-4 w-4" />
                    Research Settings
                  </Button>
                </div>

                {isLoading && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Searching sources...</span>
                      <span>60%</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results" className="mt-6">
          {results ? (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>Research Results: {results.query}</CardTitle>
                      <CardDescription>Generated on {new Date(results.date).toLocaleDateString()}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Export to Markdown
                      </Button>
                      <Button variant="outline" size="sm">
                        Save to Knowledge Base
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="prose max-w-none mb-8">
                    {renderContentWithInteractiveCitations(results.content, results.sources)}
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <BookOpen className="h-5 w-5 mr-2 text-primary" />
                      Sources & Citations
                    </h3>
                    <div className="space-y-4">
                      {results.sources.map((source) => (
                        <div 
                          key={source.id} 
                          className="p-4 border rounded-lg hover:bg-muted cursor-pointer transition-colors"
                          onClick={() => handleSourceClick(source.url)}
                        >
                          <div className="flex justify-between items-start">
                            <h4 className="font-medium">{source.title}</h4>
                            <Badge variant="secondary">{source.relevance}% match</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2">{source.snippet}</p>
                          <div className="flex items-center mt-3 text-sm text-primary">
                            <ExternalLink className="h-4 w-4 mr-1" />
                            <span>{source.url}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button onClick={() => console.log('Exporting as PDF...', results)}>
                    Export Full Report
                  </Button>
                </CardFooter>
              </Card>
            </div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>No Results Yet</CardTitle>
                <CardDescription>
                  Start a new research session to see results here
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => setActiveTab('search')}>
                  <Search className="mr-2 h-4 w-4" />
                  Start New Research
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Research History</CardTitle>
              <CardDescription>
                Previous research sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              {searchHistory.length > 0 ? (
                <div className="space-y-4">
                  {searchHistory.map((result) => (
                    <div 
                      key={result.id} 
                      className="p-4 border rounded-lg hover:bg-muted cursor-pointer"
                      onClick={() => {
                        setResults(result);
                        setActiveTab('results');
                      }}
                    >
                      <div className="flex justify-between">
                        <h4 className="font-medium">{result.query}</h4>
                        <span className="text-sm text-muted-foreground">
                          {new Date(result.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2 flex items-center">
                        <FileText className="h-4 w-4 mr-1" />
                        {result.sources.length} sources
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No research history yet. Start your first research session!
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}