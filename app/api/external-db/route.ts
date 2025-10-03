import { NextRequest } from 'next/server';
import { ExternalDBService } from '@/lib/db/external/service';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const { action, connectionId, userId, query, params } = await request.json();

    // Validate inputs
    if (!action || !connectionId || !userId) {
      return new Response(
        JSON.stringify({ error: 'Action, connectionId, and userId are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Verify user has access to this connection
    const { data: connection, error } = await supabase
      .from('external_dbs')
      .select('*')
      .eq('id', connectionId)
      .eq('user_id', userId)
      .single();

    if (error || !connection) {
      return new Response(
        JSON.stringify({ error: 'Invalid connection or unauthorized access' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    switch (action) {
      case 'test':
        const isConnectionValid = await ExternalDBService.testConnection(connectionId, userId);
        return new Response(
          JSON.stringify({ 
            success: isConnectionValid,
            message: isConnectionValid ? 'Connection successful' : 'Connection failed'
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      
      case 'query':
        if (!query) {
          return new Response(
            JSON.stringify({ error: 'Query is required for query action' }),
            { status: 400, headers: { 'Content-Type': 'application/json' } }
          );
        }
        
        try {
          const results = await ExternalDBService.executeQuery(connectionId, userId, query, params);
          return new Response(
            JSON.stringify({ results }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          );
        } catch (queryError: any) {
          return new Response(
            JSON.stringify({ 
              error: 'Query execution failed',
              details: process.env.NODE_ENV === 'development' ? queryError.message : undefined
            }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
          );
        }
      
      default:
        return new Response(
          JSON.stringify({ error: `Unsupported action: ${action}` }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
    }
  } catch (error: any) {
    console.error('External DB API error:', error);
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
  const connectionId = searchParams.get('connectionId');
  const userId = searchParams.get('userId');

  if (!connectionId || !userId) {
    return new Response(
      JSON.stringify({ error: 'ConnectionId and userId are required' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    // Verify user has access to this connection
    const { data: connection, error } = await supabase
      .from('external_dbs')
      .select('*')
      .eq('id', connectionId)
      .eq('user_id', userId)
      .single();

    if (error || !connection) {
      return new Response(
        JSON.stringify({ error: 'Invalid connection or unauthorized access' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Return connection details (without password)
    const { password, ...connectionDetails } = connection as any;
    return new Response(
      JSON.stringify(connectionDetails),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('External DB API GET error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}