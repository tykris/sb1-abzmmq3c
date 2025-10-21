/*
  # Clone Tree Memory Ancestry & Earnings Dashboard
  
  Complete genealogy visualization and earnings tracking for LOOP™.
  
  ## 1. Clone Tree Memory Ancestry Threads
  
  Visualize generational spread of content:
  
  ### New Tables
  - `loop_clone_tree_nodes`: Individual nodes in the tree
  - `loop_clone_tree_relationships`: Parent-child connections
  - `loop_ancestry_narrative_events`: Smart narration waypoints
  - `loop_regional_branches`: Geographic spread tracking
  
  ## 2. Memory Earnings Dashboard
  
  Detailed earnings breakdown per memory:
  
  ### New Tables
  - `loop_memory_earnings_detail`: Granular earnings data
  - `loop_earnings_by_memory`: Aggregated earnings per memory
  - `loop_remixer_contributions`: Who remixed and their impact
  - `loop_product_sales_tracking`: Affiliate and resale tracking
  
  ## Security
  - RLS enabled on all tables
  - Creator ownership verification
*/

-- ============================================
-- PART 1: CLONE TREE MEMORY ANCESTRY THREADS
-- ============================================

-- Clone Tree Nodes: Individual nodes in genealogy
CREATE TABLE IF NOT EXISTS loop_clone_tree_nodes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  node_id uuid NOT NULL UNIQUE,
  parent_node_id uuid,
  origin_content_id uuid NOT NULL,
  origin_creator_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  current_owner_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  
  -- Node Information
  node_type text NOT NULL CHECK (node_type IN (
    'origin', 'clone', 'remix', 'derivative', 'regional_variant'
  )),
  content_name text NOT NULL,
  creation_date timestamptz NOT NULL,
  
  -- Genealogy Position
  generation_level integer NOT NULL DEFAULT 0,
  branch_path uuid[] DEFAULT ARRAY[]::uuid[],
  sibling_order integer DEFAULT 0,
  
  -- Geographic Context
  creation_location text,
  creation_city text,
  creation_country text,
  geographic_coordinates jsonb,
  
  -- Performance Metrics
  clone_count integer DEFAULT 0,
  remix_count integer DEFAULT 0,
  view_count integer DEFAULT 0,
  earnings_generated decimal(12,2) DEFAULT 0.0,
  
  -- Face Pin Tracking
  face_pin_appearances integer DEFAULT 0,
  face_pin_events jsonb DEFAULT '[]'::jsonb,
  
  -- Visual Representation
  node_color text DEFAULT '#4F46E5',
  node_size text DEFAULT 'medium' CHECK (node_size IN ('small', 'medium', 'large', 'xl')),
  thumbnail_url text,
  
  -- Metadata
  node_metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_clone_nodes_origin ON loop_clone_tree_nodes(origin_content_id);
CREATE INDEX idx_clone_nodes_parent ON loop_clone_tree_nodes(parent_node_id);
CREATE INDEX idx_clone_nodes_owner ON loop_clone_tree_nodes(current_owner_id);
CREATE INDEX idx_clone_nodes_generation ON loop_clone_tree_nodes(generation_level);

-- Clone Tree Relationships: Parent-child connections
CREATE TABLE IF NOT EXISTS loop_clone_tree_relationships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_node_id uuid REFERENCES loop_clone_tree_nodes(node_id) ON DELETE CASCADE NOT NULL,
  child_node_id uuid REFERENCES loop_clone_tree_nodes(node_id) ON DELETE CASCADE NOT NULL,
  relationship_type text NOT NULL CHECK (relationship_type IN (
    'direct_clone', 'remix', 'derivative', 'inspiration', 'collaboration'
  )),
  
  -- Relationship Strength
  similarity_score decimal(5,2) DEFAULT 100.0,
  transformation_description text,
  
  -- Attribution & Earnings
  royalty_percentage decimal(5,2) DEFAULT 30.0,
  royalties_paid decimal(12,2) DEFAULT 0.0,
  attribution_visible boolean DEFAULT true,
  
  -- Timeline
  relationship_established_at timestamptz DEFAULT now(),
  
  UNIQUE(parent_node_id, child_node_id)
);

CREATE INDEX idx_clone_relationships_parent ON loop_clone_tree_relationships(parent_node_id);
CREATE INDEX idx_clone_relationships_child ON loop_clone_tree_relationships(child_node_id);

