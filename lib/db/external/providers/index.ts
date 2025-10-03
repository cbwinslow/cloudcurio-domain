import { Pool } from 'pg';
import mysql from 'mysql2/promise';
import { MongoClient } from 'mongodb';

// Type definitions for external database connections
export type ExternalDBConfig = {
  id: string;
  userId: string;
  name: string;
  type: 'postgresql' | 'mysql' | 'mongodb';
  connectionString: string;
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
  ssl?: boolean;
  createdAt: string;
  lastConnected?: string;
  status: 'active' | 'inactive' | 'error';
};

// Interface for database provider implementations
export interface DatabaseProvider {
  validateConnection(config: ExternalDBConfig): Promise<boolean>;
  testConnection(config: ExternalDBConfig): Promise<boolean>;
  getConnection(config: ExternalDBConfig): Promise<any>;
  executeQuery(config: ExternalDBConfig, query: string, params?: any[]): Promise<any[]>;
}

// PostgreSQL provider implementation
export class PostgreSQLProvider implements DatabaseProvider {
  async validateConnection(config: ExternalDBConfig): Promise<boolean> {
    try {
      const pool = new Pool({
        host: config.host,
        port: config.port,
        database: config.database,
        user: config.username,
        password: config.password,
        ssl: config.ssl ? { rejectUnauthorized: false } : false
      });
      
      const client = await pool.connect();
      await client.query('SELECT 1');
      client.release();
      await pool.end();
      return true;
    } catch (error) {
      console.error('PostgreSQL validation error:', error);
      return false;
    }
  }

  async testConnection(config: ExternalDBConfig): Promise<boolean> {
    return this.validateConnection(config);
  }

  async getConnection(config: ExternalDBConfig) {
    return new Pool({
      host: config.host,
      port: config.port,
      database: config.database,
      user: config.username,
      password: config.password,
      ssl: config.ssl ? { rejectUnauthorized: false } : false
    });
  }

  async executeQuery(config: ExternalDBConfig, query: string, params?: any[]) {
    const pool = await this.getConnection(config);
    try {
      const result = await pool.query(query, params || []);
      return result.rows;
    } finally {
      await pool.end();
    }
  }
}

// MySQL provider implementation
export class MySQLProvider implements DatabaseProvider {
  async validateConnection(config: ExternalDBConfig): Promise<boolean> {
    try {
      const connection = await mysql.createConnection({
        host: config.host,
        port: config.port,
        database: config.database,
        user: config.username,
        password: config.password,
        ssl: config.ssl ? { rejectUnauthorized: false } : undefined
      });
      
      await connection.execute('SELECT 1');
      await connection.end();
      return true;
    } catch (error) {
      console.error('MySQL validation error:', error);
      return false;
    }
  }

  async testConnection(config: ExternalDBConfig): Promise<boolean> {
    return this.validateConnection(config);
  }

  async getConnection(config: ExternalDBConfig) {
    return mysql.createConnection({
      host: config.host,
      port: config.port,
      database: config.database,
      user: config.username,
      password: config.password,
      ssl: config.ssl ? { rejectUnauthorized: false } : undefined
    });
  }

  async executeQuery(config: ExternalDBConfig, query: string, params?: any[]) {
    const connection = await this.getConnection(config);
    try {
      const [results] = await connection.execute(query, params || []);
      return Array.isArray(results) ? results : [results];
    } finally {
      await connection.end();
    }
  }
}

// MongoDB provider implementation
export class MongoDBProvider implements DatabaseProvider {
  async validateConnection(config: ExternalDBConfig): Promise<boolean> {
    try {
      const client = new MongoClient(config.connectionString);
      await client.connect();
      await client.db().admin().ping();
      await client.close();
      return true;
    } catch (error) {
      console.error('MongoDB validation error:', error);
      return false;
    }
  }

  async testConnection(config: ExternalDBConfig): Promise<boolean> {
    return this.validateConnection(config);
  }

  async getConnection(config: ExternalDBConfig) {
    const client = new MongoClient(config.connectionString);
    await client.connect();
    return client;
  }

  async executeQuery(config: ExternalDBConfig, query: string, params?: any[]) {
    // For MongoDB, the query would be different
    // This is a simplified example - in reality, you'd need to parse the query
    const client = await this.getConnection(config);
    try {
      // This is a simplified implementation - in a real app, you'd need to properly
      // parse MongoDB queries from the string format
      const db = client.db();
      
      // For this example, we'll assume the query is a simple collection.find() operation
      // In a real implementation, you'd need to parse the query string properly
      const match = query.match(/collection\.(\w+)\.find\(\s*(\{.*\})\s*\)/);
      if (match) {
        const collectionName = match[1];
        const filter = JSON.parse(match[2]);
        const collection = db.collection(collectionName);
        const results = await collection.find(filter).toArray();
        return results;
      }
      
      throw new Error('Invalid MongoDB query format');
    } finally {
      await client.close();
    }
  }
}

// Factory to get the appropriate provider based on database type
export class DatabaseProviderFactory {
  static getProvider(dbType: string): DatabaseProvider {
    switch (dbType.toLowerCase()) {
      case 'postgresql':
      case 'postgres':
        return new PostgreSQLProvider();
      case 'mysql':
        return new MySQLProvider();
      case 'mongodb':
      case 'mongo':
        return new MongoDBProvider();
      default:
        throw new Error(`Unsupported database type: ${dbType}`);
    }
  }
}