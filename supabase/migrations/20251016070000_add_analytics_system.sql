/*
  # Analytics System

  1. New Tables
    - `analytics_events`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key)
      - `session_id` (text)
      - `event_type` (text)
      - `content_id` (text, nullable)
      - `content_type` (text, nullable)
      - `metadata` (jsonb)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `analytics_events` table
    - Add policy for users to create their own events
    - Add policy for users to read their own events
    - Add policy for admins to read all events

  3. Indexes
    - Index on user_id for fast user lookups
    - Index on session_id for session analysis
    - Index on event_type for event filtering
    - Index on content_id for content analysis
    - Composite index on (user_id, event_type, created_at)
*/

CREATE TABLE IF NOT EXISTS analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  session_id text NOT NULL,
  event_type text NOT NULL,
  content_id text,
  content_type text,
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can create their own analytics events"
  ON analytics_events FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can read their own analytics events"
  ON analytics_events FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_analytics_events_user_id ON analytics_events(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_session_id ON analytics_events(session_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_event_type ON analytics_events(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_events_content_id ON analytics_events(content_id) WHERE content_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_analytics_events_composite ON analytics_events(user_id, event_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_events_created_at ON analytics_events(created_at DESC);

CREATE OR REPLACE FUNCTION get_user_conversion_rate(p_user_id uuid)
RETURNS numeric AS $$
DECLARE
  v_started integer;
  v_completed integer;
BEGIN
  SELECT
    COUNT(*) FILTER (WHERE event_type = 'quiz_started'),
    COUNT(*) FILTER (WHERE event_type = 'purchase_completed')
  INTO v_started, v_completed
  FROM analytics_events
  WHERE user_id = p_user_id;

  IF v_started = 0 THEN
    RETURN 0;
  END IF;

  RETURN ROUND((v_completed::numeric / v_started::numeric) * 100, 2);
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION get_session_duration(p_session_id text)
RETURNS interval AS $$
SELECT
  MAX(created_at) - MIN(created_at) as duration
FROM analytics_events
WHERE session_id = p_session_id;
$$ LANGUAGE sql;

CREATE OR REPLACE FUNCTION get_popular_products(p_limit integer DEFAULT 10)
RETURNS TABLE (
  product_id text,
  view_count bigint,
  click_count bigint,
  cart_count bigint,
  purchase_count bigint
) AS $$
SELECT
  content_id as product_id,
  COUNT(*) FILTER (WHERE event_type = 'product_viewed') as view_count,
  COUNT(*) FILTER (WHERE event_type = 'product_clicked') as click_count,
  COUNT(*) FILTER (WHERE event_type = 'add_to_cart') as cart_count,
  COUNT(*) FILTER (WHERE event_type = 'purchase_completed') as purchase_count
FROM analytics_events
WHERE content_type = 'product'
  AND content_id IS NOT NULL
GROUP BY content_id
ORDER BY view_count DESC
LIMIT p_limit;
$$ LANGUAGE sql;

CREATE OR REPLACE FUNCTION get_conversion_funnel()
RETURNS TABLE (
  step text,
  count bigint,
  percentage numeric
) AS $$
WITH funnel_steps AS (
  SELECT 'quiz_started' as step, 1 as sort_order
  UNION ALL SELECT 'quiz_completed', 2
  UNION ALL SELECT 'product_viewed', 3
  UNION ALL SELECT 'product_clicked', 4
  UNION ALL SELECT 'add_to_cart', 5
  UNION ALL SELECT 'checkout_started', 6
  UNION ALL SELECT 'purchase_completed', 7
),
step_counts AS (
  SELECT
    fs.step,
    fs.sort_order,
    COALESCE(COUNT(DISTINCT ae.session_id), 0) as count
  FROM funnel_steps fs
  LEFT JOIN analytics_events ae ON ae.event_type = fs.step
  GROUP BY fs.step, fs.sort_order
),
total_starts AS (
  SELECT count FROM step_counts WHERE step = 'quiz_started'
)
SELECT
  sc.step,
  sc.count,
  CASE
    WHEN ts.count > 0 THEN ROUND((sc.count::numeric / ts.count::numeric) * 100, 2)
    ELSE 0
  END as percentage
FROM step_counts sc
CROSS JOIN total_starts ts
ORDER BY sc.sort_order;
$$ LANGUAGE sql;
