export interface SeasonalBudgetProfile {
  total_budget: number;
  budget_type: 'total' | 'per_person';
  category_breakdown: {
    flights: number;
    accommodation: number;
    food: number;
    activities: number;
    transportation: number;
  };
}

export interface SeasonalPlanContext {
  id?: string;
  user_id?: string;
  collection_id?: string;
  party_profile?: any;
  date_window?: {
    start_date: string;
    end_date: string;
    flexibility_days?: number;
  };
  vibe_preferences?: any;
  combined_profile?: any;
  taste_ai_score?: number;
  personalization_complete?: boolean;
  session_id?: string;
}

export interface PARAOrchestratorInput {
  context: SeasonalPlanContext;
  budget: SeasonalBudgetProfile;
  constraints: any;
  preferences: any;
}

export interface PARACard {
  id: string;
  type: 'flights' | 'stay' | 'ground' | 'activities' | 'dining' | 'insurance' | 'wardrobe' | 'content_plan';
  dayNumber: number | null;
  title: string;
  description: string;
  estimatedCost: number;
  aiRankingScore: number;
  rationale: string;
  data: any;
  status: 'planned' | 'booked' | 'confirmed' | 'completed';
  rfpId?: string;
  hasOffers?: boolean;
}

export interface PARADay {
  dayNumber: number;
  date: string;
  title: string;
  cards: PARACard[];
  totalCost: number;
}

export interface PARAPlanCanvas {
  canvasId: string;
  title: string;
  days: PARADay[];
  allCards: PARACard[];
  totalEstimatedCost: number;
  feasibilityScore: number;
  rationaleMessages: PARAMessage[];
  tasteAIScores: any;
  trendMapData: any;
  familyGraphAdjustments: any;
}

export interface PARAMessage {
  id: string;
  type: 'suggestion' | 'explanation' | 'trade_off' | 'question' | 'answer';
  author: 'para_ai' | 'user' | 'system';
  content: string;
  reasoningData?: any;
  parentId?: string;
  cardId?: string;
  createdAt: Date;
}

export class PARAOrchestrator {
  /**
   * Main orchestration: Takes C0 + P + B → generates first viable draft
   */
  static async composePlan(input: PARAOrchestratorInput): Promise<PARAPlanCanvas> {
    const startTime = Date.now();

    const { context, budget, constraints, preferences } = input;

    // Extract key details
    const tripDuration = this.calculateTripDuration(context.date_window);
    const partySize = context.party_profile?.party_size || 1;
    const destination = context.party_profile?.destination || 'Unknown';

    // Generate day structure
    const days = this.generateDayStructure(tripDuration, context.date_window?.start_date);

    // Generate cards for each category
    const flightCards = await this.generateFlightCards(context, budget, 0);
    const stayCards = await this.generateStayCards(context, budget, tripDuration);
    const groundCards = await this.generateGroundCards(context, budget, tripDuration);
    const activityCards = await this.generateActivityCards(context, budget, tripDuration);
    const diningCards = await this.generateDiningCards(context, budget, tripDuration);
    const insuranceCards = await this.generateInsuranceCards(context, budget);
    const wardrobeCards = await this.generateWardrobeCards(context, tripDuration);
    const contentCards = await this.generateContentCards(context, tripDuration);

    // Combine all cards
    const allCards = [
      ...flightCards,
      ...stayCards,
      ...groundCards,
      ...activityCards,
      ...diningCards,
      ...insuranceCards,
      ...wardrobeCards,
      ...contentCards
    ];

    // Assign cards to days
    const daysWithCards = days.map(day => ({
      ...day,
      cards: allCards.filter(card => card.dayNumber === day.dayNumber),
      totalCost: allCards
        .filter(card => card.dayNumber === day.dayNumber)
        .reduce((sum, card) => sum + card.estimatedCost, 0)
    }));

    // Calculate total cost
    const totalEstimatedCost = allCards.reduce((sum, card) => sum + card.estimatedCost, 0);

    // Generate rationale messages
    const rationaleMessages = this.generateInitialRationale(
      context,
      budget,
      allCards,
      totalEstimatedCost
    );

    // Feasibility check
    const feasibilityScore = this.calculateFeasibility(
      totalEstimatedCost,
      budget.total_budget,
      constraints
    );

    const executionTime = Date.now() - startTime;

    const canvas: PARAPlanCanvas = {
      canvasId: `canvas-${Date.now()}`,
      title: `${destination} Trip - ${context.party_profile?.party_type || 'Solo'}`,
      days: daysWithCards,
      allCards,
      totalEstimatedCost,
      feasibilityScore,
      rationaleMessages,
      tasteAIScores: this.mockTasteAIScores(),
      trendMapData: this.mockTrendMapData(destination),
      familyGraphAdjustments: this.mockFamilyGraphAdjustments(context)
    };

    return canvas;
  }

