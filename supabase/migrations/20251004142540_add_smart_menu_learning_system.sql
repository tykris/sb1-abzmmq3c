/*
  # AI Smart Main Menu Learning System

  1. New Tables
    - `menu_nodes`
      - `id` (text, primary key) - Node identifier
      - `name` (text) - Display name
      - `icon_key` (text) - Icon identifier
      - `route` (text) - Navigation route
      - `group` (text) - Category (Core/Create/Money/Style/Community/Discovery/Settings)
      - `metadata` (jsonb) - Additional data
    
    - `menu_events`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key)
      - `node_id` (text, foreign key)
      - `event_type` (text) - open, complete, purchase, bounce
      - `context` (jsonb) - hour, location, device, etc.
      - `created_at` (timestamptz)
    
    - `menu_pins`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key)
      - `node_id` (text, foreign key)
      - `position` (integer) - Pin order
      - `created_at` (timestamptz)
    
    - `menu_preferences`
      - `user_id` (uuid, primary key)
      - `learning_enabled` (boolean)
      - `exploration_rate` (numeric) - 0.0 to 1.0
      - `accessibility_mode` (boolean)
      - `context_scenes_enabled` (boolean)
      - `preferences` (jsonb) - Additional settings
      - `updated_at` (timestamptz)
    
    - `menu_shortcuts_cache`
      - `user_id` (uuid, primary key)
      - `shortcuts` (jsonb) - Computed shortcuts array
      - `context` (jsonb) - Context when computed
      - `computed_at` (timestamptz)
      - `expires_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Users can only access their own data
    - Indexes for performance
*/

-- Menu Nodes catalog (system-wide)
CREATE TABLE IF NOT EXISTS menu_nodes (
  id text PRIMARY KEY,
  name text NOT NULL,
  icon_key text NOT NULL,
  route text NOT NULL,
  "group" text NOT NULL CHECK ("group" IN ('Core', 'Create', 'Money', 'Style', 'Community', 'Discovery', 'Settings')),
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE menu_nodes ENABLE ROW LEVEL SECURITY;

-- Public read for all nodes
CREATE POLICY "Anyone can read menu nodes"
  ON menu_nodes FOR SELECT
  TO authenticated
  USING (true);

-- Menu Events (user behavior tracking)
CREATE TABLE IF NOT EXISTS menu_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  node_id text NOT NULL REFERENCES menu_nodes(id) ON DELETE CASCADE,
  event_type text NOT NULL CHECK (event_type IN ('open', 'complete', 'purchase', 'bounce', 'dwell')),
  context jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE menu_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own menu events"
  ON menu_events FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can read own menu events"
  ON menu_events FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Index for fast queries
CREATE INDEX IF NOT EXISTS idx_menu_events_user_created ON menu_events(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_menu_events_node_user ON menu_events(node_id, user_id);

-- Menu Pins (user favorites)
CREATE TABLE IF NOT EXISTS menu_pins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  node_id text NOT NULL REFERENCES menu_nodes(id) ON DELETE CASCADE,
  position integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, node_id)
);

ALTER TABLE menu_pins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own pins"
  ON menu_pins FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_menu_pins_user ON menu_pins(user_id, position);

-- Menu Preferences
CREATE TABLE IF NOT EXISTS menu_preferences (
  user_id uuid PRIMARY KEY,
  learning_enabled boolean DEFAULT true,
  exploration_rate numeric DEFAULT 0.10 CHECK (exploration_rate >= 0 AND exploration_rate <= 1),
  accessibility_mode boolean DEFAULT false,
  context_scenes_enabled boolean DEFAULT true,
  preferences jsonb DEFAULT '{}'::jsonb,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE menu_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own menu preferences"
  ON menu_preferences FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Shortcuts Cache (computed shortcuts for performance)
CREATE TABLE IF NOT EXISTS menu_shortcuts_cache (
  user_id uuid PRIMARY KEY,
  shortcuts jsonb NOT NULL DEFAULT '[]'::jsonb,
  context jsonb DEFAULT '{}'::jsonb,
  computed_at timestamptz DEFAULT now(),
  expires_at timestamptz DEFAULT (now() + interval '15 minutes')
);

ALTER TABLE menu_shortcuts_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own shortcuts cache"
  ON menu_shortcuts_cache FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Seed menu nodes catalog
INSERT INTO menu_nodes (id, name, icon_key, route, "group") VALUES
  ('home', 'Home Dashboard', 'home', '/feed', 'Core'),
  ('search', 'Search', 'search', '/search', 'Discovery'),
  ('inbox', 'Messenger / Inbox', 'message-square', '/inbox', 'Core'),
  ('trendmap', 'TrendMap Explorer', 'compass', '/discover', 'Discovery'),
  ('create-highlight', 'Create Highlight', 'image', '/feed', 'Create'),
  ('create-folder', 'Create Folder', 'plus', '/feed', 'Create'),
  ('my-folders', 'My Folders', 'layers', '/feed', 'Create'),
  ('taste-lab', 'Taste Lab', 'sparkles', '/taste-lab', 'Style'),
  ('wallet', 'Wallet', 'wallet', '/profile', 'Money'),
  ('licensing-market', 'Licensing Marketplace', 'wallet', '/marketplace', 'Money'),
  ('clone-capsule', 'Clone Capsule', 'shopping-bag', '/marketplace', 'Money'),
  ('storefronts', 'My Storefronts', 'store', '/storefronts', 'Money'),
  ('wardrobe', 'Wardrobe AI', 'palette', '/feed', 'Style'),
  ('style-nodes', 'Style Nodes', 'sparkles', '/feed', 'Style'),
  ('cliques', 'Cliques / Clique+', 'heart', '/feed', 'Community'),
  ('hangouts', 'Hangouts', 'calendar', '/feed', 'Community'),
  ('conversations', 'Conversations', 'message-square', '/feed', 'Community'),
  ('loop-dashboard', 'LOOP Dashboard', 'brain', '/loop', 'Core'),
  ('looprank', 'LOOPRank™', 'award', '/looprank', 'Core'),
  ('memory-palace', 'Memory Palace', 'clock', '/pov-memory-palace', 'Core'),
  ('live-audio', 'Live & Audio', 'music', '/feed', 'Community'),
  ('replays', 'Replays', 'timer', '/feed', 'Discovery'),
  ('settings', 'Settings', 'settings', '/settings', 'Settings'),
  ('profile', 'My Profile', 'user', '/profile', 'Settings')
ON CONFLICT (id) DO NOTHING;