-- Ancestry Narrative Events: Smart narration waypoints
CREATE TABLE IF NOT EXISTS loop_ancestry_narrative_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  origin_content_id uuid NOT NULL,
  node_id uuid REFERENCES loop_clone_tree_nodes(node_id) ON DELETE CASCADE,
  event_type text NOT NULL CHECK (event_type IN (
    'creation', 'first_clone', 'regional_spread', 'remix_milestone',
    'viral_moment', 'brand_feature', 'face_pin_appearance', 'earnings_milestone'
  )),
  event_date timestamptz NOT NULL,
  event_location text,
  
  -- Narrative Elements
  event_title text NOT NULL,
  event_description text NOT NULL,
  narrative_snippet text,
  
  -- Participants
  primary_actor_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  secondary_actors uuid[] DEFAULT ARRAY[]::uuid[],
  
  -- Impact Metrics
  reach_at_event integer DEFAULT 0,
  earnings_at_event decimal(12,2) DEFAULT 0.0,
  
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_narrative_events_origin ON loop_ancestry_narrative_events(origin_content_id, event_date);
CREATE INDEX idx_narrative_events_node ON loop_ancestry_narrative_events(node_id);

-- Regional Branches: Geographic spread tracking
CREATE TABLE IF NOT EXISTS loop_regional_branches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  origin_content_id uuid NOT NULL,
  region_name text NOT NULL,
  region_type text NOT NULL CHECK (region_type IN ('city', 'country', 'continent')),
  
  -- Geographic Data
  latitude decimal(10,8),
  longitude decimal(11,8),
  
  -- Branch Metrics
  first_appearance_date timestamptz NOT NULL,
  node_count integer DEFAULT 0,
  total_clones integer DEFAULT 0,
  total_remixes integer DEFAULT 0,
  regional_earnings decimal(12,2) DEFAULT 0.0,
  
  -- Key Contributors
  top_contributors uuid[] DEFAULT ARRAY[]::uuid[],
  
  -- TrendMap Integration
  trend_velocity decimal(8,2) DEFAULT 0.0,
  is_trending boolean DEFAULT false,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_regional_branches_origin ON loop_regional_branches(origin_content_id);
CREATE INDEX idx_regional_branches_region ON loop_regional_branches(region_name);

-- ============================================
-- PART 2: MEMORY EARNINGS DASHBOARD
-- ============================================

-- Memory Earnings Detail: Granular earnings data
CREATE TABLE IF NOT EXISTS loop_memory_earnings_detail (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  memory_content_id uuid NOT NULL,
  memory_content_type text NOT NULL,
  creator_user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  
  -- Earnings Breakdown by Source
  clone_earnings decimal(12,2) DEFAULT 0.0,
  remix_earnings decimal(12,2) DEFAULT 0.0,
  royalty_earnings decimal(12,2) DEFAULT 0.0,
  licensing_earnings decimal(12,2) DEFAULT 0.0,
  face_pin_earnings decimal(12,2) DEFAULT 0.0,
  affiliate_earnings decimal(12,2) DEFAULT 0.0,
  resale_earnings decimal(12,2) DEFAULT 0.0,
  
  -- Total Calculations
  total_earnings decimal(12,2) GENERATED ALWAYS AS (
    clone_earnings + remix_earnings + royalty_earnings + 
    licensing_earnings + face_pin_earnings + affiliate_earnings + resale_earnings
  ) STORED,
  
  -- Time Period
  earnings_date date NOT NULL,
  
  -- Peer Reactions
  clone_count_period integer DEFAULT 0,
  review_count_period integer DEFAULT 0,
  share_count_period integer DEFAULT 0,
  
  created_at timestamptz DEFAULT now(),
  
  UNIQUE(memory_content_id, earnings_date)
);

CREATE INDEX idx_earnings_detail_memory ON loop_memory_earnings_detail(memory_content_id, earnings_date DESC);
CREATE INDEX idx_earnings_detail_creator ON loop_memory_earnings_detail(creator_user_id);

