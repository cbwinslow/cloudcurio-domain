'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import { Search, Plus, BookOpen, Brain, Link, Hash, GitBranch, Upload, Download, Settings, Eye, Edit, Trash2, Save, X } from 'lucide-react';

type KnowledgeItem = {
  id: string;
  title: string;
  content: string;
  contentType: 'research' | 'crawled' | 'custom';
  sourceReference?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

export default function KnowledgeBasePage() {
  const [knowledgeItems, setKnowledgeItems] = useState<KnowledgeItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('view');
  const [isCreating, setIsCreating] = useState(false);
  const [newItem, setNewItem] = useState({
    title: '',
    content: '',
    tags: '' as string
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editItem, setEditItem] = useState({
    title: '',
    content: '',
    tags: '' as string
  });
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    router.push('/auth/signin');
    return null;
  }

  // Mock data initialization
  useEffect(() => {
    // In a real app, this would come from the database via API calls
    const mockItems: KnowledgeItem[] = [
      {
        id: '1',
        title: 'AI Research Methodologies',
        content: 'Summary of key AI research methodologies including deep learning approaches, reinforcement learning, and transformer architectures.',
        contentType: 'research',
        sourceReference: 'research-session-12345',
        tags: ['AI', 'Research', 'Methodology'],
        createdAt: '2025-01-15T08:30:00Z',
        updatedAt: '2025-01-15T08:30:00Z',
      },
      {
        id: '2',
        title: 'Web Crawling Best Practices',
        content: 'Best practices for efficient web crawling including respecting robots.txt, handling rate limits, and managing crawl depth.',
        contentType: 'crawled',
        sourceReference: 'crawled-content-67890',
        tags: ['Web Scraping', 'Crawling', 'Data Extraction'],
        createdAt: '2025-01-12T14:20:00Z',
        updatedAt: '2025-01-12T14:20:00Z',
      },
      {
        id: '3',
        title: 'My Custom Notes',
        content: 'Personal notes on knowledge management systems and how to organize information effectively.',
        contentType: 'custom',
        tags: ['Personal', 'Notes', 'Knowledge Management'],
        createdAt: '2025-01-10T09:15:00Z',
        updatedAt: '2025-01-10T09:15:00Z',
      }
    ];
    
    setKnowledgeItems(mockItems);
  }, []);

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newKnowledgeItem: KnowledgeItem = {
      id: `item-${Date.now()}`,
      title: newItem.title,
      content: newItem.content,
      contentType: 'custom',
      tags: newItem.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    setKnowledgeItems([newKnowledgeItem, ...knowledgeItems]);
    setNewItem({ title: '', content: '', tags: '' });
    setIsCreating(false);
  };

  const handleUpdateItem = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingId) return;
    
    setKnowledgeItems(knowledgeItems.map(item => {
      if (item.id === editingId) {
        return {
          ...item,
          title: editItem.title,
          content: editItem.content,
          tags: editItem.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0),
          updatedAt: new Date().toISOString(),
        };
      }
      return item;
    }));
    
    setEditingId(null);
  };

  const handleDeleteItem = (id: string) => {
    setKnowledgeItems(knowledgeItems.filter(item => item.id !== id));
  };

  // Filter items based on search query
  const filteredItems = knowledgeItems.filter(item => {
    const query = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(query) ||
      item.content.toLowerCase().includes(query) ||
      item.tags.some(tag => tag.toLowerCase().includes(query))
    );
  });

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'research':
        return <Brain className="h-4 w-4" />;
      case 'crawled':
        return <Link className="h-4 w-4" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  const getContentTypeLabel = (type: string) => {
    switch (type) {
      case 'research':
        return 'Research';
      case 'crawled':
        return 'Crawled';
      default:
        return 'Custom';
    }
  };

  return (
    <div className="container py-8 max-w-6xl">
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-primary" />
              Knowledge Base
            </h1>
            <p className="text-muted-foreground mt-2">
              Organize, connect, and retrieve your research insights
            </p>
          </div>
          <Button onClick={() => setIsCreating(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 flex items-center">
            <div className="bg-primary/10 p-3 rounded-lg mr-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">{knowledgeItems.length}</div>
              <div className="text-sm text-muted-foreground">Total Items</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center">
            <div className="bg-primary/10 p-3 rounded-lg mr-4">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {knowledgeItems.filter(item => item.contentType === 'research').length}
              </div>
              <div className="text-sm text-muted-foreground">Research Items</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center">
            <div className="bg-primary/10 p-3 rounded-lg mr-4">
              <Link className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {knowledgeItems.filter(item => item.contentType === 'crawled').length}
              </div>
              <div className="text-sm text-muted-foreground">Crawled Items</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center">
            <div className="bg-primary/10 p-3 rounded-lg mr-4">
              <Hash className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {knowledgeItems.reduce((acc, item) => acc + item.tags.length, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Tags</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Create form */}
      {isCreating && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Create New Knowledge Item</CardTitle>
            <CardDescription>
              Add information to your knowledge base
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleCreateItem}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">Title</label>
                <Input
                  id="title"
                  value={newItem.title}
                  onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                  placeholder="Enter a descriptive title"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="content" className="text-sm font-medium">Content</label>
                <Textarea
                  id="content"
                  value={newItem.content}
                  onChange={(e) => setNewItem({...newItem, content: e.target.value})}
                  placeholder="Add your knowledge content here..."
                  rows={6}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="tags" className="text-sm font-medium">Tags (comma-separated)</label>
                <Input
                  id="tags"
                  value={newItem.tags}
                  onChange={(e) => setNewItem({...newItem, tags: e.target.value})}
                  placeholder="ai, research, methodology..."
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsCreating(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <Save className="h-4 w-4 mr-2" />
                Save Item
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {/* Edit form */}
      {editingId && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Edit Knowledge Item</CardTitle>
            <CardDescription>
              Update your knowledge item
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleUpdateItem}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="edit-title" className="text-sm font-medium">Title</label>
                <Input
                  id="edit-title"
                  value={editItem.title}
                  onChange={(e) => setEditItem({...editItem, title: e.target.value})}
                  placeholder="Enter a descriptive title"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="edit-content" className="text-sm font-medium">Content</label>
                <Textarea
                  id="edit-content"
                  value={editItem.content}
                  onChange={(e) => setEditItem({...editItem, content: e.target.value})}
                  placeholder="Update your knowledge content here..."
                  rows={6}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="edit-tags" className="text-sm font-medium">Tags (comma-separated)</label>
                <Input
                  id="edit-tags"
                  value={editItem.tags}
                  onChange={(e) => setEditItem({...editItem, tags: e.target.value})}
                  placeholder="ai, research, methodology..."
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setEditingId(null)}
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button type="submit">
                <Save className="h-4 w-4 mr-2" />
                Update Item
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {/* Search and filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search knowledge base..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>
        <Button variant="outline" onClick={() => router.push('/tools/ai-search')}>
          <Brain className="h-4 w-4 mr-2" />
          AI Search
        </Button>
      </div>

      {/* Knowledge items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <Card key={item.id} className="flex flex-col h-full">
              <CardHeader>
                <div className="flex justify-between">
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <div className="flex gap-1">
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      onClick={() => {
                        setEditingId(item.id);
                        setEditItem({
                          title: item.title,
                          content: item.content,
                          tags: item.tags.join(', ')
                        });
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      onClick={() => handleDeleteItem(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    {getContentTypeIcon(item.contentType)}
                    {getContentTypeLabel(item.contentType)}
                  </Badge>
                  {item.sourceReference && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Link className="h-3 w-3" />
                      Source
                    </Badge>
                  )}
                </div>
                <CardDescription>
                  {new Date(item.createdAt).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="line-clamp-4 text-muted-foreground">
                  {item.content}
                </p>
                <div className="mt-4 flex flex-wrap gap-1">
                  {item.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View
                </Button>
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No knowledge items found</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery 
                ? `No items match your search for "${searchQuery}"` 
                : 'Create your first knowledge item to get started'}
            </p>
            <Button onClick={() => setIsCreating(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Knowledge Item
            </Button>
          </div>
        )}
      </div>

      {/* Backup and sync section */}
      <div className="mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Backup & Sync</CardTitle>
            <CardDescription>
              Connect your knowledge base to GitHub for version control and backup
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-medium">GitHub Sync</h4>
                <p className="text-sm text-muted-foreground">
                  Automatically backup your knowledge base to GitHub
                </p>
              </div>
              <Button variant="outline">
                <GitBranch className="h-4 w-4 mr-2" />
                Connect to GitHub
              </Button>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}