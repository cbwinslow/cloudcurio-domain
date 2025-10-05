import { NextRequest } from 'next/server';
import { RAGService } from '@/lib/rag/service';
import { createClient } from '@supabase/supabase-js';
import { OpenAIApi, Configuration } from 'openai';

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Initialize OpenAI client
const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

export async function POST(request: NextRequest) {
  try {
    const { query, userId, maxResults = 5 } = await request.json();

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

    // Perform RAG search
    const searchResults = await RAGService.search(query, userId, maxResults);
    
    // Format the context from search results
    const context = RAGService.formatContext(searchResults);

    // Create a prompt combining the user query and retrieved context
    const prompt = `You are an AI assistant for Cloud Puzzles, an AI-powered research and content platform.
    
    Context information:
    ${context || 'No relevant context found'}
    
    User query: ${query}
    
    Based on the context provided (or general knowledge if no context is available), provide a helpful response about Cloud Puzzles's features, how to use the platform, or information related to the user's query. Keep your response concise and relevant.`;

    // Get response from OpenAI
    const response = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 500,
    });

    const aiResponse = response.data.choices[0].message?.content || 'No response generated';

    return new Response(
      JSON.stringify({
        response: aiResponse,
        sources: searchResults.map(r => ({
          id: r.id,
          type: r.type,
          title: r.title || r.blog_post_id || r.knowledge_item_id,
          similarity: r.similarity
        }))
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('RAG API error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error', 
        details: process.env.NODE_ENV === 'development' ? error.message : undefined 
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');
  const userId = searchParams.get('userId');
  const maxResults = searchParams.get('maxResults') || '5';

  if (!query || !userId) {
    return new Response(
      JSON.stringify({ error: 'Query and userId are required' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const searchResults = await RAGService.search(query, userId, parseInt(maxResults));
    
    return new Response(
      JSON.stringify(searchResults),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('RAG API GET error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}