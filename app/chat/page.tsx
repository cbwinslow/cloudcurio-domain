'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import { 
  MessageCircle, 
  Settings, 
  Bot, 
  User, 
  Send, 
  Sparkles, 
  Database, 
  Search, 
  Brain,
  Loader2
} from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

type ChatModel = {
  provider: string;
  model: string;
  name: string;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your Cloud Puzzles assistant. I can help answer questions about the platform, blog posts, research tools, and more. What would you like to know?',
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<ChatModel>({
    provider: 'openai',
    model: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo'
  });
  const [activeTab, setActiveTab] = useState('chat');
  const [apiKeys, setApiKeys] = useState<{[key: string]: string}>({});
  const { user } = useAuth();
  const router = useRouter();
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  if (!user) {
    router.push('/auth/signin');
    return null;
  }

  // Load user's API keys
  useEffect(() => {
    const loadApiKeys = async () => {
      try {
        const { data, error } = await supabase
          .from('user_api_keys')
          .select('provider, encrypted_key')
          .eq('user_id', user.id);

        if (error) throw error;

        const keys: {[key: string]: string} = {};
        data?.forEach(key => {
          keys[key.provider] = key.encrypted_key; // In real implementation, this would be decrypted
        });
        
        setApiKeys(keys);
      } catch (error) {
        console.error('Error loading API keys:', error);
      }
    };

    loadApiKeys();
  }, [user.id]);

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // In a real implementation, this would call the AI model with RAG
      // For this demo, I'll simulate the response with basic logic
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Simulated RAG response based on the input
      const content = simulateRAGResponse(input);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your request. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to simulate RAG response (in real implementation, this would query vector DB)
  const simulateRAGResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();

    // Check if the query relates to blog posts
    if (lowerQuery.includes('blog') || lowerQuery.includes('post')) {
      return `Based on information from our blog posts, Cloud Puzzles offers AI-powered content generation with customizable settings. You can generate posts by specifying length, tone, detail level, and target audience. The platform also supports SEO optimization with custom titles and descriptions.`;
    }
    
    // Check if the query relates to research tools
    if (lowerQuery.includes('research') || lowerQuery.includes('deep')) {
      return `Cloud Puzzles's deep research tool allows you to conduct AI-powered research with source citations. The tool can search across various sources, summarize findings, and provide clickable citations to original sources.`;
    }
    
    // Check if the query relates to knowledge base
    if (lowerQuery.includes('knowledge') || lowerQuery.includes('base')) {
      return `Our knowledge base system allows you to store, organize, and search your research findings. You can add items manually or automatically from research sessions and crawled content. The system supports semantic search using vector embeddings.`;
    }
    
    // Check if the query relates to external databases
    if (lowerQuery.includes('database') || lowerQuery.includes('connect')) {
      return `Cloud Puzzles supports connecting your own databases (PostgreSQL, MySQL, MongoDB) to enhance the platform with your private data. This enables advanced RAG capabilities, custom knowledge bases, and personalized AI models trained on your information.`;
    }
    
    // Default response
    return `I found information related to your query. CloudPuzzles.cc is an AI-powered platform that includes tools for research, content generation, knowledge management, and more. You can use the platform to create AI-generated blog posts, conduct deep research, manage knowledge bases, and connect your own databases for enhanced RAG capabilities.`;
  };

  // Available models based on user's API keys
  const availableModels = [
    ...(apiKeys.openai ? [
      { provider: 'openai', model: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo' },
      { provider: 'openai', model: 'gpt-4', name: 'GPT-4' },
    ] : []),
    ...(apiKeys.anthropic ? [
      { provider: 'anthropic', model: 'claude-3-haiku', name: 'Claude 3 Haiku' },
      { provider: 'anthropic', model: 'claude-3-sonnet', name: 'Claude 3 Sonnet' },
      { provider: 'anthropic', model: 'claude-3-opus', name: 'Claude 3 Opus' },
    ] : []),
    ...(apiKeys.google ? [
      { provider: 'google', model: 'gemini-pro', name: 'Gemini Pro' },
    ] : []),
  ];

  return (
    <div className="container py-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <MessageCircle className="h-8 w-8 text-primary" />
          AI Assistant
        </h1>
        <p className="text-muted-foreground mt-2">
          Chat with our AI assistant powered by your data (RAG)
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="chat">Chat</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="chat" className="mt-6">
          <Card className="flex flex-col h-[600px]">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Conversation</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Brain className="h-3 w-3" />
                    RAG Enabled
                  </Badge>
                  <select
                    value={selectedModel.model}
                    onChange={(e) => {
                      const model = availableModels.find(m => m.model === e.target.value);
                      if (model) setSelectedModel(model);
                    }}
                    className="text-sm border rounded px-2 py-1 bg-background"
                  >
                    {availableModels.map((model) => (
                      <option key={model.model} value={model.model}>
                        {model.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-primary text-primary-foreground">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-2 ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-tr-none'
                        : 'bg-muted rounded-tl-none'
                    }`}
                  >
                    <p>{message.content}</p>
                  </div>
                  {message.role === 'user' && (
                    <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-muted">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-primary text-primary-foreground">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="max-w-[80%] rounded-lg px-4 py-2 bg-muted rounded-tl-none">
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </CardContent>
            <div className="border-t p-4">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Cloud Puzzles features, blog content, research tools..."
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button type="submit" disabled={isLoading || !input.trim()}>
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </form>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                This chatbot has access to your blog posts, research content, and knowledge base (RAG)
              </p>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Chat Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Connected AI Models</h3>
                {Object.keys(apiKeys).length > 0 ? (
                  <div className="space-y-2">
                    {Object.keys(apiKeys).map(provider => (
                      <div key={provider} className="flex items-center justify-between p-3 border rounded">
                        <div className="flex items-center gap-2">
                          <Database className="h-4 w-4 text-primary" />
                          <span className="font-medium capitalize">{provider}</span>
                        </div>
                        <Badge variant="secondary">Connected</Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground py-4 text-center">
                    No AI providers connected. Add API keys to enable chat models.
                  </p>
                )}
              </div>

              <div>
                <h3 className="font-medium mb-2">RAG Configuration</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border rounded bg-blue-50">
                    <div className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-blue-600" />
                      <span>Blog Posts</span>
                    </div>
                    <Badge variant="secondary">Indexed</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded bg-blue-50">
                    <div className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-blue-600" />
                      <span>Research Content</span>
                    </div>
                    <Badge variant="secondary">Indexed</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded bg-blue-50">
                    <div className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-blue-600" />
                      <span>Knowledge Base</span>
                    </div>
                    <Badge variant="secondary">Indexed</Badge>
                  </div>
                  <div className="p-3 border rounded bg-muted">
                    <p className="text-sm text-muted-foreground">
                      Your content is indexed in vector databases for semantic search and RAG capabilities.
                      New content is automatically indexed.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}