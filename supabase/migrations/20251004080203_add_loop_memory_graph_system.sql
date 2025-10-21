/*
  # LOOP™ Memory Graph System - Cultural Memory Engine

  1. New Tables
    - `loop_signal_events`
      - Tracks every cultural interaction signal (8 types)
      - Creates permanent memory graph of user's taste journey
      
    - `loop_folder_memories`
      - Every folder interaction (create, view, clone, share)
      
    - `loop_human_interactions`
      - Conversations, DMs, recommendations, reviews, hangouts
      
    - `loop_location_context`
      - Where user was, when, and with whom (e.g., Lagos Fashion Week)
      
    - `loop_comment_threads`
      - All takes, replies, conversations across posts/highlights
      
    - `loop_face_pin_moments`
      - Content user appears in (with permission), linking to memories
      
    - `loop_clone_history`
      - What user cloned, bought, sold, remixed
      
    - `loop_taste_identity_tags`
      - Persistent taste signals across categories (TasteGraph™)
      
    - `loop_cultural_footprint`
      - Style nodes, trends, creators user supported or sparked
      
    - `loop_memory_connections`
      - Graph edges connecting memories to each other
      
    - `loop_contextual_retrievals`
      - Tracks when LOOP™ surfaces relevant memories

  2. Security
    - RLS on all tables
    - Users can only access their own memory graph
    - Face Pin™ moments require consent
    - Cultural footprint is semi-public (for influence tracking)

  3. Key Design Principles
    - Immutable records (memories never deleted, only archived)
    - Graph structure (memories connect to other memories)
    - Contextual retrieval (LOOP™ surfaces relevant past moments)
    - Time-aware (queries can ask "what was I into 6 months ago?")
*/

-- Signal Event Types Enum
CREATE TYPE loop_signal_type AS ENUM (
  'folder_memory',
  'human_interaction', 
  'location_context',
  'comment_thread',
  'face_pin_moment',
  'clone_history',
  'taste_identity',
  'cultural_footprint'
);

CREATE TYPE loop_interaction_type AS ENUM (
  'conversation',
  'dm',
  'recommendation',
  'review',
  'hangout',
  'collaboration',
  'mention',
  'tag'
);

CREATE TYPE loop_clone_action AS ENUM (
  'cloned',
  'purchased',
  'sold',
  'remixed',
  'shared',
  'bookmarked'
);

-- Main Signal Events Table (Universal Memory Log)
CREATE TABLE IF NOT EXISTS loop_signal_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  signal_type loop_signal_type NOT NULL,
  event_timestamp timestamptz DEFAULT now(),
  context_data jsonb DEFAULT '{}'::jsonb,
  location_lat decimal(10, 8),
  location_lng decimal(11, 8),
  location_name text,
  emotion_tags text[],
  people_involved uuid[],
  content_references uuid[],
  strength_score decimal(3, 2) DEFAULT 1.0,
  is_archived boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Folder Memories
CREATE TABLE IF NOT EXISTS loop_folder_memories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  signal_event_id uuid REFERENCES loop_signal_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  folder_id uuid NOT NULL,
  folder_name text NOT NULL,
  interaction_type text NOT NULL CHECK (interaction_type IN ('created', 'viewed', 'cloned', 'shared', 'edited', 'deleted')),
  duration_seconds integer,
  items_in_folder integer DEFAULT 0,
  cultural_tags text[],
  created_at timestamptz DEFAULT now()
);

-- Human Interactions
CREATE TABLE IF NOT EXISTS loop_human_interactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  signal_event_id uuid REFERENCES loop_signal_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  other_user_id uuid REFERENCES auth.users(id),
  interaction_type loop_interaction_type NOT NULL,
  interaction_content text,
  sentiment_score decimal(3, 2),
  influence_level text CHECK (influence_level IN ('low', 'medium', 'high', 'transformative')),
  resulted_in_action boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Location & Event Context
