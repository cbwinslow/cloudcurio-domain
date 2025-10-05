'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { AICard, AICardContent, AICardDescription, AICardHeader, AICardTitle } from '@/components/ui/ai-card';
import { AIBadge } from '@/components/ui/ai-badge';
import Link from 'next/link';
import { 
  Search, 
  Calendar, 
  User, 
  MessageCircle, 
  Eye, 
  Hash,
  Cpu,
  Terminal,
  Zap,
  Database
} from 'lucide-react';
import { useAppTheme } from '@/lib/theme-manager';

// Mock blog posts data
const mockBlogPosts = [
  {
    id: 1,
    title: 'Getting Started with AI Research in Cloud Puzzles',
    excerpt: 'Learn how to leverage Cloud Puzzles\'s AI tools for deeper, more comprehensive research.',
    date: '2025-01-15',
    author: 'Jane Smith',
    readTime: '5 min read',
    views: 1240,
    comments: 24,
    tags: ['AI', 'Research', 'Tools'],
    slug: 'getting-started-ai-research',
  },
  {
    id: 2,
    title: 'The Future of Knowledge Management',
    excerpt: 'How AI is transforming the way we organize and access information.',
    date: '2025-01-10',
    author: 'John Doe',
    readTime: '8 min read',
    views: 2100,
    comments: 42,
    tags: ['AI', 'Knowledge', 'Management'],
    slug: 'future-knowledge-management',
  },
  {
    id: 3,
    title: 'Building an AI-Powered Research Workflow',
    excerpt: 'Step-by-step guide to creating your own AI-assisted research process.',
    date: '2025-01-05',
    author: 'Alex Johnson',
    readTime: '10 min read',
    views: 3560,
    comments: 67,
    tags: ['AI', 'Workflow', 'Research'],
    slug: 'ai-research-workflow',
  },
  {
    id: 4,
    title: 'Advanced Vector Search Techniques',
    excerpt: 'Unlock the power of semantic search with Cloud Puzzles\'s vector database capabilities.',
    date: '2025-01-01',
    author: 'Sarah Williams',
    readTime: '12 min read',
    views: 4210,
    comments: 31,
    tags: ['Vector Search', 'Database', 'Semantics'],
    slug: 'advanced-vector-search',
  },
  {
    id: 5,
    title: 'Connecting External Databases to Cloud Puzzles',
    excerpt: 'Guide to integrating your own PostgreSQL, MySQL, and MongoDB databases.',
    date: '2024-12-28',
    author: 'Michael Chen',
    readTime: '7 min read',
    views: 1870,
    comments: 19,
    tags: ['Database', 'Integration', 'External'],
    slug: 'connecting-external-databases',
  },
  {
    id: 6,
    title: 'RAG-Powered Chatbots: Beyond the Basics',
    excerpt: 'How to create sophisticated chat interfaces with Retrieval-Augmented Generation.',
    date: '2024-12-20',
    author: 'Emma Rodriguez',
    readTime: '9 min read',
    views: 3120,
    comments: 56,
    tags: ['RAG', 'Chatbot', 'AI'],
    slug: 'rag-chatbots-beyond-basics',
  },
];