-- Earnings by Memory: Aggregated lifetime earnings
CREATE TABLE IF NOT EXISTS loop_earnings_by_memory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  memory_content_id uuid NOT NULL UNIQUE,
  memory_name text NOT NULL,
  memory_type text NOT NULL,
  creator_user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  creation_date timestamptz NOT NULL,
  
  -- Lifetime Earnings
  lifetime_clone_earnings decimal(12,2) DEFAULT 0.0,
  lifetime_remix_earnings decimal(12,2) DEFAULT 0.0,
  lifetime_royalty_earnings decimal(12,2) DEFAULT 0.0,
  lifetime_licensing_earnings decimal(12,2) DEFAULT 0.0,
  lifetime_face_pin_earnings decimal(12,2) DEFAULT 0.0,
  lifetime_affiliate_earnings decimal(12,2) DEFAULT 0.0,
  lifetime_resale_earnings decimal(12,2) DEFAULT 0.0,
  lifetime_total_earnings decimal(12,2) DEFAULT 0.0,
  
  -- Engagement Metrics
  total_clones integer DEFAULT 0,
  total_reviews integer DEFAULT 0,
  total_remixes integer DEFAULT 0,
  total_derivatives integer DEFAULT 0,
  
  -- Performance Tracking
  average_daily_earnings decimal(12,2) DEFAULT 0.0,
  peak_earnings_day decimal(12,2) DEFAULT 0.0,
  peak_earnings_date date,
  days_earning integer DEFAULT 0,
  
  -- Current Status
  is_still_earning boolean DEFAULT true,
  last_earning_date date,
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_earnings_by_memory_creator ON loop_earnings_by_memory(creator_user_id);
CREATE INDEX idx_earnings_by_memory_total ON loop_earnings_by_memory(lifetime_total_earnings DESC);

-- Remixer Contributions: Who remixed and their impact
CREATE TABLE IF NOT EXISTS loop_remixer_contributions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  origin_memory_id uuid NOT NULL,
  origin_creator_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  remixer_user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  remixer_name text NOT NULL,
  
  -- Remix Details
  remix_content_id uuid NOT NULL,
  remix_type text NOT NULL CHECK (remix_type IN (
    'direct_remix', 'variation', 'derivative', 'inspired_by'
  )),
  remix_date timestamptz NOT NULL,
  
  -- Impact Metrics
  remix_clone_count integer DEFAULT 0,
  remix_earnings decimal(12,2) DEFAULT 0.0,
  royalty_contributed decimal(12,2) DEFAULT 0.0,
  
  -- Relationship
  collaboration_level text DEFAULT 'independent' CHECK (collaboration_level IN (
    'independent', 'acknowledged', 'collaborative', 'co_created'
  )),
  
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_remixer_contributions_origin ON loop_remixer_contributions(origin_memory_id);
CREATE INDEX idx_remixer_contributions_remixer ON loop_remixer_contributions(remixer_user_id);

-- Product Sales Tracking: Affiliate and resale
CREATE TABLE IF NOT EXISTS loop_product_sales_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  memory_content_id uuid NOT NULL,
  creator_user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  
  -- Sale Details
  sale_type text NOT NULL CHECK (sale_type IN ('affiliate', 'resale', 'direct')),
  product_id uuid,
  product_name text,
  sale_amount decimal(12,2) NOT NULL,
  creator_commission decimal(12,2) NOT NULL,
  
  -- Buyer Information
  buyer_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  sale_location text,
  
  -- Attribution
  attributed_to_memory boolean DEFAULT true,
  attribution_score decimal(5,2) DEFAULT 100.0,
  
  -- Timeline
  sale_date timestamptz NOT NULL,
  commission_paid_date timestamptz,
  
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_product_sales_memory ON loop_product_sales_tracking(memory_content_id, sale_date DESC);
CREATE INDEX idx_product_sales_creator ON loop_product_sales_tracking(creator_user_id);

-- ============================================
-- SQL FUNCTIONS
-- ============================================

-- Function: Build complete clone tree for visualization
CREATE OR REPLACE FUNCTION build_clone_tree_visualization(
  p_origin_content_id uuid
) RETURNS jsonb AS $$
DECLARE
  v_tree jsonb;
BEGIN
  WITH RECURSIVE tree_builder AS (
    -- Start with origin node
    SELECT 
      n.node_id,
      n.parent_node_id,
      n.content_name,
      n.generation_level,
      n.creation_location,
      n.earnings_generated,
      n.clone_count,
      ARRAY[n.node_id] as path,
      0 as depth
    FROM loop_clone_tree_nodes n
    WHERE n.origin_content_id = p_origin_content_id 
      AND n.parent_node_id IS NULL
    
    UNION ALL
    
    -- Recursively add children
    SELECT 
      n.node_id,
      n.parent_node_id,
      n.content_name,
      n.generation_level,
      n.creation_location,
      n.earnings_generated,
      n.clone_count,
      tb.path || n.node_id,
      tb.depth + 1
    FROM loop_clone_tree_nodes n
    INNER JOIN tree_builder tb ON n.parent_node_id = tb.node_id
    WHERE tb.depth < 10 -- Max depth limit
  )
  SELECT jsonb_agg(
    jsonb_build_object(
      'nodeId', node_id,
      'parentId', parent_node_id,
      'name', content_name,
      'generation', generation_level,
      'location', creation_location,
      'earnings', earnings_generated,
      'clones', clone_count,
      'path', path
    ) ORDER BY depth, generation_level
  )
  INTO v_tree
  FROM tree_builder;
  
  RETURN COALESCE(v_tree, '[]'::jsonb);
