import { createClient } from '@supabase/supabase-js';
import { Configuration, OpenAIApi } from 'openai';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// RAG Service for Retrieval-Augmented Generation
export class RAGService {
  // Search across blog posts, research content, and knowledge base
  static async search(query: string, userId: string, limit: number = 5): Promise<any[]> {
    // Generate embedding for the query
    const queryEmbedding = await this.generateEmbedding(query);
    
    // Search across multiple content types
    const [blogResults, researchResults, knowledgeResults] = await Promise.all([
      this.searchBlogPosts(queryEmbedding, userId, limit),
      this.searchResearchContent(queryEmbedding, userId, limit),
      this.searchKnowledgeBase(queryEmbedding, userId, limit)
    ]);
    
    // Combine and rank results
    const allResults = [
      ...blogResults.map(r => ({ ...r, type: 'blog' })),
      ...researchResults.map(r => ({ ...r, type: 'research' })),
      ...knowledgeResults.map(r => ({ ...r, type: 'knowledge' }))
    ];
    
    // Sort by similarity score and return top results
    return allResults
      .sort((a, b) => (b.similarity || 0) - (a.similarity || 0))
      .slice(0, limit);
  }
  
  // Search blog posts using vector similarity
  static async searchBlogPosts(queryEmbedding: number[], userId: string, limit: number) {
    const { data, error } = await supabase.rpc('match_blog_embeddings', {
      query_embedding: JSON.stringify(queryEmbedding),
      match_count: limit,
      user_id: userId
    });
    
    if (error) {
      console.error('Error searching blog embeddings:', error);
      return [];
    }
    
    return data || [];
  }
  
  // Search research content using vector similarity
  static async searchResearchContent(queryEmbedding: number[], userId: string, limit: number) {
    const { data, error } = await supabase.rpc('match_research_embeddings', {
      query_embedding: JSON.stringify(queryEmbedding),
      match_count: limit,
      user_id: userId
    });
    
    if (error) {
      console.error('Error searching research embeddings:', error);
      return [];
    }
    
    return data || [];
  }
  
  // Search knowledge base using vector similarity
  static async searchKnowledgeBase(queryEmbedding: number[], userId: string, limit: number) {
    const { data, error } = await supabase.rpc('match_knowledge_embeddings', {
      query_embedding: JSON.stringify(queryEmbedding),
      match_count: limit,
      user_id: userId
    });
    
    if (error) {
      console.error('Error searching knowledge embeddings:', error);
      return [];
    }
    
    return data || [];
  }
  
  // Generate embedding using OpenAI
  static async generateEmbedding(text: string): Promise<number[]> {
    // Note: In a real implementation, you'd use your preferred embedding provider
    // This is a placeholder that returns a mock embedding
    // For a real implementation with OpenAI:
    /*
    const openai = new OpenAIApi(new Configuration({
      apiKey: process.env.OPENAI_API_KEY,
    }));
    
    const response = await openai.createEmbedding({
      model: 'text-embedding-ada-002',
      input: text,
    });
    
    return response.data.data[0].embedding;
    */
    
    // For this example, we'll return a mock embedding
    return Array(1536).fill(0).map(() => Math.random());
  }
  
  // Format context for RAG
  static formatContext(results: any[]): string {
    return results.map((result, index) => 
      `[Context ${index + 1}]: ${result.content || result.snippet || result.title}`
    ).join('\n\n');
  }
  