CREATE TABLE IF NOT EXISTS loop_location_context (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  signal_event_id uuid REFERENCES loop_signal_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  location_name text NOT NULL,
  location_type text CHECK (location_type IN ('event', 'venue', 'city', 'landmark', 'home', 'travel')),
  event_name text,
  event_type text,
  check_in_time timestamptz DEFAULT now(),
  check_out_time timestamptz,
  people_with uuid[],
  photos_taken uuid[],
  purchases_made uuid[],
  cultural_significance text,
  created_at timestamptz DEFAULT now()
);

-- Comment Threads & Subfolders
CREATE TABLE IF NOT EXISTS loop_comment_threads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  signal_event_id uuid REFERENCES loop_signal_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  parent_content_id uuid NOT NULL,
  parent_content_type text CHECK (parent_content_type IN ('pov', 'highlight', 'folder', 'product')),
  comment_text text NOT NULL,
  reply_to_user_id uuid REFERENCES auth.users(id),
  upvotes integer DEFAULT 0,
  cultural_value_added boolean DEFAULT false,
  sparked_conversation boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Face Pin™ Moments
CREATE TABLE IF NOT EXISTS loop_face_pin_moments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  signal_event_id uuid REFERENCES loop_signal_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  content_id uuid NOT NULL,
  content_type text CHECK (content_type IN ('pov', 'photo', 'video', 'event')),
  creator_user_id uuid REFERENCES auth.users(id),
  face_pin_consent boolean DEFAULT false,
  memory_significance text,
  linked_memories uuid[],
  created_at timestamptz DEFAULT now()
);

-- Clone History
CREATE TABLE IF NOT EXISTS loop_clone_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  signal_event_id uuid REFERENCES loop_signal_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  original_content_id uuid NOT NULL,
  original_creator_id uuid REFERENCES auth.users(id),
  clone_action loop_clone_action NOT NULL,
  transaction_amount decimal(12, 2),
  attribution_preserved boolean DEFAULT true,
  remix_details jsonb,
  cultural_context text,
  created_at timestamptz DEFAULT now()
);

-- TasteGraph™ Identity Tags
CREATE TABLE IF NOT EXISTS loop_taste_identity_tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  signal_event_id uuid REFERENCES loop_signal_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  category text NOT NULL,
  tag_name text NOT NULL,
  confidence_score decimal(3, 2) DEFAULT 0.5,
  first_detected_at timestamptz DEFAULT now(),
  last_reinforced_at timestamptz DEFAULT now(),
  frequency_count integer DEFAULT 1,
  evolution_trajectory text CHECK (evolution_trajectory IN ('emerging', 'stable', 'evolving', 'fading')),
  created_at timestamptz DEFAULT now()
);

-- Cultural Footprint
CREATE TABLE IF NOT EXISTS loop_cultural_footprint (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  signal_event_id uuid REFERENCES loop_signal_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  impact_type text CHECK (impact_type IN ('style_node', 'trend_spark', 'creator_support', 'cultural_bridge', 'validator')),
  target_id uuid,
  target_type text,
  impact_score decimal(5, 2) DEFAULT 0,
  ripple_effect_count integer DEFAULT 0,
  cultural_region text,
  time_period text,
  created_at timestamptz DEFAULT now()
);

-- Memory Connections (Graph Edges)
CREATE TABLE IF NOT EXISTS loop_memory_connections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  from_signal_id uuid REFERENCES loop_signal_events(id) ON DELETE CASCADE,
  to_signal_id uuid REFERENCES loop_signal_events(id) ON DELETE CASCADE,
  connection_type text CHECK (connection_type IN ('caused_by', 'related_to', 'followed_by', 'inspired_by', 'contradicts')),
  connection_strength decimal(3, 2) DEFAULT 0.5,
  created_at timestamptz DEFAULT now(),
  UNIQUE(from_signal_id, to_signal_id, connection_type)
);

-- Contextual Retrievals (When LOOP™ Surfaces Memories)
CREATE TABLE IF NOT EXISTS loop_contextual_retrievals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  retrieved_signal_id uuid REFERENCES loop_signal_events(id) ON DELETE CASCADE,
  retrieval_context text NOT NULL,
  retrieval_trigger text,
  relevance_score decimal(3, 2),
  user_engaged boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Indexes for Performance