  private static calculateTripDuration(dateWindow: any): number {
    if (!dateWindow?.start_date || !dateWindow?.end_date) return 7;

    const start = new Date(dateWindow.start_date);
    const end = new Date(dateWindow.end_date);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays || 7;
  }

  private static generateDayStructure(duration: number, startDate?: string): PARADay[] {
    const days: PARADay[] = [];
    const start = startDate ? new Date(startDate) : new Date();

    for (let i = 0; i < duration; i++) {
      const currentDate = new Date(start);
      currentDate.setDate(start.getDate() + i);

      days.push({
        dayNumber: i,
        date: currentDate.toISOString().split('T')[0],
        title: i === 0 ? 'Arrival Day' : i === duration - 1 ? 'Departure Day' : `Day ${i}`,
        cards: [],
        totalCost: 0
      });
    }

    return days;
  }

  private static async generateFlightCards(context: any, budget: any, dayNumber: number): Promise<PARACard[]> {
    const flightBudget = budget.category_breakdown?.flights || budget.total_budget * 0.45;

    return [{
      id: `flight-${Date.now()}`,
      type: 'flights',
      dayNumber: 0,
      title: 'Round-trip Flights',
      description: 'Direct flights, economy class',
      estimatedCost: flightBudget,
      aiRankingScore: 8.5,
      rationale: 'Direct flights save time and reduce travel fatigue. Price is within your budget for this category.',
      data: {
        departure: context.date_window?.start_date,
        return: context.date_window?.end_date,
        airline: 'TBD',
        class: 'economy',
        directFlight: true
      },
      status: 'planned'
    }];
  }

  private static async generateStayCards(context: any, budget: any, duration: number): Promise<PARACard[]> {
    const stayBudget = budget.category_breakdown?.accommodation || budget.total_budget * 0.30;
    const perNight = stayBudget / duration;

    return [{
      id: `stay-${Date.now()}`,
      type: 'stay',
      dayNumber: null,
      title: 'Hotel Accommodation',
      description: `${duration} nights in central location`,
      estimatedCost: stayBudget,
      aiRankingScore: 8.2,
      rationale: 'Central location provides easy access to main attractions. Mid-range hotel fits your budget.',
      data: {
        checkIn: context.date_window?.start_date,
        checkOut: context.date_window?.end_date,
        nights: duration,
        pricePerNight: perNight,
        hotelType: 'mid-range',
        location: 'city center'
      },
      status: 'planned'
    }];
  }

  private static async generateGroundCards(context: any, budget: any, duration: number): Promise<PARACard[]> {
    const groundBudget = budget.category_breakdown?.transportation || budget.total_budget * 0.10;

    return [{
      id: `ground-${Date.now()}`,
      type: 'ground',
      dayNumber: null,
      title: 'Local Transportation',
      description: 'Mix of taxi, metro, and walking',
      estimatedCost: groundBudget,
      aiRankingScore: 7.8,
      rationale: 'Flexible transport mix balances convenience and cost. Metro passes for main days, taxis for convenience.',
      data: {
        types: ['metro', 'taxi', 'walking'],
        passes: true,
        estimatedTrips: duration * 4
      },
      status: 'planned'
    }];
  }

  private static async generateActivityCards(context: any, budget: any, duration: number): Promise<PARACard[]> {
    const activityBudget = budget.category_breakdown?.activities || budget.total_budget * 0.15;
    const cards: PARACard[] = [];

    const activities = [
      { title: 'City Walking Tour', cost: activityBudget * 0.2, day: 1 },
      { title: 'Museum Visit', cost: activityBudget * 0.25, day: 2 },
      { title: 'Cultural Experience', cost: activityBudget * 0.35, day: 3 },
      { title: 'Local Market Tour', cost: activityBudget * 0.2, day: 4 }
    ];

    activities.forEach((activity, idx) => {
      if (activity.day < duration) {
        cards.push({
          id: `activity-${Date.now()}-${idx}`,
          type: 'activities',
          dayNumber: activity.day,
          title: activity.title,
          description: 'Curated based on your taste profile',
          estimatedCost: activity.cost,
          aiRankingScore: 8.0 + (idx * 0.1),
          rationale: 'Selected based on your interest in culture and local experiences.',
          data: {
            duration: '2-3 hours',
            bookingRequired: true,
            tasteMatch: 85 + idx
          },
          status: 'planned'
        });
      }
    });

    return cards;
  }

  private static async generateDiningCards(context: any, budget: any, duration: number): Promise<PARACard[]> {
    const diningBudget = budget.category_breakdown?.food || budget.total_budget * 0.15;
    const perDay = diningBudget / duration;

    const cards: PARACard[] = [];

    for (let day = 0; day < duration; day++) {
      cards.push({
        id: `dining-${Date.now()}-${day}`,
        type: 'dining',
        dayNumber: day,
        title: `Day ${day} Meals`,
        description: 'Mix of local eateries and markets',
        estimatedCost: perDay,
        aiRankingScore: 7.5,
        rationale: 'Balanced mix of authentic local food and comfortable dining.',
        data: {
          breakfast: perDay * 0.2,
          lunch: perDay * 0.35,
          dinner: perDay * 0.45,
          style: 'local + modern'
        },
        status: 'planned'
      });
    }

    return cards;
  }

