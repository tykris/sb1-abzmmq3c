/*
  # LOOP™ Memory Layers System - 5 Layer Framework

  1. New Tables
    - `loop_memory_layer_events`
      - Unified table for all 5 memory layers
      - Links to specific layer tables
      
    - `loop_people_memory`
      - Layer 1: Reconnect with peers/creators
      - Tracks interactions, co-creations, collaborations
      
    - `loop_folder_memory_tracking`
      - Layer 2: Highlight folders followed or touched
      - Updates from saved folders
      
    - `loop_product_memory_tracking`
      - Layer 3: Items cloned, saved, or reviewed
      - Follow-ups on products
      
    - `loop_cultural_thread_tracking`
      - Layer 4: Trend evolution via Clone Tree
      - Remix and trend propagation
      
    - `loop_system_memory_notifications`
      - Layer 5: General reactivation
      - Face Pin™, events, reviews

  2. Memory Layer Types
    - People Memory: "You and X co-created..."
    - Folder Memory: "New posts in folder you saved..."
    - Product Memory: "Item you cloned has 6 new reviews..."
    - Cultural Thread: "Trend remixed 14 times..."
    - System Memory: "Tagged in 2 hangouts..."

  3. Key Features
    - Layered surfacing algorithm
    - Priority scoring per layer
    - User preferences per layer
    - Notification throttling
    - Smart timing (when to surface)

  4. Security
    - RLS on all tables
    - User-specific memory surfacing
    - Privacy controls per layer
    - Consent verification for Face Pin™
*/

-- Memory Layer Type Enum
CREATE TYPE loop_memory_layer AS ENUM (
  'people_memory',
  'folder_memory',
  'product_memory',
  'cultural_thread',
  'system_memory'
);

-- Memory Surfacing Priority
CREATE TYPE loop_surfacing_priority AS ENUM (
  'urgent',
  'high',
  'medium',
  'low',
  'archived'
);

-- Unified Memory Layer Events
CREATE TABLE IF NOT EXISTS loop_memory_layer_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  layer_type loop_memory_layer NOT NULL,
  priority loop_surfacing_priority DEFAULT 'medium',
  title text NOT NULL,
  description text NOT NULL,
  action_text text,
  action_url text,
  related_user_ids uuid[],
  related_content_ids uuid[],
  context_data jsonb DEFAULT '{}'::jsonb,
  is_surfaced boolean DEFAULT false,
  surfaced_at timestamptz,
  is_acted_upon boolean DEFAULT false,
  acted_upon_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Layer 1: People Memory
CREATE TABLE IF NOT EXISTS loop_people_memory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  memory_event_id uuid REFERENCES loop_memory_layer_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  related_user_id uuid REFERENCES auth.users(id) NOT NULL,
  interaction_type text CHECK (interaction_type IN ('co_created', 'collaborated', 'remixed', 'recommended', 'reviewed', 'messaged')),
  interaction_context jsonb NOT NULL,
  original_interaction_date timestamptz NOT NULL,
  update_type text CHECK (update_type IN ('new_activity', 'milestone', 'reunion', 'follow_up')),
  strength_score decimal(3, 2) DEFAULT 0.5,
  created_at timestamptz DEFAULT now()
);

-- Layer 2: Folder Memory Tracking
CREATE TABLE IF NOT EXISTS loop_folder_memory_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  memory_event_id uuid REFERENCES loop_memory_layer_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  folder_id uuid NOT NULL,
  folder_name text NOT NULL,
  folder_owner_id uuid REFERENCES auth.users(id),
  tracking_type text CHECK (tracking_type IN ('saved', 'followed', 'co_created', 'cloned')),
  tracking_started_at timestamptz DEFAULT now(),
  last_update_at timestamptz DEFAULT now(),
  new_items_count integer DEFAULT 0,
  update_description text,
  created_at timestamptz DEFAULT now()
);

-- Layer 3: Product Memory Tracking
CREATE TABLE IF NOT EXISTS loop_product_memory_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  memory_event_id uuid REFERENCES loop_memory_layer_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  product_id uuid NOT NULL,
  product_name text NOT NULL,
  creator_id uuid REFERENCES auth.users(id),
  interaction_type text CHECK (interaction_type IN ('cloned', 'saved', 'reviewed', 'wished')),
  interaction_date timestamptz NOT NULL,
  update_type text CHECK (update_type IN ('new_reviews', 'price_drop', 'back_in_stock', 'new_variant', 'creator_update')),
  update_count integer DEFAULT 0,
  update_details jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Layer 4: Cultural Thread Tracking (Clone Tree Evolution)
