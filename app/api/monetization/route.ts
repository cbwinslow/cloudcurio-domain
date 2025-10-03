import { NextRequest } from 'next/server';
import { MonetizationService } from '@/lib/monetization/service';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const period = searchParams.get('period') as 'day' | 'week' | 'month' || 'month';
  const provider = searchParams.get('provider');

  if (!userId) {
    return new Response(
      JSON.stringify({ error: 'UserId is required' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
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

    // Get usage data
    if (period === 'stats') {
      const stats = await MonetizationService.getUserUsageStats(userId);
      return new Response(
        JSON.stringify(stats),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    } else {
      const usage = await MonetizationService.getUserUsage(userId, period, provider || undefined);
      return new Response(
        JSON.stringify(usage),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }
  } catch (error: any) {
    console.error('Monetization API error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error', 
        details: process.env.NODE_ENV === 'development' ? error.message : undefined 
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, provider, service, baseCost, tokensUsed, metadata } = await request.json();

    if (!userId || !provider || !service || baseCost === undefined || tokensUsed === undefined) {
      return new Response(
        JSON.stringify({ error: 'userId, provider, service, baseCost, and tokensUsed are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Verify user exists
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

    // Record the usage
    const result = await MonetizationService.recordUsage(userId, provider, service, baseCost, tokensUsed, metadata);

    return new Response(
      JSON.stringify(result),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Monetization API POST error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error', 
        details: process.env.NODE_ENV === 'development' ? error.message : undefined 
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}