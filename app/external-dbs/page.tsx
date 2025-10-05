'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import { Database, Plus, ExternalLink, Settings, Trash2, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { ExternalDBService } from '@/lib/db/external/service';

type ExternalDBConnection = {
  id: string;
  name: string;
  type: 'postgresql' | 'mysql' | 'mongodb';
  host: string;
  port: number;
  database: string;
  username: string;
  createdAt: string;
  lastConnected?: string;
  status: 'active' | 'inactive' | 'error';
};

export default function ExternalDBPage() {
  const [connections, setConnections] = useState<ExternalDBConnection[]>([]);
  const [newConnection, setNewConnection] = useState({
    name: '',
    type: 'postgresql' as 'postgresql' | 'mysql' | 'mongodb',
    host: '',
    port: 5432,
    database: '',
    username: '',
    password: ''
  });
  const [isAdding, setIsAdding] = useState(false);
  const [isTesting, setIsTesting] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    router.push('/auth/signin');
    return null;
  }

  // Load user's external database connections
  useEffect(() => {
    const loadConnections = async () => {
      try {
        const userConnections = await ExternalDBService.getUserConnections(user.id);
        setConnections(userConnections as ExternalDBConnection[]);
      } catch (error) {
        console.error('Error loading external DB connections:', error);
      }
    };

    loadConnections();
  }, [user.id]);

  const handleAddConnection = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const connection = await ExternalDBService.saveConnection(user.id, {
        name: newConnection.name,
        type: newConnection.type,
        host: newConnection.host,
        port: newConnection.port,
        database: newConnection.database,
        username: newConnection.username,
        password: newConnection.password
      });
      
      if (connection) {
        setConnections([connection as ExternalDBConnection, ...connections]);
        setNewConnection({
          name: '',
          type: 'postgresql',
          host: '',
          port: 5432,
          database: '',
          username: '',
          password: ''
        });
        setIsAdding(false);
      }
    } catch (error) {
      console.error('Error adding external DB connection:', error);
    }
  };

  const handleTestConnection = async (connectionId: string) => {
    setIsTesting(connectionId);
    try {
      const result = await ExternalDBService.testConnection(connectionId, user.id);
      if (result) {
        await ExternalDBService.updateConnectionStatus(connectionId, 'active');
        // Update local state
        setConnections(connections.map(conn => 
          conn.id === connectionId ? { ...conn, status: 'active', lastConnected: new Date().toISOString() } : conn
        ));
      } else {
        await ExternalDBService.updateConnectionStatus(connectionId, 'error');
        setConnections(connections.map(conn => 
          conn.id === connectionId ? { ...conn, status: 'error' } : conn
        ));
      }
    } catch (error) {
      console.error('Error testing connection:', error);
      await ExternalDBService.updateConnectionStatus(connectionId, 'error');
      setConnections(connections.map(conn => 
        conn.id === connectionId ? { ...conn, status: 'error' } : conn
      ));
    } finally {
      setIsTesting(null);
    }
  };

  const handleRemoveConnection = async (connectionId: string) => {
    try {
      await ExternalDBService.removeConnection(connectionId, user.id);
      setConnections(connections.filter(conn => conn.id !== connectionId));
    } catch (error) {
      console.error('Error removing connection:', error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Loader2 className="h-4 w-4 text-yellow-500 animate-spin" />;
    }
  };

  const getDbTypeIcon = (type: string) => {
    switch (type) {
      case 'postgresql':
        return <span className="font-mono text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">PG</span>;
      case 'mysql':
        return <span className="font-mono text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">MySQL</span>;
      case 'mongodb':
        return <span className="font-mono text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Mongo</span>;
      default:
        return <span className="font-mono text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">DB</span>;
    }
  };

  return (
    <div className="container py-8 max-w-4xl">
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Database className="h-8 w-8 text-primary" />
              External Database Connections
            </h1>
            <p className="text-muted-foreground mt-2">
              Connect your own databases to Cloud Puzzles for advanced integration
            </p>
          </div>
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Connection
          </Button>
        </div>
      </div>

      {/* Add connection form */}
      {isAdding && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Add New Database Connection</CardTitle>
            <CardDescription>
              Connect to your external database to integrate with Cloud Puzzles tools
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleAddConnection}>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Connection Name</label>
                  <Input
                    id="name"
                    value={newConnection.name}
                    onChange={(e) => setNewConnection({...newConnection, name: e.target.value})}
                    placeholder="My Production DB"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="type" className="text-sm font-medium">Database Type</label>
                  <Select 
                    value={newConnection.type} 
                    onValueChange={(value: 'postgresql' | 'mysql' | 'mongodb') => 
                      setNewConnection({...newConnection, type: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select database type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="postgresql">PostgreSQL</SelectItem>
                      <SelectItem value="mysql">MySQL</SelectItem>
                      <SelectItem value="mongodb">MongoDB</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="host" className="text-sm font-medium">Host</label>
                  <Input
                    id="host"
                    value={newConnection.host}
                    onChange={(e) => setNewConnection({...newConnection, host: e.target.value})}
                    placeholder="localhost or IP address"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="port" className="text-sm font-medium">Port</label>
                  <Input
                    id="port"
                    type="number"
                    value={newConnection.port}
                    onChange={(e) => setNewConnection({...newConnection, port: parseInt(e.target.value) || 5432})}
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="database" className="text-sm font-medium">Database Name</label>
                  <Input
                    id="database"
                    value={newConnection.database}
                    onChange={(e) => setNewConnection({...newConnection, database: e.target.value})}
                    placeholder="my_database"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="username" className="text-sm font-medium">Username</label>
                  <Input
                    id="username"
                    value={newConnection.username}
                    onChange={(e) => setNewConnection({...newConnection, username: e.target.value})}
                    placeholder="username"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">Password</label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={newConnection.password}
                    onChange={(e) => setNewConnection({...newConnection, password: e.target.value})}
                    placeholder="password"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <span className="text-sm text-muted-foreground">Hide</span>
                    ) : (
                      <span className="text-sm text-muted-foreground">Show</span>
                    )}
                  </button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <Database className="h-4 w-4 mr-2" />
                Save Connection
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {/* Connections list */}
      <div className="space-y-4">
        {connections.length > 0 ? (
          connections.map((conn) => (
            <Card key={conn.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {conn.name}
                      <Badge variant="outline" className="flex items-center gap-1">
                        {getDbTypeIcon(conn.type)}
                        {conn.status === 'active' && (
                          <span className="text-xs text-green-600">Active</span>
                        )}
                        {conn.status === 'error' && (
                          <span className="text-xs text-red-600">Error</span>
                        )}
                        {conn.status === 'inactive' && (
                          <span className="text-xs text-yellow-600">Inactive</span>
                        )}
                      </Badge>
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-muted-foreground">{conn.host}:{conn.port}</span>
                      <span className="text-sm text-muted-foreground">/ {conn.database}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleTestConnection(conn.id)}
                      disabled={isTesting === conn.id}
                    >
                      {isTesting === conn.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ExternalLink className="h-4 w-4" />
                      )}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleRemoveConnection(conn.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <div>
                    <span>Created: {new Date(conn.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center">
                    {getStatusIcon(conn.status)}
                    {conn.lastConnected && (
                      <span className="ml-1">Last connected: {new Date(conn.lastConnected).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <div className="text-xs text-muted-foreground">
                  Connected as: <span className="font-mono">{conn.username}</span>
                </div>
              </CardFooter>
            </Card>
          ))
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>No External Databases</CardTitle>
              <CardDescription>
                Connect your own database to enhance Cloud Puzzles with your data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Add a connection to PostgreSQL, MySQL, or MongoDB to integrate your data with Cloud Puzzles's AI tools.
              </p>
              <Button onClick={() => setIsAdding(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Database
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Info section */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="font-medium flex items-center gap-2">
          <Database className="h-5 w-5 text-blue-600" />
          About External Database Connections
        </h3>
        <p className="text-sm text-muted-foreground mt-2">
          Connect your own databases to Cloud Puzzles to enhance your AI tools with your private data.
          This allows for advanced RAG (Retrieval Augmented Generation) capabilities, 
          custom knowledge bases built from your data, and personalized AI models trained on your information.
        </p>
      </div>
    </div>
  );
}