  // Generate response with RAG
  static async generateResponse(query: string, userId: string): Promise<string> {
    try {
      // Search for relevant context
      const searchResults = await this.search(query, userId);
      
      // Format context
      const context = this.formatContext(searchResults);
      
      // Generate a prompt combining query and context
      const prompt = `You are an AI assistant for Cloud Puzzles, an AI-powered research and content generation platform.
      
      Context information:
      ${context || 'No relevant context found'}
      
      User query: ${query}
      
      Based on the context provided (or general knowledge if no context is available), provide a helpful response about Cloud Puzzles's features, how to use the platform, or information related to the user's query. Keep your response concise and relevant.`;
      
      // Note: In a real implementation, you would call an LLM API here using the user's API key
      // For this example, we'll return a mock response
      // For a real implementation with OpenAI:
      /*
      const openai = new OpenAIApi(new Configuration({
        apiKey: process.env.OPENAI_API_KEY,
      }));
      
      const response = await openai.createChatCompletion({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 500,
      });
      
      return response.data.choices[0].message?.content || 'No response generated';
      */
      
      // For this example, we'll return a mock response
      return `This is a simulated response based on your query: "${query}". In a real implementation, this would be generated by an AI model using the retrieved context from your blog posts, research content, and knowledge base.`;
    } catch (error) {
      console.error('Error generating RAG response:', error);
      return 'Sorry, I encountered an error processing your request. Please try again.';
    }
  }
}

// Example RPC function for vector similarity search (to be implemented in Supabase)
export const createBlogSearchFunction = `
CREATE OR REPLACE FUNCTION match_blog_embeddings (
  query_embedding vector(1536),
  match_count int DEFAULT null,
  user_id UUID DEFAULT null
)
RETURNS TABLE (
  id uuid,
  blog_post_id uuid,
  content text,
  similarity float
)
LANGUAGE plpgsql
AS $
BEGIN
  RETURN QUERY
  SELECT
    blog_embeddings.id,
    blog_embeddings.blog_post_id,
    blog_embeddings.content,
    (blog_embeddings.embedding <=> query_embedding) * -1 AS similarity
  FROM blog_embeddings
  JOIN blog_posts ON blog_embeddings.blog_post_id = blog_posts.id
  WHERE 
    ($2 IS NULL OR blog_posts.user_id = $2)
    AND blog_posts.status = 'published'
  ORDER BY blog_embeddings.embedding <=> query_embedding
  LIMIT COALESCE(match_count, 25);
END;
$;
`;

// Additional search functions
export const createResearchSearchFunction = `
CREATE OR REPLACE FUNCTION match_research_embeddings (
  query_embedding vector(1536),
  match_count int DEFAULT null,
  user_id UUID DEFAULT null
)
RETURNS TABLE (
  id uuid,
  content_id uuid,
  content_type text,
  content text,
  similarity float
)
LANGUAGE plpgsql
AS $
BEGIN
  RETURN QUERY
  SELECT
    research_embeddings.id,
    research_embeddings.content_id,
    research_embeddings.content_type,
    research_embeddings.content,
    (research_embeddings.embedding <=> query_embedding) * -1 AS similarity
  FROM research_embeddings
  WHERE 
    ($2 IS NULL OR research_embeddings.user_id = $2)
  ORDER BY research_embeddings.embedding <=> query_embedding
  LIMIT COALESCE(match_count, 25);
END;
$;
`;

export const createKnowledgeSearchFunction = `
CREATE OR REPLACE FUNCTION match_knowledge_embeddings (
  query_embedding vector(1536),
  match_count int DEFAULT null,
  user_id UUID DEFAULT null
)
RETURNS TABLE (
  id uuid,
  knowledge_item_id uuid,
  content text,
  similarity float
)
LANGUAGE plpgsql
AS $
BEGIN
  RETURN QUERY
  SELECT
    knowledge_embeddings.id,
    knowledge_embeddings.knowledge_item_id,
    knowledge_embeddings.content,
    (knowledge_embeddings.embedding <=> query_embedding) * -1 AS similarity
  FROM knowledge_embeddings
  JOIN knowledge_items ON knowledge_embeddings.knowledge_item_id = knowledge_items.id
  WHERE 
    ($2 IS NULL OR knowledge_items.user_id = $2)
  ORDER BY knowledge_embeddings.embedding <=> query_embedding
  LIMIT COALESCE(match_count, 25);
END;
$;
`;