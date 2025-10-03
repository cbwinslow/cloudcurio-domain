import { supabase } from '@/lib/supabase/client';
import { createClient } from '@/lib/supabase/server';

// Type definitions
type ResearchEmbedding = {
  id: string;
  user_id: string;
  content_id: string;
  content_type: string;
  content: string;
  embedding: number[];
  created_at: string;
};

type KnowledgeEmbedding = {
  id: string;
  knowledge_item_id: string;
  content: string;
  embedding: number[];
  created_at: string;
};

// Service functions for vector database operations
export class VectorDBService {
  // Search in research embeddings
  static async searchResearchEmbeddings(userId: string, queryEmbedding: number[], limit: number = 5): Promise<ResearchEmbedding[]> {
    const { data, error } = await supabase
      .rpc('match_research_embeddings', {
        query_embedding: JSON.stringify(queryEmbedding),
        match_count: limit,
        user_id: userId
      });

    if (error) {
      console.error('Error searching research embeddings:', error);
      throw error;
    }

    return data as ResearchEmbedding[];
  }

  // Search in knowledge embeddings
  static async searchKnowledgeEmbeddings(userId: string, queryEmbedding: number[], limit: number = 5): Promise<KnowledgeEmbedding[]> {
    // This would require a join with knowledge_items to get user context
    const { data, error } = await supabase
      .from('knowledge_embeddings')
      .select(`
        id,
        knowledge_item_id,
        content,
        created_at,
        knowledge_items (user_id)
      `)
      .filter('knowledge_items.user_id', 'eq', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error searching knowledge embeddings:', error);
      throw error;
    }

    // Note: In a real implementation, we would use a proper vector similarity search
    // that compares the query embedding with stored embeddings
    return data as any as KnowledgeEmbedding[];
  }

  // Save research embedding
  static async saveResearchEmbedding(
    userId: string,
    contentId: string,
    contentType: string,
    content: string,
    embedding: number[]
  ): Promise<ResearchEmbedding | null> {
    const { data, error } = await supabase
      .from('research_embeddings')
      .insert([{
        user_id: userId,
        content_id: contentId,
        content_type: contentType,
        content,
        embedding
      }])
      .select()
      .single();

    if (error) {
      console.error('Error saving research embedding:', error);
      throw error;
    }

    return data as ResearchEmbedding;
  }

  // Save knowledge embedding
  static async saveKnowledgeEmbedding(
    knowledgeItemId: string,
    content: string,
    embedding: number[]
  ): Promise<KnowledgeEmbedding | null> {
    const { data, error } = await supabase
      .from('knowledge_embeddings')
      .insert([{
        knowledge_item_id: knowledgeItemId,
        content,
        embedding
      }])
      .select()
      .single();

    if (error) {
      console.error('Error saving knowledge embedding:', error);
      throw error;
    }

    return data as KnowledgeEmbedding;
  }

  // Get research embeddings by user and content type
  static async getResearchEmbeddingsByType(
    userId: string,
    contentType: string,
    limit: number = 10
  ): Promise<ResearchEmbedding[]> {
    const { data, error } = await supabase
      .from('research_embeddings')
      .select('*')
      .eq('user_id', userId)
      .eq('content_type', contentType)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error getting research embeddings:', error);
      throw error;
    }

    return data as ResearchEmbedding[];
  }

  // Delete research embedding
  static async deleteResearchEmbedding(embeddingId: string, userId: string): Promise<void> {
    const { error } = await supabase
      .from('research_embeddings')
      .delete()
      .eq('id', embeddingId)
      .eq('user_id', userId);

    if (error) {
      console.error('Error deleting research embedding:', error);
      throw error;
    }
  }
}

// Example RPC function for vector similarity search (to be run in Supabase)
export const createVectorSearchFunction = `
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
AS $$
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
    ($2 IS NULL OR user_id = $2)
  ORDER BY research_embeddings.embedding <=> query_embedding
  LIMIT COALESCE(match_count, 25);
END;
$$;
`;