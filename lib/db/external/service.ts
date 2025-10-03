import { createClient } from '@supabase/supabase-js';
import { 
  ExternalDBConfig, 
  DatabaseProviderFactory,
  DatabaseProvider
} from './providers';

// Service for managing external database connections
export class ExternalDBService {
  private static supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // Save external database connection
  static async saveConnection(userId: string, config: Omit<ExternalDBConfig, 'id' | 'userId' | 'createdAt' | 'status'>): Promise<ExternalDBConfig | null> {
    // Note: In a real implementation, the password would be encrypted
    // before storing in the database
    
    const newConnection: ExternalDBConfig = {
      id: `extdb-${Date.now()}`,
      userId,
      name: config.name,
      type: config.type,
      connectionString: this.generateConnectionString(config),
      host: config.host,
      port: config.port,
      database: config.database,
      username: config.username,
      password: config.password, // In real implementation, this should be encrypted
      ssl: config.ssl,
      createdAt: new Date().toISOString(),
      status: 'active'
    };

    const { error } = await this.supabase
      .from('external_dbs')
      .insert([newConnection]);

    if (error) {
      console.error('Error saving external DB connection:', error);
      throw error;
    }

    return newConnection;
  }

  // Generate connection string based on database type
  private static generateConnectionString(config: Omit<ExternalDBConfig, 'id' | 'userId' | 'createdAt' | 'status'>): string {
    switch (config.type) {
      case 'postgresql':
        return `postgresql://${config.username}:${config.password}@${config.host}:${config.port}/${config.database}${config.ssl ? '?sslmode=require' : ''}`;
      case 'mysql':
        return `mysql://${config.username}:${config.password}@${config.host}:${config.port}/${config.database}`;
      case 'mongodb':
        return `mongodb://${config.username}:${config.password}@${config.host}:${config.port}/${config.database}`;
      default:
        throw new Error(`Unsupported database type: ${config.type}`);
    }
  }

  // Validate connection to external database using the appropriate provider
  static async validateConnection(config: ExternalDBConfig): Promise<boolean> {
    try {
      const provider: DatabaseProvider = DatabaseProviderFactory.getProvider(config.type);
      return await provider.validateConnection(config);
    } catch (error) {
      console.error('Error validating external DB connection:', error);
      return false;
    }
  }

  // Get user's external databases
  static async getUserConnections(userId: string): Promise<ExternalDBConfig[]> {
    const { data, error } = await this.supabase
      .from('external_dbs')
      .select('*')
      .eq('user_id', userId);

    if (error) {
      console.error('Error fetching user external DB connections:', error);
      throw error;
    }

    return data as ExternalDBConfig[];
  }

  // Test external database connection
  static async testConnection(connectionId: string, userId: string): Promise<boolean> {
    const { data, error } = await this.supabase
      .from('external_dbs')
      .select('*')
      .eq('id', connectionId)
      .eq('user_id', userId)
      .single();

    if (error) {
      console.error('Error fetching connection to test:', error);
      return false;
    }

    const config = data as ExternalDBConfig;
    return await this.validateConnection(config);
  }

  // Update connection status
  static async updateConnectionStatus(connectionId: string, status: 'active' | 'inactive' | 'error'): Promise<void> {
    const { error } = await this.supabase
      .from('external_dbs')
      .update({ status, last_connected: new Date().toISOString() })
      .eq('id', connectionId);

    if (error) {
      console.error('Error updating connection status:', error);
      throw error;
    }
  }

  // Remove external database connection
  static async removeConnection(connectionId: string, userId: string): Promise<void> {
    const { error } = await this.supabase
      .from('external_dbs')
      .delete()
      .eq('id', connectionId)
      .eq('user_id', userId);

    if (error) {
      console.error('Error removing external DB connection:', error);
      throw error;
    }
  }

  // Execute query on external database
  static async executeQuery(connectionId: string, userId: string, query: string, params?: any[]): Promise<any[]> {
    // First, get the connection details
    const { data, error } = await this.supabase
      .from('external_dbs')
      .select('*')
      .eq('id', connectionId)
      .eq('user_id', userId)
      .single();

    if (error || !data) {
      console.error('Error fetching connection for query execution:', error);
      throw new Error('Connection not found or unauthorized');
    }

    const config = data as ExternalDBConfig;
    
    try {
      const provider: DatabaseProvider = DatabaseProviderFactory.getProvider(config.type);
      return await provider.executeQuery(config, query, params);
    } catch (error) {
      console.error('Error executing query on external database:', error);
      throw error;
    }
  }
}