/*
  # Budget & Constraints System

  1. Budget Management
    - Total budget or per-person
    - Smart split suggestions (Flights 45%, Stay 30%, Food 15%, Activities 10%)
    - Historical spend analysis via LOOP
    - Market rate integration
    - Coupon/loyalty tracking

  2. Hard Constraints
    - Accessible room, no overnight flights, stroller-friendly
    - Refundable only, brand preferences/avoidances
    - Binary requirements (must have / must not have)

  3. Trade-off Sliders
    - Comfort ↔ Price
    - Spontaneity ↔ Pre-booked

  4. Budget Engine
    - Feasibility checking
    - Confidence scoring
    - Alternative plan generation
    - Target ranges per category

  5. Plan Options (when infeasible)
    - Increase budget
    - Shorten stay
    - Shift dates
    - Downgrade category
    - Sponsor offset (brand offers)

  6. Security
    - RLS on all tables
    - User-owned data
*/

-- Budget Profiles
CREATE TABLE IF NOT EXISTS seasonal_budget_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_context_id uuid REFERENCES seasonal_plan_contexts(id) ON DELETE CASCADE,
  total_budget decimal(10,2) NOT NULL,
  budget_type text DEFAULT 'total' CHECK (budget_type IN ('total', 'per_person')),
  currency text DEFAULT 'USD',

  -- Smart Split Percentages (should sum to 100)
  flights_percentage decimal(5,2) DEFAULT 45.0,
  stay_percentage decimal(5,2) DEFAULT 30.0,
  food_percentage decimal(5,2) DEFAULT 15.0,
  activities_percentage decimal(5,2) DEFAULT 10.0,

  -- Calculated Amounts (auto-computed)
  flights_budget decimal(10,2),
  stay_budget decimal(10,2),
  food_budget decimal(10,2),
  activities_budget decimal(10,2),

  -- AI Confidence & Feasibility
  feasibility_score decimal(3,2) DEFAULT 0,
  confidence_score decimal(3,2) DEFAULT 0,
  is_feasible boolean DEFAULT true,

  -- LOOP Historical Analysis
  historical_spend_avg decimal(10,2),
  market_rate_comparison decimal(3,2),

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_budget_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own budget profiles"
  ON seasonal_budget_profiles FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Hard Constraints
CREATE TABLE IF NOT EXISTS seasonal_hard_constraints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_context_id uuid REFERENCES seasonal_plan_contexts(id) ON DELETE CASCADE,

  -- Accessibility & Mobility
  accessible_room boolean DEFAULT false,
  elevator_required boolean DEFAULT false,
  wheelchair_accessible boolean DEFAULT false,
  stroller_friendly boolean DEFAULT false,
  ground_floor_only boolean DEFAULT false,

  -- Travel Constraints
  no_overnight_flights boolean DEFAULT false,
  direct_flights_only boolean DEFAULT false,
  max_flight_hours integer,
  no_red_eye_flights boolean DEFAULT false,

  -- Booking Constraints
  refundable_only boolean DEFAULT false,
  free_cancellation boolean DEFAULT false,
  pay_at_property boolean DEFAULT false,
  instant_confirmation boolean DEFAULT false,

  -- Dietary & Special Needs
  kosher_required boolean DEFAULT false,
  halal_required boolean DEFAULT false,
  vegan_required boolean DEFAULT false,
  allergy_accommodations text[],

  -- Brand Preferences
  preferred_airlines text[],
  avoid_airlines text[],
  preferred_hotel_chains text[],
  avoid_hotel_chains text[],
  preferred_rental_companies text[],
  avoid_rental_companies text[],

  -- Additional Constraints
  pet_friendly boolean DEFAULT false,
  smoking_allowed boolean DEFAULT false,
  family_rooms_only boolean DEFAULT false,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_hard_constraints ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own hard constraints"
  ON seasonal_hard_constraints FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Trade-off Preferences
CREATE TABLE IF NOT EXISTS seasonal_tradeoff_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_context_id uuid REFERENCES seasonal_plan_contexts(id) ON DELETE CASCADE,

  -- Comfort vs Price (0 = max price savings, 1 = max comfort)
  comfort_vs_price decimal(3,2) DEFAULT 0.5 CHECK (comfort_vs_price BETWEEN 0 AND 1),

  -- Spontaneity vs Pre-booked (0 = all pre-booked, 1 = max flexibility)
  spontaneity_vs_prebooked decimal(3,2) DEFAULT 0.5 CHECK (spontaneity_vs_prebooked BETWEEN 0 AND 1),

  -- Additional Trade-offs
  speed_vs_cost decimal(3,2) DEFAULT 0.5 CHECK (speed_vs_cost BETWEEN 0 AND 1),
  adventure_vs_relaxation decimal(3,2) DEFAULT 0.5 CHECK (adventure_vs_relaxation BETWEEN 0 AND 1),

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_tradeoff_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own tradeoff preferences"
  ON seasonal_tradeoff_preferences FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Budget Feasibility Analysis