  private static async generateInsuranceCards(context: any, budget: any): Promise<PARACard[]> {
    const insuranceCost = budget.total_budget * 0.05;

    return [{
      id: `insurance-${Date.now()}`,
      type: 'insurance',
      dayNumber: null,
      title: 'Travel Insurance',
      description: 'Comprehensive coverage',
      estimatedCost: insuranceCost,
      aiRankingScore: 9.0,
      rationale: 'Essential protection for medical, cancellation, and delays.',
      data: {
        coverage: ['medical', 'cancellation', 'delays', 'luggage'],
        provider: 'TBD'
      },
      status: 'planned'
    }];
  }

  private static async generateWardrobeCards(context: any, duration: number): Promise<PARACard[]> {
    return [{
      id: `wardrobe-${Date.now()}`,
      type: 'wardrobe',
      dayNumber: null,
      title: 'Packing Plan',
      description: `${duration} days of weather-appropriate outfits`,
      estimatedCost: 0,
      aiRankingScore: 8.0,
      rationale: 'Wardrobe AI will generate day-by-day outfit recommendations.',
      data: {
        days: duration,
        weatherConsideration: true,
        dressCodes: ['casual', 'smart-casual', 'evening']
      },
      status: 'planned'
    }];
  }

  private static async generateContentCards(context: any, duration: number): Promise<PARACard[]> {
    return [{
      id: `content-${Date.now()}`,
      type: 'content_plan',
      dayNumber: null,
      title: 'Content Creation Plan',
      description: 'POV moments and highlights to capture',
      estimatedCost: 0,
      aiRankingScore: 7.5,
      rationale: 'Pre-planned content moments help you capture and share your experience.',
      data: {
        povMoments: duration * 2,
        highlights: duration,
        bestTimes: ['golden hour', 'cultural moments']
      },
      status: 'planned'
    }];
  }

  private static generateInitialRationale(
    context: any,
    budget: any,
    cards: PARACard[],
    totalCost: number
  ): PARAMessage[] {
    const messages: PARAMessage[] = [];

    messages.push({
      id: `msg-welcome-${Date.now()}`,
      type: 'explanation',
      author: 'para_ai',
      content: `I've created your initial plan based on your preferences. Here's what I considered:

• Party: ${context.party_profile?.party_type || 'Solo traveler'}
• Budget: $${budget.total_budget} (${budget.budget_type})
• Duration: ${cards.filter(c => c.type === 'stay')[0]?.data?.nights || 'TBD'} nights
• Total Cost: $${totalCost.toFixed(2)}`,
      reasoningData: {
        inputs: { context, budget },
        methodology: 'taste_ai + budget_engine + trendmap'
      },
      createdAt: new Date()
    });

    if (totalCost > budget.total_budget) {
      messages.push({
        id: `msg-overbudget-${Date.now()}`,
        type: 'trade_off',
        author: 'para_ai',
        content: `Your plan is ${((totalCost / budget.total_budget - 1) * 100).toFixed(1)}% over budget. I can help by:

1. Switching to economy flights
2. Choosing mid-range vs luxury accommodation
3. Reducing number of paid activities
4. Adjusting dining budget

Which would you prefer?`,
        reasoningData: {
          overBudgetBy: totalCost - budget.total_budget,
          suggestedAdjustments: ['flights', 'accommodation', 'activities']
        },
        createdAt: new Date()
      });
    }

    return messages;
  }

  private static calculateFeasibility(
    totalCost: number,
    budget: number,
    constraints: any
  ): number {
    let score = 100;

    const budgetRatio = totalCost / budget;
    if (budgetRatio > 1.2) score -= 30;
    else if (budgetRatio > 1.1) score -= 20;
    else if (budgetRatio > 1.0) score -= 10;

    return Math.max(0, score);
  }

  private static mockTasteAIScores(): any {
    return {
      culturalFit: 8.5,
      styleMatch: 8.2,
      experienceAlignment: 8.8,
      valueScore: 7.9
    };
  }

  private static mockTrendMapData(destination: string): any {
    return {
      destination,
      trendingSpots: [
        { name: 'Historic Quarter', trendScore: 9.2 },
        { name: 'Local Markets', trendScore: 8.7 },
        { name: 'Rooftop Cafes', trendScore: 8.5 }
      ],
      seasonalEvents: [
        { name: 'Summer Festival', date: 'TBD' }
      ]
    };
  }

  private static mockFamilyGraphAdjustments(context: any): any {
    const hasKids = context.party_profile?.party_type?.includes('family');

    if (!hasKids) return { adjustments: 'none' };

    return {
      adjustments: 'kid-friendly',
      changes: [
        'Added family-friendly activities',
        'Selected hotel with pool',
        'Adjusted dining to casual options'
      ]
    };
  }
}
