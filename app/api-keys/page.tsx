'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import { Key, Plus, Eye, EyeOff, ExternalLink, Settings, CreditCard, Shield, Activity } from 'lucide-react';

type APIKey = {
  id: string;
  provider: 'openai' | 'anthropic' | 'google' | 'openrouter' | 'custom';
  maskedKey: string;
  createdAt: string;
  lastUsed?: string;
  usageCount: number;
};

export default function APIKeysPage() {
  const [apiKeys, setApiKeys] = useState<APIKey[]>([
    {
      id: 'key1',
      provider: 'openai',
      maskedKey: 'sk-...XXXX',
      createdAt: '2025-01-15T08:30:00Z',
      lastUsed: '2025-01-20T14:20:00Z',
      usageCount: 1240,
    },
    {
      id: 'key2',
      provider: 'anthropic',
      maskedKey: 'sk-ant-...YYYY',
      createdAt: '2025-01-10T09:15:00Z',
      lastUsed: '2025-01-19T11:30:00Z',
      usageCount: 876,
    },
    {
      id: 'key3',
      provider: 'openrouter',
      maskedKey: 'sk-or-...ZZZZ',
      createdAt: '2025-01-05T16:45:00Z',
      lastUsed: '2025-01-18T09:15:00Z',
      usageCount: 542,
    }
  ]);
  const [newKey, setNewKey] = useState({ provider: 'openai', key: '' });
  const [showKey, setShowKey] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    router.push('/auth/signin');
    return null;
  }

  const handleAddKey = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newKey.key.trim()) return;
    
    const newApiKey: APIKey = {
      id: `key-${Date.now()}`,
      provider: newKey.provider as APIKey['provider'],
      maskedKey: `sk-...${newKey.key.slice(-4)}`,
      createdAt: new Date().toISOString(),
      usageCount: 0,
    };
    
    setApiKeys([newApiKey, ...apiKeys]);
    setNewKey({ provider: 'openai', key: '' });
    setIsAdding(false);
  };

  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case 'openai':
        return <span className="font-bold text-green-600">OAI</span>;
      case 'anthropic':
        return <span className="font-bold text-orange-500">ANT</span>;
      case 'google':
        return <span className="font-bold text-blue-500">G</span>;
      case 'openrouter':
        return <span className="font-bold text-purple-500">OR</span>;
      default:
        return <span className="font-bold text-gray-500">API</span>;
    }
  };

  const getProviderName = (provider: string) => {
    switch (provider) {
      case 'openai':
        return 'OpenAI';
      case 'anthropic':
        return 'Anthropic';
      case 'google':
        return 'Google';
      case 'openrouter':
        return 'OpenRouter';
      default:
        return 'Custom';
    }
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Key className="h-8 w-8 text-primary" />
              API Key Management
            </h1>
            <p className="text-muted-foreground mt-2">
              Connect your AI service accounts to power Cloud Puzzles tools
            </p>
          </div>
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Key
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 flex items-center">
            <div className="bg-primary/10 p-3 rounded-lg mr-4">
              <Key className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">{apiKeys.length}</div>
              <div className="text-sm text-muted-foreground">API Keys</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center">
            <div className="bg-primary/10 p-3 rounded-lg mr-4">
              <Activity className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {apiKeys.reduce((sum, key) => sum + key.usageCount, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Usage</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center">
            <div className="bg-primary/10 p-3 rounded-lg mr-4">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">Active</div>
              <div className="text-sm text-muted-foreground">Security Status</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add key form */}
      {isAdding && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Add New API Key</CardTitle>
            <CardDescription>
              Connect an AI service account to use with Cloud Puzzles tools
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleAddKey}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="provider" className="text-sm font-medium">AI Provider</label>
                <select
                  id="provider"
                  value={newKey.provider}
                  onChange={(e) => setNewKey({...newKey, provider: e.target.value})}
                  className="w-full p-2 border rounded-md bg-background"
                  required
                >
                  <option value="openai">OpenAI</option>
                  <option value="anthropic">Anthropic (Claude)</option>
                  <option value="google">Google (Gemini)</option>
                  <option value="openrouter">OpenRouter</option>
                  <option value="custom">Custom Provider</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="apiKey" className="text-sm font-medium">API Key</label>
                <div className="relative">
                  <Input
                    id="apiKey"
                    type={showKey === 'new' ? "text" : "password"}
                    value={newKey.key}
                    onChange={(e) => setNewKey({...newKey, key: e.target.value})}
                    placeholder="Enter your API key"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowKey(showKey === 'new' ? null : 'new')}
                  >
                    {showKey === 'new' ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your API key is stored securely and only used when processing requests
                </p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <Key className="h-4 w-4 mr-2" />
                Add Key
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {/* API Keys Table */}
      <Card>
        <CardHeader>
          <CardTitle>Your API Keys</CardTitle>
          <CardDescription>
            Manage your connected AI service accounts
          </CardDescription>
        </CardHeader>
        <CardContent>
          {apiKeys.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Provider</TableHead>
                  <TableHead>Key</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Last Used</TableHead>
                  <TableHead>Usage</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {apiKeys.map((key) => (
                  <TableRow key={key.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getProviderIcon(key.provider)}
                        <span>{getProviderName(key.provider)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-mono">{key.maskedKey}</span>
                        {showKey === key.id ? (
                          <span className="text-xs text-muted-foreground">••••••••</span>
                        ) : (
                          <button 
                            onClick={() => setShowKey(showKey === key.id ? null : key.id)}
                            className="text-xs text-primary hover:underline"
                          >
                            Reveal
                          </button>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {new Date(key.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {key.lastUsed ? new Date(key.lastUsed).toLocaleDateString() : 'Never'}
                    </TableCell>
                    <TableCell>
                      {key.usageCount.toLocaleString()} requests
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8">
              <Key className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No API keys added</h3>
              <p className="text-muted-foreground mb-4">
                Add an API key to start using AI-powered tools
              </p>
              <Button onClick={() => setIsAdding(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Key
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pricing and Monetization Info */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Pricing & Usage</CardTitle>
          <CardDescription>
            How Cloud Puzzles charges for AI service usage
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-2">Usage-Based Pricing</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Cloud Puzzles adds a small markup to your existing API costs to cover platform services:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
                <li>OpenAI: 20% markup on your usage</li>
                <li>Anthropic: 25% markup on your usage</li>
                <li>Google: 15% markup on your usage</li>
                <li>Other providers: 30% markup on your usage</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium mb-2">Usage Tracking</h3>
              <p className="text-sm text-muted-foreground">
                You'll be able to monitor your usage and costs through the dashboard. 
                All charges go directly to the AI service providers.
              </p>
            </div>
            
            <div className="flex items-center p-4 bg-muted rounded-lg">
              <CreditCard className="h-8 w-8 text-primary mr-4" />
              <div>
                <h4 className="font-medium">Secure Transactions</h4>
                <p className="text-sm text-muted-foreground">
                  Your API keys are never stored in plain text. All sensitive data is encrypted.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}