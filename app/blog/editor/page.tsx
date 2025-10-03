'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { AICard, AICardContent, AICardDescription, AICardFooter, AICardHeader, AICardTitle } from '@/components/ui/ai-card';
import { AIBadge } from '@/components/ui/ai-badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import { 
  Save, 
  Send, 
  Upload, 
  Settings, 
  Loader2, 
  Sparkles, 
  Search, 
  Hash,
  Eye,
  RotateCcw
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/lib/supabase/client';
import { VectorDBService } from '@/lib/db/vector-service';

export default function BlogEditorPage() {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genSettings, setGenSettings] = useState({
    length: 'medium',
    tone: 'professional',
    depth: 'detailed',
    audience: 'technical'
  });
  const [activeTab, setActiveTab] = useState('editor');
  const router = useRouter();
  const { user } = useAuth();

  if (!user) {
    router.push('/auth/signin');
    return null;
  }

  // Auto-generate slug from title
  useEffect(() => {
    if (title) {
      const generatedSlug = title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
      setSlug(generatedSlug);
    }
  }, [title]);

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleGenerateWithAI = async () => {
    if (!title.trim() || !genSettings.length || !genSettings.tone || !genSettings.depth || !genSettings.audience) {
      alert('Please fill in all generation settings');
      return;
    }

    setIsGenerating(true);
    
    try {
      // In a real implementation, this would call an AI service to generate content
      // For demo purposes, we'll simulate the AI generation
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simulated AI-generated content based on settings
      const aiGeneratedContent = `# ${title}

## Introduction

This is an AI-generated blog post on the topic of "${title}". The content has been tailored to be ${genSettings.length}, with a ${genSettings.tone} tone, ${genSettings.depth} level of detail, and targeting a ${genSettings.audience} audience.

## Main Content

The main content of this article covers the key points related to the topic. We'll explore the various aspects and implications of this subject in detail.

### Key Points

1. First important point about ${title.split(' ').slice(0, 3).join(' ')}
2. Second significant aspect
3. Third critical consideration

## Conclusion

In conclusion, this article has covered the essential aspects of ${title.split(' ').slice(0, 3).join(' ')}. The key takeaways are important for anyone interested in this field.

For more information on this topic, readers might want to explore related subjects and resources.`;

      setContent(aiGeneratedContent);
      setActiveTab('editor');
    } catch (error) {
      console.error('Error generating content with AI:', error);
      alert('Error generating content with AI. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // In a real implementation, this would save to the database
      // For now, we'll simulate the save process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create the blog post object
      const blogPost = {
        id: `post-${Date.now()}`,
        user_id: user.id,
        title,
        slug,
        content,
        excerpt,
        status,
        published_at: status === 'published' ? new Date().toISOString() : null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        tags,
        seo_title: seoTitle || title,
        seo_description: seoDescription || excerpt,
        view_count: 0
      };

      // In a real implementation, we would save this to Supabase
      // const { data, error } = await supabase
      //   .from('blog_posts')
      //   .insert([blogPost])
      //   .select()
      //   .single();
      
      // If published, also create vector embeddings for search
      if (status === 'published') {
        // In a real implementation, we would generate embeddings and save them
        // await VectorDBService.saveBlogEmbedding(blogPost.id, content);
      }

      alert('Blog post saved successfully!');
      router.push('/blog');
    } catch (error) {
      console.error('Error saving blog post:', error);
      alert('Error saving blog post. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          Blog Editor
        </h1>
        <p className="text-muted-foreground">
          Create and manage your blog posts with AI assistance
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="editor">Editor</TabsTrigger>
          <TabsTrigger value="ai-gen">AI Generation</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="editor" className="mt-6">
          <AICard variant="blog">
            <AICardHeader>
              <AICardTitle>Write Your Blog Post</AICardTitle>
              <AICardDescription>
                Create your content with rich formatting options
              </AICardDescription>
            </AICardHeader>
            <form onSubmit={handleSubmit}>
              <AICardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter your post title"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">URL Slug</Label>
                  <Input
                    id="slug"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="auto-generated from title"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <Textarea
                    id="excerpt"
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Brief summary of your post for listings"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="content">Content</Label>
                    <div className="flex gap-2">
                      <Button type="button" variant="outline" size="sm">
                        <Upload className="h-4 w-4 mr-2" />
                        Media
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={handleGenerateWithAI}
                        disabled={isGenerating}
                      >
                        {isGenerating ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4 mr-2" />
                            AI Assist
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="border rounded-md min-h-[400px] p-4 bg-muted">
                    <textarea
                      id="content"
                      className="w-full h-64 p-2 border-none focus:ring-0 resize-none bg-muted"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Write your content here using markdown formatting..."
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      You can use markdown formatting for your content
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Tags</Label>
                  <div className="flex gap-2">
                    <Input
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      placeholder="Add a tag"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                    />
                    <Button type="button" variant="outline" onClick={handleAddTag}>
                      <Hash className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {tags.map((tag, index) => (
                      <AIBadge key={index} variant="blog" className="cursor-pointer flex items-center">
                        {tag}
                        <button 
                          type="button" 
                          className="ml-2 rounded-full hover:bg-secondary"
                          onClick={() => handleRemoveTag(tag)}
                        >
                          <span className="sr-only">Remove</span>
                          ×
                        </button>
                      </AIBadge>
                    ))}
                  </div>
                </div>
              </AICardContent>
              <AICardFooter className="flex justify-between">
                <Button type="button" variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Save Draft
                </Button>
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => setStatus('draft')}
                  >
                    Save as Draft
                  </Button>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Publishing...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        {status === 'draft' ? 'Publish' : 'Update'}
                      </>
                    )}
                  </Button>
                </div>
              </AICardFooter>
            </form>
          </AICard>
        </TabsContent>

        <TabsContent value="ai-gen" className="mt-6">
          <AICard variant="blog">
            <AICardHeader>
              <AICardTitle>AI Content Generation</AICardTitle>
              <AICardDescription>
                Generate content with AI using your specifications
              </AICardDescription>
            </AICardHeader>
            <AICardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Generation Settings</Label>
                  <p className="text-sm text-muted-foreground">
                    Configure how you want the AI to generate your content
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="length">Content Length</Label>
                    <Select value={genSettings.length} onValueChange={(value) => setGenSettings({...genSettings, length: value as any})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select length" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short">Short (500-800 words)</SelectItem>
                        <SelectItem value="medium">Medium (800-1200 words)</SelectItem>
                        <SelectItem value="long">Long (1200+ words)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="tone">Tone</Label>
                    <Select value={genSettings.tone} onValueChange={(value) => setGenSettings({...genSettings, tone: value as any})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select tone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="casual">Casual</SelectItem>
                        <SelectItem value="technical">Technical</SelectItem>
                        <SelectItem value="conversational">Conversational</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="depth">Detail Level</Label>
                    <Select value={genSettings.depth} onValueChange={(value) => setGenSettings({...genSettings, depth: value as any})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select detail level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="overview">Overview</SelectItem>
                        <SelectItem value="moderate">Moderate Detail</SelectItem>
                        <SelectItem value="detailed">Detailed Analysis</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="audience">Target Audience</Label>
                    <Select value={genSettings.audience} onValueChange={(value) => setGenSettings({...genSettings, audience: value as any})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select audience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginners</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="expert">Experts</SelectItem>
                        <SelectItem value="technical">Technical</SelectItem>
                        <SelectItem value="general">General Public</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject/Topic</Label>
                  <Input
                    id="subject"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="What should the AI write about?"
                    disabled={!!title}
                  />
                  {title && (
                    <p className="text-sm text-muted-foreground">
                      Using existing title: "{title}"
                    </p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="summary">Content Summary/Key Points</Label>
                  <Textarea
                    id="summary"
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Provide key points or a summary for the AI to expand on..."
                    rows={4}
                    disabled={!!excerpt}
                  />
                  {excerpt && (
                    <p className="text-sm text-muted-foreground">
                      Using existing excerpt as a starting point
                    </p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="tags-ai">Tags (comma-separated)</Label>
                  <Textarea
                    id="tags-ai"
                    value={tags.join(', ')}
                    onChange={(e) => setTags(e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag))}
                    placeholder="Add tags to guide the AI generation..."
                  />
                </div>
              </div>
            </AICardContent>
            <AICardFooter>
              <Button 
                onClick={handleGenerateWithAI} 
                disabled={isGenerating || !title.trim()}
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating Content with AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate Content with AI
                  </>
                )}
              </Button>
            </AICardFooter>
          </AICard>
        </TabsContent>

        <TabsContent value="settings" className="mt-6">
          <AICard variant="blog">
            <AICardHeader>
              <AICardTitle>SEO & Publishing Settings</AICardTitle>
              <AICardDescription>
                Optimize your post for search engines and publishing
              </AICardDescription>
            </AICardHeader>
            <AICardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="seoTitle">SEO Title</Label>
                <Input
                  id="seoTitle"
                  value={seoTitle || title}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  placeholder="Optimized title for search engines (defaults to post title)"
                />
                <p className="text-sm text-muted-foreground">
                  {seoTitle ? `Custom SEO title: ${seoTitle}` : `Will use post title: ${title}`}
                </p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="seoDescription">SEO Description</Label>
                <Textarea
                  id="seoDescription"
                  value={seoDescription || excerpt}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  placeholder="meta description for search engines (defaults to excerpt)"
                  rows={3}
                />
                <p className="text-sm text-muted-foreground">
                  {seoDescription 
                    ? `Custom SEO description: ${seoDescription.substring(0, 60)}...` 
                    : excerpt
                      ? `Will use excerpt: ${excerpt.substring(0, 60)}...`
                      : 'Please add an excerpt for the SEO description'}
                </p>
              </div>
              
              <div className="space-y-2">
                <Label>Status</Label>
                <div className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="draft"
                      name="status"
                      checked={status === 'draft'}
                      onChange={() => setStatus('draft')}
                    />
                    <Label htmlFor="draft">Draft</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="published"
                      name="status"
                      checked={status === 'published'}
                      onChange={() => setStatus('published')}
                    />
                    <Label htmlFor="published">Published</Label>
                  </div>
                </div>
              </div>
            </AICardContent>
          </AICard>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Label component
const Label = ({ children, htmlFor, className }: { 
  children: React.ReactNode; 
  htmlFor?: string;
  className?: string;
}) => {
  return (
    <label 
      htmlFor={htmlFor} 
      className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className || ''}`}
    >
      {children}
    </label>
  );
};