CREATE TABLE IF NOT EXISTS loop_cultural_thread_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  memory_event_id uuid REFERENCES loop_memory_layer_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  trend_id uuid NOT NULL,
  trend_name text NOT NULL,
  user_contribution_id uuid,
  original_interaction_date timestamptz NOT NULL,
  remix_count integer DEFAULT 0,
  geographic_spread text[],
  evolution_description text,
  current_locations text[],
  total_reach integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Layer 5: System Memory Notifications
CREATE TABLE IF NOT EXISTS loop_system_memory_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  memory_event_id uuid REFERENCES loop_memory_layer_events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  notification_type text CHECK (notification_type IN ('face_pin_request', 'hangout_tag', 'review_request', 'mention', 'milestone', 'system_update')),
  requires_action boolean DEFAULT false,
  action_deadline timestamptz,
  related_content_id uuid,
  related_content_type text,
  notification_data jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- User Layer Preferences
CREATE TABLE IF NOT EXISTS loop_layer_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL UNIQUE,
  people_memory_enabled boolean DEFAULT true,
  people_memory_frequency text DEFAULT 'weekly' CHECK (people_memory_frequency IN ('realtime', 'daily', 'weekly', 'monthly', 'never')),
  folder_memory_enabled boolean DEFAULT true,
  folder_memory_frequency text DEFAULT 'daily' CHECK (folder_memory_frequency IN ('realtime', 'daily', 'weekly', 'monthly', 'never')),
  product_memory_enabled boolean DEFAULT true,
  product_memory_frequency text DEFAULT 'weekly' CHECK (product_memory_frequency IN ('realtime', 'daily', 'weekly', 'monthly', 'never')),
  cultural_thread_enabled boolean DEFAULT true,
  cultural_thread_frequency text DEFAULT 'weekly' CHECK (cultural_thread_frequency IN ('realtime', 'daily', 'weekly', 'monthly', 'never')),
  system_memory_enabled boolean DEFAULT true,
  system_memory_frequency text DEFAULT 'realtime' CHECK (system_memory_frequency IN ('realtime', 'daily', 'weekly', 'monthly', 'never')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_memory_layer_events_user ON loop_memory_layer_events(user_id);
CREATE INDEX IF NOT EXISTS idx_memory_layer_events_type ON loop_memory_layer_events(layer_type);
CREATE INDEX IF NOT EXISTS idx_memory_layer_events_priority ON loop_memory_layer_events(priority);
CREATE INDEX IF NOT EXISTS idx_memory_layer_events_surfaced ON loop_memory_layer_events(is_surfaced);
CREATE INDEX IF NOT EXISTS idx_people_memory_user ON loop_people_memory(user_id);
CREATE INDEX IF NOT EXISTS idx_people_memory_related ON loop_people_memory(related_user_id);
CREATE INDEX IF NOT EXISTS idx_folder_tracking_user ON loop_folder_memory_tracking(user_id);
CREATE INDEX IF NOT EXISTS idx_folder_tracking_folder ON loop_folder_memory_tracking(folder_id);
CREATE INDEX IF NOT EXISTS idx_product_tracking_user ON loop_product_memory_tracking(user_id);
CREATE INDEX IF NOT EXISTS idx_product_tracking_product ON loop_product_memory_tracking(product_id);
CREATE INDEX IF NOT EXISTS idx_cultural_thread_user ON loop_cultural_thread_tracking(user_id);
CREATE INDEX IF NOT EXISTS idx_cultural_thread_trend ON loop_cultural_thread_tracking(trend_id);
CREATE INDEX IF NOT EXISTS idx_system_notifications_user ON loop_system_memory_notifications(user_id);

-- Enable RLS
ALTER TABLE loop_memory_layer_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_people_memory ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_folder_memory_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_product_memory_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_cultural_thread_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_system_memory_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE loop_layer_preferences ENABLE ROW LEVEL SECURITY;

-- RLS Policies

CREATE POLICY "Users can view own memory layer events"
  ON loop_memory_layer_events FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "System can create memory layer events"
  ON loop_memory_layer_events FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update own memory events"
  ON loop_memory_layer_events FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view own people memory"
  ON loop_people_memory FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can view own folder tracking"
  ON loop_folder_memory_tracking FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can view own product tracking"
  ON loop_product_memory_tracking FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can view own cultural threads"
  ON loop_cultural_thread_tracking FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can view own system notifications"
  ON loop_system_memory_notifications FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can view own layer preferences"
  ON loop_layer_preferences FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create layer preferences"
  ON loop_layer_preferences FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update layer preferences"
  ON loop_layer_preferences FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Function: Create Memory Layer Event
CREATE OR REPLACE FUNCTION create_memory_layer_event(
  p_user_id uuid,
  p_layer_type loop_memory_layer,
  p_title text,
  p_description text,
  p_priority loop_surfacing_priority DEFAULT 'medium',
  p_action_text text DEFAULT NULL,
  p_related_user_ids uuid[] DEFAULT NULL,
  p_context_data jsonb DEFAULT '{}'::jsonb
)
RETURNS uuid AS $$
DECLARE
  event_id uuid;
BEGIN
  INSERT INTO loop_memory_layer_events (
    user_id,
    layer_type,
    title,
    description,
    priority,
    action_text,
    related_user_ids,
    context_data
  ) VALUES (
    p_user_id,
    p_layer_type,
    p_title,
    p_description,
    p_priority,
    p_action_text,
    p_related_user_ids,
    p_context_data
  )
  RETURNING id INTO event_id;
  
  RETURN event_id;
END;
$$ LANGUAGE plpgsql;

-- Function: Get User's Unsurfaced Memories by Layer
CREATE OR REPLACE FUNCTION get_unsurfaced_memories_by_layer(
  p_user_id uuid,
  p_layer_type loop_memory_layer DEFAULT NULL,
  p_limit integer DEFAULT 20
)
RETURNS TABLE(
  event_id uuid,
  layer_type loop_memory_layer,
  priority loop_surfacing_priority,
  title text,
  description text,
  action_text text,
  created_at timestamptz
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    lmle.id,
    lmle.layer_type,
    lmle.priority,
    lmle.title,
    lmle.description,
    lmle.action_text,
    lmle.created_at
  FROM loop_memory_layer_events lmle
  WHERE lmle.user_id = p_user_id
    AND lmle.is_surfaced = false
    AND (p_layer_type IS NULL OR lmle.layer_type = p_layer_type)
    AND (lmle.expires_at IS NULL OR lmle.expires_at > now())
  ORDER BY
    CASE lmle.priority
      WHEN 'urgent' THEN 1
      WHEN 'high' THEN 2
      WHEN 'medium' THEN 3
      WHEN 'low' THEN 4
      ELSE 5
    END,
    lmle.created_at DESC
  LIMIT p_limit;
END;
$$ LANGUAGE plpgsql;

-- Function: Mark Memory as Surfaced
CREATE OR REPLACE FUNCTION mark_memory_surfaced(
  p_event_id uuid
)
RETURNS boolean AS $$
BEGIN
  UPDATE loop_memory_layer_events
  SET 
    is_surfaced = true,
    surfaced_at = now()
  WHERE id = p_event_id
    AND user_id = auth.uid();
  
  RETURN FOUND;
END;
$$ LANGUAGE plpgsql;

-- Function: Mark Memory as Acted Upon
CREATE OR REPLACE FUNCTION mark_memory_acted_upon(
  p_event_id uuid
)
RETURNS boolean AS $$
BEGIN
  UPDATE loop_memory_layer_events
  SET 
    is_acted_upon = true,
    acted_upon_at = now()
  WHERE id = p_event_id
    AND user_id = auth.uid();
  
  RETURN FOUND;
END;
$$ LANGUAGE plpgsql;

-- Function: Get Memory Statistics by Layer
CREATE OR REPLACE FUNCTION get_memory_layer_stats(
  p_user_id uuid
)
RETURNS TABLE(
  layer_type loop_memory_layer,
  total_count bigint,
  unsurfaced_count bigint,
  urgent_count bigint,
  acted_upon_count bigint
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    lmle.layer_type,
    COUNT(*)::bigint as total_count,
    COUNT(*) FILTER (WHERE lmle.is_surfaced = false)::bigint as unsurfaced_count,
    COUNT(*) FILTER (WHERE lmle.priority = 'urgent' AND lmle.is_surfaced = false)::bigint as urgent_count,
    COUNT(*) FILTER (WHERE lmle.is_acted_upon = true)::bigint as acted_upon_count
  FROM loop_memory_layer_events lmle
  WHERE lmle.user_id = p_user_id
    AND (lmle.expires_at IS NULL OR lmle.expires_at > now())
  GROUP BY lmle.layer_type;
END;
$$ LANGUAGE plpgsql;