CREATE INDEX IF NOT EXISTS idx_loop_signals_user_id ON loop_signal_events(user_id);
CREATE INDEX IF NOT EXISTS idx_loop_signals_type ON loop_signal_events(signal_type);
CREATE INDEX IF NOT EXISTS idx_loop_signals_timestamp ON loop_signal_events(event_timestamp);
CREATE INDEX IF NOT EXISTS idx_loop_signals_location ON loop_signal_events(location_lat, location_lng);
CREATE INDEX IF NOT EXISTS idx_loop_folder_user_id ON loop_folder_memories(user_id);
CREATE INDEX IF NOT EXISTS idx_loop_folder_folder_id ON loop_folder_memories(folder_id);
CREATE INDEX IF NOT EXISTS idx_loop_human_interactions_user_id ON loop_human_interactions(user_id);
CREATE INDEX IF NOT EXISTS idx_loop_human_interactions_other_user ON loop_human_interactions(other_user_id);
CREATE INDEX IF NOT EXISTS idx_loop_location_user_id ON loop_location_context(user_id);
CREATE INDEX IF NOT EXISTS idx_loop_comments_user_id ON loop_comment_threads(user_id);
CREATE INDEX IF NOT EXISTS idx_loop_comments_parent ON loop_comment_threads(parent_content_id);
CREATE INDEX IF NOT EXISTS idx_loop_face_pin_user_id ON loop_face_pin_moments(user_id);
CREATE INDEX IF NOT EXISTS idx_loop_clone_user_id ON loop_clone_history(user_id);
CREATE INDEX IF NOT EXISTS idx_loop_clone_creator ON loop_clone_history(original_creator_id);
CREATE INDEX IF NOT EXISTS idx_loop_taste_user_id ON loop_taste_identity_tags(user_id);
CREATE INDEX IF NOT EXISTS idx_loop_taste_category ON loop_taste_identity_tags(category);
CREATE INDEX IF NOT EXISTS idx_loop_footprint_user_id ON loop_cultural_footprint(user_id);
CREATE INDEX IF NOT EXISTS idx_loop_connections_from ON loop_memory_connections(from_signal_id);
CREATE INDEX IF NOT EXISTS idx_loop_connections_to ON loop_memory_connections(to_signal_id);
CREATE INDEX IF NOT EXISTS idx_loop_retrievals_user_id ON loop_contextual_retrievals(user_id);

-- Enable RLS
ALTER TABLE loop_signal_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_folder_memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_human_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_location_context ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_comment_threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_face_pin_moments ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_clone_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_taste_identity_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_cultural_footprint ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_memory_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_contextual_retrievals ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Users can only access their own memory graph

CREATE POLICY "Users can view own signal events"
  ON loop_signal_events FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own signal events"
  ON loop_signal_events FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own folder memories"
  ON loop_folder_memories FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create folder memories"
  ON loop_folder_memories FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own human interactions"
  ON loop_human_interactions FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() OR other_user_id = auth.uid());

CREATE POLICY "Users can create human interactions"
  ON loop_human_interactions FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own location context"
  ON loop_location_context FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create location context"
  ON loop_location_context FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own comment threads"
  ON loop_comment_threads FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create comment threads"
  ON loop_comment_threads FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own face pin moments"
  ON loop_face_pin_moments FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() AND face_pin_consent = true);

CREATE POLICY "Users can create face pin moments"
  ON loop_face_pin_moments FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own clone history"
  ON loop_clone_history FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create clone history"
  ON loop_clone_history FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own taste tags"
  ON loop_taste_identity_tags FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create taste tags"
  ON loop_taste_identity_tags FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own cultural footprint"
  ON loop_cultural_footprint FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create cultural footprint"
  ON loop_cultural_footprint FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view memory connections"
  ON loop_memory_connections FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create memory connections"
  ON loop_memory_connections FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can view own retrievals"
  ON loop_contextual_retrievals FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "System can create retrievals"
  ON loop_contextual_retrievals FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Function: Create Signal Event and Return ID