END;
$$ LANGUAGE plpgsql;

-- Function: Generate smart narration for ancestry
CREATE OR REPLACE FUNCTION generate_ancestry_narration(
  p_origin_content_id uuid
) RETURNS text AS $$
DECLARE
  v_events RECORD;
  v_narration text := '';
  v_origin_name text;
  v_creator_name text;
BEGIN
  -- Get origin info
  SELECT content_name INTO v_origin_name
  FROM loop_clone_tree_nodes
  WHERE origin_content_id = p_origin_content_id AND node_type = 'origin'
  LIMIT 1;
  
  -- Build narration from events
  v_narration := 'Your ''' || v_origin_name || ''' ';
  
  FOR v_events IN
    SELECT event_type, event_location, narrative_snippet
    FROM loop_ancestry_narrative_events
    WHERE origin_content_id = p_origin_content_id
    ORDER BY event_date
    LIMIT 5
  LOOP
    IF v_events.narrative_snippet IS NOT NULL THEN
      v_narration := v_narration || v_events.narrative_snippet || ' → ';
    END IF;
  END LOOP;
  
  -- Remove trailing arrow
  v_narration := RTRIM(v_narration, ' → ');
  v_narration := v_narration || '.';
  
  RETURN v_narration;
END;
$$ LANGUAGE plpgsql;

-- Function: Calculate memory earnings summary
CREATE OR REPLACE FUNCTION calculate_memory_earnings_summary(
  p_memory_content_id uuid
) RETURNS jsonb AS $$
DECLARE
  v_summary jsonb;
BEGIN
  SELECT jsonb_build_object(
    'lifetimeTotal', COALESCE(SUM(total_earnings), 0.0),
    'cloneEarnings', COALESCE(SUM(clone_earnings), 0.0),
    'remixEarnings', COALESCE(SUM(remix_earnings), 0.0),
    'royaltyEarnings', COALESCE(SUM(royalty_earnings), 0.0),
    'licensingEarnings', COALESCE(SUM(licensing_earnings), 0.0),
    'affiliateEarnings', COALESCE(SUM(affiliate_earnings), 0.0),
    'daysEarning', COUNT(DISTINCT earnings_date),
    'averageDaily', COALESCE(AVG(total_earnings), 0.0),
    'peakDay', COALESCE(MAX(total_earnings), 0.0)
  )
  INTO v_summary
  FROM loop_memory_earnings_detail
  WHERE memory_content_id = p_memory_content_id;
  
  RETURN v_summary;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Clone Tree Nodes
ALTER TABLE loop_clone_tree_nodes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own clone tree nodes"
  ON loop_clone_tree_nodes FOR SELECT
  TO authenticated
  USING (auth.uid() = current_owner_id OR auth.uid() = origin_creator_id);

CREATE POLICY "Users can view public tree nodes"
  ON loop_clone_tree_nodes FOR SELECT
  TO authenticated
  USING (true);

-- Clone Tree Relationships
ALTER TABLE loop_clone_tree_relationships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "All users view clone relationships"
  ON loop_clone_tree_relationships FOR SELECT
  TO authenticated
  USING (true);

-- Ancestry Narrative Events
ALTER TABLE loop_ancestry_narrative_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "All users view narrative events"
  ON loop_ancestry_narrative_events FOR SELECT
  TO authenticated
  USING (true);

-- Regional Branches
ALTER TABLE loop_regional_branches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "All users view regional branches"
  ON loop_regional_branches FOR SELECT
  TO authenticated
  USING (true);

-- Memory Earnings Detail
ALTER TABLE loop_memory_earnings_detail ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own earnings detail"
  ON loop_memory_earnings_detail FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_user_id);

-- Earnings by Memory
ALTER TABLE loop_earnings_by_memory ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own memory earnings"
  ON loop_earnings_by_memory FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_user_id);

-- Remixer Contributions
ALTER TABLE loop_remixer_contributions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators view remixer contributions"
  ON loop_remixer_contributions FOR SELECT
  TO authenticated
  USING (auth.uid() = origin_creator_id OR auth.uid() = remixer_user_id);

-- Product Sales Tracking
ALTER TABLE loop_product_sales_tracking ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own product sales"
  ON loop_product_sales_tracking FOR SELECT
  TO authenticated
  USING (auth.uid() = creator_user_id);
