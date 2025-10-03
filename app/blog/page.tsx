import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Calendar, User, MessageCircle, Eye, Search, Hash } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

// In a real implementation, we would fetch blog posts from the database
// For this example, I'll use mock data
const mockBlogPosts = [
  {
    id: 1,
    title: 'Getting Started with AI Research',
    excerpt: 'Learn how to leverage AI tools for deeper, more comprehensive research.',
    date: '2025-01-15',
    author: 'Jane Smith',
    readTime: '5 min read',
    views: 1240,
    comments: 24,
    tags: ['AI', 'Research', 'Tools'],
    slug: 'getting-started-ai-research',
    seoDescription: 'Comprehensive guide to getting started with AI research tools and techniques',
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
    seoDescription: 'Exploring how AI is changing knowledge management systems',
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
    seoDescription: 'Complete guide to building an AI-powered research workflow',
  },
];

export const metadata: Metadata = {
  title: 'Blog - CloudCurio.cc',
  description: 'Insights, tutorials, and research on AI-powered tools',
};

export default function BlogPage() {
  return (
    <div className="container py-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">CloudCurio Blog</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Insights, tutorials, and research on AI-powered tools and knowledge management
        </p>
      </div>

      {/* Featured Tags */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {['AI Research', 'Knowledge Management', 'Tools', 'Productivity', 'Tutorials'].map((tag, index) => (
          <Button key={index} variant="outline" size="sm">
            <Hash className="h-3 w-3 mr-1" />
            {tag}
          </Button>
        ))}
      </div>

      {/* Search */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search blog posts..."
            className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockBlogPosts.map((post) => (
          <Card key={post.id} className="overflow-hidden flex flex-col h-full">
            <CardHeader>
              <CardTitle className="text-xl">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </CardTitle>
              <CardDescription>{post.excerpt}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex items-center text-sm text-muted-foreground mb-4">
                <User className="h-4 w-4 mr-1" />
                <span className="mr-4">{post.author}</span>
                <Calendar className="h-4 w-4 mr-1" />
                <span>{post.date}</span>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {post.tags.map((tag, index) => (
                  <span 
                    key={index} 
                    className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-4 border-t pt-4 mt-auto">
              <div className="flex items-center text-sm text-muted-foreground">
                <Eye className="h-4 w-4 mr-1" />
                <span>{post.views} views</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <MessageCircle className="h-4 w-4 mr-1" />
                <span>{post.comments} comments</span>
              </div>
              <div className="text-sm text-muted-foreground ml-auto">
                {post.readTime}
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button variant="outline" size="lg">
          Load More Posts
        </Button>
      </div>
    </div>
  );
}