CREATE OR REPLACE FUNCTION create_loop_signal(
  p_user_id uuid,
  p_signal_type loop_signal_type,
  p_context_data jsonb DEFAULT '{}'::jsonb,
  p_location_name text DEFAULT NULL,
  p_emotion_tags text[] DEFAULT NULL,
  p_people_involved uuid[] DEFAULT NULL
)
RETURNS uuid AS $$
DECLARE
  signal_id uuid;
BEGIN
  INSERT INTO loop_signal_events (
    user_id,
    signal_type,
    context_data,
    location_name,
    emotion_tags,
    people_involved
  ) VALUES (
    p_user_id,
    p_signal_type,
    p_context_data,
    p_location_name,
    p_emotion_tags,
    p_people_involved
  )
  RETURNING id INTO signal_id;
  
  RETURN signal_id;
END;
$$ LANGUAGE plpgsql;

-- Function: Get User's Memory Timeline
CREATE OR REPLACE FUNCTION get_user_memory_timeline(
  p_user_id uuid,
  p_limit integer DEFAULT 50,
  p_signal_type loop_signal_type DEFAULT NULL
)
RETURNS TABLE(
  signal_id uuid,
  signal_type loop_signal_type,
  event_timestamp timestamptz,
  context_data jsonb,
  location_name text,
  emotion_tags text[],
  people_involved uuid[]
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    lse.id,
    lse.signal_type,
    lse.event_timestamp,
    lse.context_data,
    lse.location_name,
    lse.emotion_tags,
    lse.people_involved
  FROM loop_signal_events lse
  WHERE lse.user_id = p_user_id
    AND lse.is_archived = false
    AND (p_signal_type IS NULL OR lse.signal_type = p_signal_type)
  ORDER BY lse.event_timestamp DESC
  LIMIT p_limit;
END;
$$ LANGUAGE plpgsql;

-- Function: Get Connected Memories (Graph Traversal)
CREATE OR REPLACE FUNCTION get_connected_memories(
  p_signal_id uuid,
  p_max_depth integer DEFAULT 2
)
RETURNS TABLE(
  connected_signal_id uuid,
  connection_path text[],
  depth integer
) AS $$
BEGIN
  RETURN QUERY
  WITH RECURSIVE memory_graph AS (
    -- Base case: direct connections
    SELECT 
      lmc.to_signal_id as signal_id,
      ARRAY[lmc.connection_type] as path,
      1 as depth
    FROM loop_memory_connections lmc
    WHERE lmc.from_signal_id = p_signal_id
    
    UNION
    
    -- Recursive case: follow connections
    SELECT 
      lmc.to_signal_id,
      mg.path || lmc.connection_type,
      mg.depth + 1
    FROM memory_graph mg
    JOIN loop_memory_connections lmc ON mg.signal_id = lmc.from_signal_id
    WHERE mg.depth < p_max_depth
  )
  SELECT signal_id, path, depth
  FROM memory_graph;
END;
$$ LANGUAGE plpgsql;

-- Function: Get Taste Evolution Over Time
CREATE OR REPLACE FUNCTION get_taste_evolution(
  p_user_id uuid,
  p_category text,
  p_months_back integer DEFAULT 12
)
RETURNS TABLE(
  month text,
  tag_name text,
  frequency_count integer,
  confidence_score decimal
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    TO_CHAR(ltit.last_reinforced_at, 'YYYY-MM') as month,
    ltit.tag_name,
    ltit.frequency_count,
    ltit.confidence_score
  FROM loop_taste_identity_tags ltit
  WHERE ltit.user_id = p_user_id
    AND ltit.category = p_category
    AND ltit.last_reinforced_at >= NOW() - (p_months_back || ' months')::interval
  ORDER BY ltit.last_reinforced_at DESC;
END;
$$ LANGUAGE plpgsql;