export default function BlogPage() {
  const { theme } = useAppTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  
  const isCyberpunk = theme === 'octopus';
  
  // Get all unique tags
  const allTags = Array.from(new Set(mockBlogPosts.flatMap(post => post.tags)));
  
  // Filter posts based on search and tag
  const filteredPosts = mockBlogPosts.filter(post => {
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);
    
    return matchesSearch && matchesTag;
  });

  return (
    <div className={`container py-8 ${isCyberpunk ? 'crt-effect' : ''}`}>
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-2">
          {isCyberpunk ? (
            <>
              <Cpu className="h-8 w-8 text-green-500" />
              <span className="glitch-text">BLOG // CLOUDCURIO.CC</span>
            </>
          ) : (
            'Cloud Puzzles Blog'
          )}
        </h1>
        <p className={`text-xl ${isCyberpunk ? 'text-green-400' : 'text-muted-foreground'} max-w-2xl mx-auto`}>
          {isCyberpunk 
            ? 'INSIGHTS, TUTORIALS, AND RESEARCH ON AI-POWERED TOOLS' 
            : 'Insights, tutorials, and research on AI-powered tools'}
        </p>
      </div>

      {/* Featured Tags */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        <Button 
          variant={selectedTag ? "outline" : "default"} 
          size="sm"
          onClick={() => setSelectedTag(null)}
          className={isCyberpunk ? "border border-green-500/30 text-green-400 hover:bg-green-500/20" : ""}
        >
          <Hash className="h-3 w-3 mr-1" />
          {isCyberpunk ? 'ALL TAGS' : 'All Tags'}
        </Button>
        {allTags.map((tag, index) => (
          <Button 
            key={index} 
            variant={selectedTag === tag ? "default" : "outline"} 
            size="sm"
            onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
            className={isCyberpunk ? "border border-green-500/30 text-green-400 hover:bg-green-500/20" : ""}
          >
            <Hash className="h-3 w-3 mr-1" />
            {tag}
          </Button>
        ))}
      </div>

      {/* Search */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="relative">
          <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${isCyberpunk ? 'text-green-700' : 'text-muted-foreground'}`} />
          <input
            type="text"
            placeholder={isCyberpunk ? "SEARCH DIGITAL OCEAN..." : "Search blog posts..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none ${
              isCyberpunk 
                ? 'bg-black border border-green-500/30 text-green-400 placeholder:text-green-700' 
                : ''
            }`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <AICard 
              key={post.id} 
              className={`overflow-hidden flex flex-col h-full ${
                isCyberpunk ? 'border border-green-500/30 bg-black/50' : ''
              }`}
              variant="blog"
            >
              <AICardHeader>
                <AICardTitle className={`text-xl ${isCyberpunk ? 'text-green-400' : ''}`}>
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </AICardTitle>
                <AICardDescription className={isCyberpunk ? 'text-green-700' : ''}>
                  {post.excerpt}
                </AICardDescription>
              </AICardHeader>
              <AICardContent className="flex-1">
                <div className="flex items-center text-sm text-muted-foreground mb-4">
                  <User className={`h-4 w-4 mr-1 ${isCyberpunk ? 'text-green-700' : ''}`} />
                  <span className={`mr-4 ${isCyberpunk ? 'text-green-700' : ''}`}>{post.author}</span>
                  <Calendar className={`h-4 w-4 mr-1 ${isCyberpunk ? 'text-green-700' : ''}`} />
                  <span className={isCyberpunk ? 'text-green-700' : ''}>{post.date}</span>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {post.tags.map((tag, index) => (
                    <AIBadge 
                      key={index} 
                      variant="blog"
                      className={`cursor-pointer flex items-center ${
                        isCyberpunk ? 'border border-green-500/30 bg-green-900/20 text-green-400' : ''
                      }`}
                      onClick={() => setSelectedTag(tag)}
                    >
                      <Hash className="h-3 w-3 mr-1" />
                      {tag}
                    </AIBadge>
                  ))}
                </div>
              </AICardContent>
              <div className={`flex flex-wrap gap-4 border-t pt-4 mt-auto ${
                isCyberpunk ? 'border-green-500/30' : 'border-t'
              }`}>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Eye className={`h-4 w-4 mr-1 ${isCyberpunk ? 'text-green-700' : ''}`} />
                  <span className={isCyberpunk ? 'text-green-700' : ''}>{post.views} views</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MessageCircle className={`h-4 w-4 mr-1 ${isCyberpunk ? 'text-green-700' : ''}`} />
                  <span className={isCyberpunk ? 'text-green-700' : ''}>{post.comments} comments</span>
                </div>
                <div className={`text-sm text-muted-foreground ml-auto ${isCyberpunk ? 'text-green-700' : ''}`}>
                  {post.readTime}
                </div>
              </div>
            </AICard>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <Database className={`h-12 w-12 mx-auto mb-4 ${isCyberpunk ? 'text-green-500' : 'text-muted-foreground'}`} />
            <h3 className={`text-lg font-medium mb-2 ${isCyberpunk ? 'text-green-400' : ''}`}>
              {isCyberpunk ? 'NO DATA FOUND' : 'No blog posts found'}
            </h3>
            <p className={`mb-4 ${isCyberpunk ? 'text-green-700' : 'text-muted-foreground'}`}>
              {isCyberpunk 
                ? 'SEARCH QUERY RETURNED NO RESULTS IN THE DIGITAL OCEAN' 
                : searchQuery 
                  ? `No posts match your search for "${searchQuery}"` 
                  : 'No posts available for the selected tag'}
            </p>
            <Button 
              onClick={() => {
                setSearchQuery('');
                setSelectedTag(null);
              }}
              className={isCyberpunk ? 'bg-green-600 hover:bg-green-500 text-black' : ''}
            >
              {isCyberpunk ? 'RESET SEARCH' : 'Clear Filters'}
            </Button>
          </div>
        )}
      </div>

      <div className="mt-12 text-center">
        <Button 
          variant="outline" 
          size="lg"
          className={isCyberpunk ? "border border-green-500/30 text-green-400 hover:bg-green-500/20" : ""}
        >
          {isCyberpunk ? 'LOAD MORE DATA' : 'Load More Posts'}
        </Button>
      </div>
      
      {isCyberpunk && (
        <div className="mt-8 text-center text-green-700 text-sm">
          <p>BLOG STATUS: <span className="text-green-400">ONLINE</span> | ARTICLES LOADED: <span className="text-purple-400">{filteredPosts.length}/{mockBlogPosts.length}</span></p>
        </div>
      )}
    </div>
  );
}