CREATE TABLE IF NOT EXISTS seasonal_budget_analysis (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  budget_profile_id uuid REFERENCES seasonal_budget_profiles(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,

  -- Category Analysis
  category text NOT NULL CHECK (category IN ('flights', 'stay', 'food', 'activities', 'overall')),
  target_amount decimal(10,2) NOT NULL,
  market_min decimal(10,2),
  market_avg decimal(10,2),
  market_max decimal(10,2),
  feasibility_status text CHECK (feasibility_status IN ('feasible', 'tight', 'infeasible')),
  confidence decimal(3,2),

  -- Historical Comparison
  user_historical_avg decimal(10,2),
  peer_historical_avg decimal(10,2),

  -- Recommendations
  recommended_amount decimal(10,2),
  savings_opportunities text[],

  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_budget_analysis ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own budget analysis"
  ON seasonal_budget_analysis FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Plan Options (when budget is infeasible)
CREATE TABLE IF NOT EXISTS seasonal_plan_options (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  budget_profile_id uuid REFERENCES seasonal_budget_profiles(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,

  option_type text NOT NULL CHECK (option_type IN ('increase_budget', 'shorten_stay', 'shift_dates', 'downgrade_category', 'sponsor_offset')),
  description text NOT NULL,

  -- Impact Analysis
  budget_impact decimal(10,2),
  feasibility_impact decimal(3,2),
  quality_impact decimal(3,2),

  -- Specific Changes
  suggested_budget decimal(10,2),
  suggested_nights integer,
  suggested_dates jsonb,
  category_downgrades jsonb,
  sponsor_offer_id uuid,

  -- Prioritization
  priority_score decimal(3,2),
  user_selected boolean DEFAULT false,

  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_plan_options ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own plan options"
  ON seasonal_plan_options FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can select plan options"
  ON seasonal_plan_options FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Loyalty & Coupons
CREATE TABLE IF NOT EXISTS seasonal_loyalty_coupons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,

  coupon_type text CHECK (coupon_type IN ('airline_miles', 'hotel_points', 'credit_card_rewards', 'promo_code', 'brand_offer')),
  provider text NOT NULL,
  value decimal(10,2),
  discount_percentage decimal(5,2),
  applicable_categories text[],

  expiry_date date,
  is_stackable boolean DEFAULT false,
  min_purchase_amount decimal(10,2),

  code text,
  status text DEFAULT 'active' CHECK (status IN ('active', 'used', 'expired')),

  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasonal_loyalty_coupons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own loyalty coupons"
  ON seasonal_loyalty_coupons FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Market Rate Cache (for fast lookups)
CREATE TABLE IF NOT EXISTS seasonal_market_rates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  region text NOT NULL,
  season text,

  min_rate decimal(10,2),
  avg_rate decimal(10,2),
  max_rate decimal(10,2),

  sample_size integer,
  last_updated timestamptz DEFAULT now(),

  UNIQUE(category, region, season)
);

ALTER TABLE seasonal_market_rates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view market rates"
  ON seasonal_market_rates FOR SELECT
  TO authenticated, anon
  USING (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_budget_profiles_user ON seasonal_budget_profiles(user_id, plan_context_id);
CREATE INDEX IF NOT EXISTS idx_hard_constraints_user ON seasonal_hard_constraints(user_id, plan_context_id);
CREATE INDEX IF NOT EXISTS idx_tradeoff_preferences_user ON seasonal_tradeoff_preferences(user_id, plan_context_id);
CREATE INDEX IF NOT EXISTS idx_budget_analysis_profile ON seasonal_budget_analysis(budget_profile_id, category);
CREATE INDEX IF NOT EXISTS idx_plan_options_profile ON seasonal_plan_options(budget_profile_id, priority_score DESC);
CREATE INDEX IF NOT EXISTS idx_loyalty_coupons_user ON seasonal_loyalty_coupons(user_id, status);
CREATE INDEX IF NOT EXISTS idx_market_rates_lookup ON seasonal_market_rates(category, region, season);

-- Function to calculate budget splits
CREATE OR REPLACE FUNCTION calculate_budget_splits(
  p_total_budget decimal,
  p_flights_pct decimal DEFAULT 45.0,
  p_stay_pct decimal DEFAULT 30.0,
  p_food_pct decimal DEFAULT 15.0,
  p_activities_pct decimal DEFAULT 10.0
)
RETURNS TABLE(
  flights decimal,
  stay decimal,
  food decimal,
  activities decimal
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY SELECT
    ROUND(p_total_budget * (p_flights_pct / 100.0), 2),
    ROUND(p_total_budget * (p_stay_pct / 100.0), 2),
    ROUND(p_total_budget * (p_food_pct / 100.0), 2),
    ROUND(p_total_budget * (p_activities_pct / 100.0), 2);
END;
$$;

-- Function to analyze budget feasibility
CREATE OR REPLACE FUNCTION analyze_budget_feasibility(
  p_budget_profile_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
AS $$
DECLARE
  v_budget_profile seasonal_budget_profiles;
  v_analysis jsonb;
  v_feasibility_score decimal;
BEGIN
  -- Get budget profile
  SELECT * INTO v_budget_profile
  FROM seasonal_budget_profiles
  WHERE id = p_budget_profile_id;

  -- Calculate feasibility (simplified - would use market rates in production)
  v_feasibility_score := CASE
    WHEN v_budget_profile.total_budget >= 5000 THEN 0.95
    WHEN v_budget_profile.total_budget >= 3000 THEN 0.80
    WHEN v_budget_profile.total_budget >= 1500 THEN 0.65
    WHEN v_budget_profile.total_budget >= 800 THEN 0.45
    ELSE 0.25
  END;

  -- Build analysis
  v_analysis := jsonb_build_object(
    'feasibility_score', v_feasibility_score,
    'is_feasible', v_feasibility_score >= 0.60,
    'confidence_score', v_feasibility_score,
    'recommendations', CASE
      WHEN v_feasibility_score < 0.60 THEN jsonb_build_array(
        'Consider increasing budget',
        'Look for off-peak dates',
        'Explore alternative accommodations'
      )
      ELSE jsonb_build_array(
        'Budget looks good',
        'Consider travel insurance'
      )
    END
  );

  -- Update budget profile
  UPDATE seasonal_budget_profiles
  SET
    feasibility_score = v_feasibility_score,
    confidence_score = v_feasibility_score,
    is_feasible = (v_feasibility_score >= 0.60),
    updated_at = now()
  WHERE id = p_budget_profile_id;

  RETURN v_analysis;
END;
$$;

-- Trigger to auto-calculate budget splits
CREATE OR REPLACE FUNCTION auto_calculate_budget_splits()
RETURNS trigger AS $$
BEGIN
  SELECT * INTO NEW.flights_budget, NEW.stay_budget, NEW.food_budget, NEW.activities_budget
  FROM calculate_budget_splits(
    NEW.total_budget,
    NEW.flights_percentage,
    NEW.stay_percentage,
    NEW.food_percentage,
    NEW.activities_percentage
  );

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_calculate_budget_splits ON seasonal_budget_profiles;
CREATE TRIGGER trigger_calculate_budget_splits
  BEFORE INSERT OR UPDATE OF total_budget, flights_percentage, stay_percentage, food_percentage, activities_percentage
  ON seasonal_budget_profiles
  FOR EACH ROW
  EXECUTE FUNCTION auto_calculate_budget_splits();

-- Insert sample market rates
INSERT INTO seasonal_market_rates (category, region, season, min_rate, avg_rate, max_rate, sample_size)
VALUES
  ('flights', 'north_america', 'summer', 300, 550, 1200, 1000),
  ('flights', 'europe', 'summer', 500, 850, 2000, 800),
  ('flights', 'asia', 'summer', 600, 1100, 2500, 600),
  ('stay', 'north_america', 'summer', 80, 180, 450, 2000),
  ('stay', 'europe', 'summer', 100, 220, 600, 1500),
  ('stay', 'asia', 'summer', 50, 150, 400, 1800),
  ('food', 'north_america', 'summer', 30, 60, 120, 3000),
  ('food', 'europe', 'summer', 35, 70, 140, 2500),
  ('food', 'asia', 'summer', 15, 40, 100, 3500),
  ('activities', 'north_america', 'summer', 20, 50, 200, 2000),
  ('activities', 'europe', 'summer', 25, 60, 250, 1800),
  ('activities', 'asia', 'summer', 10, 35, 150, 2200)
ON CONFLICT (category, region, season) DO NOTHING;
