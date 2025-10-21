import { supabase } from '../lib/supabase';

export interface BudgetSplit {
  flights: number;
  stay: number;
  food: number;
  activities: number;
}

export interface BudgetAnalysis {
  feasibility_score: number;
  is_feasible: boolean;
  confidence_score: number;
  recommendations: string[];
}

export interface MarketRate {
  category: string;
  region: string;
  min_rate: number;
  avg_rate: number;
  max_rate: number;
}

export interface PlanOption {
  id: string;
  option_type: 'increase_budget' | 'shorten_stay' | 'shift_dates' | 'downgrade_category' | 'sponsor_offset';
  description: string;
  budget_impact: number;
  feasibility_impact: number;
  quality_impact: number;
  priority_score: number;
  suggested_budget?: number;
  suggested_nights?: number;
}

export class BudgetEngine {
  static calculateSplit(
    totalBudget: number,
    flightsPct: number = 45,
    stayPct: number = 30,
    foodPct: number = 15,
    activitiesPct: number = 10
  ): BudgetSplit {
    return {
      flights: Math.round((totalBudget * (flightsPct / 100)) * 100) / 100,
      stay: Math.round((totalBudget * (stayPct / 100)) * 100) / 100,
      food: Math.round((totalBudget * (foodPct / 100)) * 100) / 100,
      activities: Math.round((totalBudget * (activitiesPct / 100)) * 100) / 100
    };
  }

  static async analyzeBudgetFeasibility(
    budgetProfileId: string
  ): Promise<BudgetAnalysis> {
    const { data, error } = await supabase.rpc('analyze_budget_feasibility', {
      p_budget_profile_id: budgetProfileId
    });

    if (error) {
      console.error('Budget analysis error:', error);
      return {
        feasibility_score: 0.5,
        is_feasible: true,
        confidence_score: 0.5,
        recommendations: ['Unable to analyze budget at this time']
      };
    }

    return data;
  }

  static async getMarketRates(
    category: string,
    region: string = 'north_america',
    season: string = 'summer'
  ): Promise<MarketRate | null> {
    const { data, error } = await supabase
      .from('seasonal_market_rates')
      .select('*')
      .eq('category', category)
      .eq('region', region)
      .eq('season', season)
      .single();

    if (error) return null;
    return data;
  }

  static async getHistoricalSpend(userId: string): Promise<number> {
    const { data } = await supabase
      .from('seasonal_loop_memories')
      .select('content_data')
      .eq('user_id', userId)
      .eq('memory_type', 'interaction')
      .order('created_at', { ascending: false })
      .limit(10);

    if (!data || data.length === 0) return 0;

    const spends = data
      .filter(m => m.content_data?.budget)
      .map(m => m.content_data.budget);

    if (spends.length === 0) return 0;

    return spends.reduce((a, b) => a + b, 0) / spends.length;
  }

  static async getCouponsAndLoyalty(userId: string): Promise<any[]> {
    const { data, error } = await supabase
      .from('seasonal_loyalty_coupons')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'active')
      .order('value', { ascending: false });

    if (error) return [];
    return data || [];
  }

  static async generatePlanOptions(
    budgetProfileId: string,
    currentBudget: number,
    nights: number,
    partySize: number
  ): Promise<PlanOption[]> {
    const options: PlanOption[] = [];

    const increaseBudget = {
      option_type: 'increase_budget' as const,
      description: `Increase budget by 20% to $${Math.round(currentBudget * 1.2)}`,
      budget_impact: currentBudget * 0.2,
      feasibility_impact: 0.30,
      quality_impact: 0.25,
      priority_score: 0.85,
      suggested_budget: Math.round(currentBudget * 1.2)
    };

    const shortenStay = nights > 3 ? {
      option_type: 'shorten_stay' as const,
      description: `Reduce stay from ${nights} to ${nights - 2} nights`,
      budget_impact: -(currentBudget * 0.20),
      feasibility_impact: 0.25,
      quality_impact: -0.15,
      priority_score: 0.70,
      suggested_nights: nights - 2
    } : null;

    const shiftDates = {
      option_type: 'shift_dates' as const,
      description: 'Shift to off-peak dates (20-30% savings)',
      budget_impact: -(currentBudget * 0.25),
      feasibility_impact: 0.35,
      quality_impact: -0.05,
      priority_score: 0.90
    };

    const downgradeCategory = {
      option_type: 'downgrade_category' as const,
      description: 'Choose budget accommodations (save 25-40%)',
      budget_impact: -(currentBudget * 0.30),
      feasibility_impact: 0.40,
      quality_impact: -0.20,
      priority_score: 0.75
    };

    const sponsorOffset = {
      option_type: 'sponsor_offset' as const,
      description: 'Apply brand offers and loyalty points',
      budget_impact: -(currentBudget * 0.15),
      feasibility_impact: 0.20,
      quality_impact: 0.05,
      priority_score: 0.95
    };

    options.push(increaseBudget);
    if (shortenStay) options.push(shortenStay);
    options.push(shiftDates, downgradeCategory, sponsorOffset);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return options;

    for (const option of options) {
      await supabase.from('seasonal_plan_options').insert({
        budget_profile_id: budgetProfileId,
        user_id: user.id,
        ...option,
        id: undefined
      });
    }

    return options.sort((a, b) => b.priority_score - a.priority_score);
  }

  static calculateConfidenceScore(
    budget: number,
    marketRates: MarketRate[],
    historicalSpend: number,
    partySize: number
  ): number {
    let score = 0.5;

    const totalMarketAvg = marketRates.reduce((sum, rate) => sum + rate.avg_rate, 0);
    const budgetPerPerson = budget / partySize;

    if (budgetPerPerson >= totalMarketAvg * 1.5) score = 0.95;
    else if (budgetPerPerson >= totalMarketAvg * 1.2) score = 0.85;
    else if (budgetPerPerson >= totalMarketAvg) score = 0.75;
    else if (budgetPerPerson >= totalMarketAvg * 0.8) score = 0.60;
    else if (budgetPerPerson >= totalMarketAvg * 0.6) score = 0.45;
    else score = 0.30;

    if (historicalSpend > 0) {
      const historicalDiff = Math.abs(budget - historicalSpend) / historicalSpend;
      if (historicalDiff < 0.2) score += 0.05;
    }

    return Math.min(1.0, Math.max(0.0, score));
  }

  static async saveBudgetProfile(
    userId: string,
    planContextId: string,
    budget: number,
    budgetType: 'total' | 'per_person',
    splits: { flights: number; stay: number; food: number; activities: number }
  ) {
    const { data, error } = await supabase
      .from('seasonal_budget_profiles')
      .insert({
        user_id: userId,
        plan_context_id: planContextId,
        total_budget: budget,
        budget_type: budgetType,
        flights_percentage: splits.flights,
        stay_percentage: splits.stay,
        food_percentage: splits.food,
        activities_percentage: splits.activities
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async saveHardConstraints(
    userId: string,
    planContextId: string,
    constraints: any
  ) {
    const { data, error } = await supabase
      .from('seasonal_hard_constraints')
      .insert({
        user_id: userId,
        plan_context_id: planContextId,
        ...constraints
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async saveTradeoffs(
    userId: string,
    planContextId: string,
    tradeoffs: any
  ) {
    const { data, error } = await supabase
      .from('seasonal_tradeoff_preferences')
      .insert({
        user_id: userId,
        plan_context_id: planContextId,
        ...tradeoffs
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }
}
