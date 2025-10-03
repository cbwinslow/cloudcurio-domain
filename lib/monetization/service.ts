import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Monetization service to handle API key management and usage tracking
export class MonetizationService {
  // Calculate platform fee based on provider and usage
  static calculatePlatformFee(provider: string, baseCost: number): number {
    const markups: Record<string, number> = {
      'openai': 0.20, // 20% markup
      'anthropic': 0.25, // 25% markup
      'google': 0.15, // 15% markup
      'openrouter': 0.30, // 30% markup
      'custom': 0.30, // 30% markup for custom providers
    };

    const markup = markups[provider] || 0.30; // Default to 30% if provider not found
    return baseCost * markup;
  }

  // Record API usage for billing purposes
  static async recordUsage(userId: string, provider: string, service: string, cost: number, tokens: number) {
    const platformFee = this.calculatePlatformFee(provider, cost);
    const totalCost = cost + platformFee;

    const { error } = await supabase
      .from('api_usage')
      .insert([{
        user_id: userId,
        provider,
        service,
        base_cost: cost,
        platform_fee: platformFee,
        total_cost: totalCost,
        tokens_used: tokens,
        usage_date: new Date().toISOString()
      }]);

    if (error) {
      console.error('Error recording API usage:', error);
      throw error;
    }

    return { baseCost: cost, platformFee, totalCost };
  }

  // Get user's API key for a specific provider
  static async getUserApiKey(userId: string, provider: string): Promise<string | null> {
    const { data, error } = await supabase
      .from('user_api_keys')
      .select('encrypted_key')
      .eq('user_id', userId)
      .eq('provider', provider)
      .maybeSingle();

    if (error) {
      console.error('Error fetching user API key:', error);
      return null;
    }

    // In a real implementation, we would decrypt the API key here
    return data?.encrypted_key || null;
  }

  // Validate if user has API key for provider
  static async hasApiKey(userId: string, provider: string): Promise<boolean> {
    const key = await this.getUserApiKey(userId, provider);
    return !!key;
  }

  // Get usage summary for a user
  static async getUserUsage(userId: string, period: 'day' | 'week' | 'month' = 'month') {
    const { data, error } = await supabase
      .from('api_usage')
      .select('provider, service, base_cost, platform_fee, total_cost, tokens_used, usage_date')
      .eq('user_id', userId)
      .gte('usage_date', this.getStartDate(period))
      .order('usage_date', { ascending: false });

    if (error) {
      console.error('Error fetching user usage:', error);
      throw error;
    }

    const totalBaseCost = data.reduce((sum, item) => sum + item.base_cost, 0);
    const totalPlatformFee = data.reduce((sum, item) => sum + item.platform_fee, 0);
    const totalCost = data.reduce((sum, item) => sum + item.total_cost, 0);
    const totalTokens = data.reduce((sum, item) => sum + item.tokens_used, 0);

    return {
      usage: data,
      summary: {
        totalBaseCost,
        totalPlatformFee,
        totalCost,
        totalTokens,
        count: data.length
      }
    };
  }

  private static getStartDate(period: 'day' | 'week' | 'month'): string {
    const now = new Date();
    let start: Date;

    switch (period) {
      case 'day':
        start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case 'week':
        const dayOfWeek = now.getDay();
        const startOfWeek = now.getDate() - dayOfWeek;
        start = new Date(now.getFullYear(), now.getMonth(), startOfWeek);
        break;
      case 'month':
        start = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      default:
        start = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    return start.toISOString();
  }
}

// Example usage tracking function for AI services
export const trackAIServiceUsage = async (
  userId: string,
  provider: string,
  service: string,
  inputTokens: number,
  outputTokens: number,
  baseCost: number
) => {
  // Calculate costs based on token usage
  const cost = baseCost; // Simplified - in reality, cost depends on tokens used
  
  return await MonetizationService.recordUsage(userId, provider, service, cost, inputTokens + outputTokens);
};