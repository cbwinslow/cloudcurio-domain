import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Calendar, User, MessageCircle, Eye, Share2, Bookmark, ThumbsUp } from 'lucide-react';
import Link from 'next/link';

// Mock data for a blog post
const blogPost = {
  id: 1,
  title: 'Getting Started with AI Research',
  author: 'Jane Smith',
  date: '2025-01-15',
  readTime: '5 min read',
  views: 1240,
  comments: 24,
  content: `# Getting Started with AI Research

Artificial Intelligence has revolutionized the way we conduct research. No longer are we limited to manual searches through countless papers and articles. AI research tools can help you discover insights, find connections, and process information at scale.

## Understanding AI Research Tools

AI research tools use large language models to process and analyze vast amounts of information. They can help you:

1. Generate research questions
2. Find relevant sources
3. Summarize key findings
4. Identify knowledge gaps
5. Make connections between disparate ideas

## Best Practices

When using AI for research, it's important to maintain critical thinking. AI tools are powerful assistants, but they should augment rather than replace human judgment. Always verify information and maintain academic integrity.

### Tip 1: Be Specific with Prompts

The more specific your query, the better the result. Instead of asking "Tell me about climate change," try "What are the latest findings on the relationship between deforestation and climate change in tropical regions?"

### Tip 2: Cross-Reference Sources

AI tools can provide sources for their information. Always take time to verify and cross-reference these sources to ensure accuracy.

## The Future of AI Research

As AI models become more sophisticated, we can expect even more powerful research capabilities. The future of research will likely involve a close partnership between human researchers and AI tools, creating a synergy that enhances both human and machine capabilities.

---

Thanks for reading! What are your thoughts on AI research tools? Share your experiences and insights in the comments below.`,
  tags: ['AI Research', 'Tools', 'Productivity', 'Education'],
};

interface BlogPostPageProps {
  params: {
    id: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const { id } = params;
  
  // In a real app, we would fetch the blog post by ID
  // For now, we'll use the mock data
  if (!blogPost) {
    notFound();
  }

  return (
    <div className="container py-8 max-w-4xl">
      <article>
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{blogPost.title}</h1>
          <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-4 mb-6">
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              <span>{blogPost.author}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              <span>{blogPost.date}</span>
            </div>
            <div className="flex items-center">
              <Eye className="h-4 w-4 mr-1" />
              <span>{blogPost.views} views</span>
            </div>
            <div className="flex items-center">
              <MessageCircle className="h-4 w-4 mr-1" />
              <span>{blogPost.comments} comments</span>
            </div>
            <div className="text-muted-foreground">
              {blogPost.readTime}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {blogPost.tags.map((tag, index) => (
              <span 
                key={index} 
                className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="prose prose-lg max-w-none mb-8">
          {blogPost.content.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('# ')) {
              return (
                <h1 key={index} className="text-3xl font-bold mt-8 mb-4">
                  {paragraph.substring(2)}
                </h1>
              );
            } else if (paragraph.startsWith('## ')) {
              return (
                <h2 key={index} className="text-2xl font-semibold mt-6 mb-3">
                  {paragraph.substring(3)}
                </h2>
              );
            } else if (paragraph.startsWith('### ')) {
              return (
                <h3 key={index} className="text-xl font-medium mt-5 mb-2">
                  {paragraph.substring(4)}
                </h3>
              );
            } else if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
              // This is a simplified approach - in a real app you'd want proper markdown rendering
              return <p key={index} className="ml-4 list-disc">{paragraph}</p>;
            } else {
              return <p key={index} className="mb-4">{paragraph}</p>;
            }
          })}
        </div>

        <div className="flex flex-wrap gap-4 pt-6 border-t">
          <Button variant="outline">
            <ThumbsUp className="h-4 w-4 mr-2" />
            Like ({Math.floor(blogPost.views * 0.05)})
          </Button>
          <Button variant="outline">
            <MessageCircle className="h-4 w-4 mr-2" />
            Comment
          </Button>
          <Button variant="outline">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button variant="outline">
            <Bookmark className="h-4 w-4 mr-2" />
            Save
          </Button>
        </div>
      </article>

      <div className="mt-12 pt-8 border-t">
        <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">Advanced AI Research Techniques</h3>
            <p className="text-sm text-muted-foreground mb-3">Discover cutting-edge techniques to enhance your AI research workflow</p>
            <Link href="/blog/2" className="text-sm text-primary hover:underline">Read more →</Link>
          </div>
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">Building Knowledge Graphs with AI</h3>
            <p className="text-sm text-muted-foreground mb-3">Learn how to create interconnected knowledge bases using AI tools</p>
            <Link href="/blog/3" className="text-sm text-primary hover:underline">Read more →</Link>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t">
        <h2 className="text-2xl font-bold mb-6">Comments</h2>
        <div className="space-y-6">
          <div className="border-b pb-6">
            <div className="flex items-center text-sm text-muted-foreground mb-2">
              <User className="h-4 w-4 mr-2" />
              <span>Researcher123</span>
              <span className="mx-2">•</span>
              <span>2 days ago</span>
            </div>
            <p>This is a great introduction to AI research tools. I've been using similar techniques in my work and have seen significant improvements in efficiency.</p>
          </div>
          <div className="border-b pb-6">
            <div className="flex items-center text-sm text-muted-foreground mb-2">
              <User className="h-4 w-4 mr-2" />
              <span>Alex Johnson</span>
              <span className="mx-2">•</span>
              <span>1 week ago</span>
            </div>
            <p>Very helpful post! The tip about being specific with prompts really resonates with my experience. Do you have any recommendations for verifying AI-generated insights?</p>
          </div>
        </div>
        
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4">Add a Comment</h3>
          <textarea 
            className="w-full p-3 border rounded-md min-h-[120px]" 
            placeholder="Share your thoughts..."
          ></textarea>
          <Button className="mt-4">Post Comment</Button>
        </div>
      </div>
    </div>
  );
}