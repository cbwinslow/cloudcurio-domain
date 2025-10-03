import { NextRequest } from 'next/server';
import { VectorDBService } from '@/lib/db/vector-service';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const { query, userId, searchType = 'all', limit = 5 } = await request.json();

    // Validate inputs
    if (!query || !userId) {
      return new Response(
        JSON.stringify({ error: 'Query and userId are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Verify user exists and has access
    const { data: user, error } = await supabase
      .from('users')
      .select('id')
      .eq('id', userId)
      .single();

    if (error || !user) {
      return new Response(
        JSON.stringify({ error: 'Invalid user' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Generate embedding for the query
    const queryEmbedding = await generateEmbedding(query);
    
    let results: any[] = [];
    
    switch (searchType) {
      case 'blog':
        results = await searchBlogEmbeddings(queryEmbedding, userId, limit);
        break;
      case 'research':
        results = await searchResearchEmbeddings(queryEmbedding, userId, limit);
        break;
      case 'knowledge':
        results = await searchKnowledgeEmbeddings(queryEmbedding, userId, limit);
        break;
      case 'all':
      default:
        // Search across all content types
        const [blogResults, researchResults, knowledgeResults] = await Promise.all([
          searchBlogEmbeddings(queryEmbedding, userId, limit),
          searchResearchEmbeddings(queryEmbedding, userId, limit),
          searchKnowledgeEmbeddings(queryEmbedding, userId, limit)
        ]);
        
        results = [
          ...blogResults.map(r => ({ ...r, type: 'blog' })),
          ...researchResults.map(r => ({ ...r, type: 'research' })),
          ...knowledgeResults.map(r => ({ ...r, type: 'knowledge' }))
        ];
        break;
    }
    
    // Sort by similarity score and return top results
    const sortedResults = results
      .sort((a, b) => (b.similarity || 0) - (a.similarity || 0))
      .slice(0, limit);

    return new Response(
      JSON.stringify(sortedResults),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Search API error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error', 
        details: process.env.NODE_ENV === 'development' ? error.message : undefined 
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

// Generate embedding using OpenAI
async function generateEmbedding(text: string): Promise<number[]> {
  // This is a simplified version - in a real implementation, you'd use an actual embedding service
  // For this example, we'll return a mock embedding
  // const response = await openai.createEmbedding({
  //   model: 'text-embedding-ada-002',
  //   input: text,
  // });
  // return response.data.data[0].embedding;

  // Mock implementation for demo purposes
  return Array(1536).fill(0).map(() => Math.random());
}

// Search blog embeddings
async function searchBlogEmbeddings(queryEmbedding: number[], userId: string, limit: number) {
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

// Search research embeddings
async function searchResearchEmbeddings(queryEmbedding: number[], userId: string, limit: number) {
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

// Search knowledge embeddings
async function searchKnowledgeEmbeddings(queryEmbedding: number[], userId: string, limit: number) {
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