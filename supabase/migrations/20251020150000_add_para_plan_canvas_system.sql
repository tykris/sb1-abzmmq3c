/*
  # PARA™ Plan Canvas System - Living Workspace for Trip Planning

  1. New Tables
    - `para_plan_canvas` - Main plan workspace
      - `id` (uuid, primary key)
      - `user_id` (uuid, references users)
      - `seasonal_plan_id` (uuid, references seasonal_plan_contexts)
      - `title` (text) - "Morocco Summer 2025"
      - `status` (text) - draft, active, completed, archived
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
      - `version` (integer) - Current version number
      - `is_archived` (boolean)

    - `para_plan_versions` - A/B plan versioning
      - `id` (uuid, primary key)
      - `canvas_id` (uuid, references para_plan_canvas)
      - `version_number` (integer)
      - `version_name` (text) - "Budget Option", "Premium Option"
      - `snapshot_data` (jsonb) - Full plan state
      - `created_at` (timestamptz)
      - `created_by` (uuid, references users)

    - `para_itinerary_spine` - Day-by-day timeline
      - `id` (uuid, primary key)
      - `canvas_id` (uuid, references para_plan_canvas)
      - `day_number` (integer) - 0 = Day 0, 1 = Day 1, etc
      - `date` (date) - Actual calendar date
      - `title` (text) - "Arrival Day", "Marrakech Exploration"
      - `notes` (text)
      - `sort_order` (integer)

    - `para_plan_cards` - 8 card types
      - `id` (uuid, primary key)
      - `canvas_id` (uuid, references para_plan_canvas)
      - `spine_day_id` (uuid, references para_itinerary_spine, nullable)
      - `card_type` (text) - flights, stay, ground, activities, dining, insurance, wardrobe, content_plan
      - `title` (text)
      - `description` (text)
      - `card_data` (jsonb) - Type-specific data
      - `estimated_cost` (decimal)
      - `actual_cost` (decimal, nullable)
      - `status` (text) - planned, booked, confirmed, completed
      - `ai_ranking_score` (decimal) - Taste AI score
      - `rationale` (text) - Why PARA suggested this
      - `position` (integer) - Card position in day
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `para_collaborators` - Multi-user planning
      - `id` (uuid, primary key)
      - `canvas_id` (uuid, references para_plan_canvas)
      - `user_id` (uuid, references users)
      - `role` (text) - owner, editor, viewer, cost_splitter
      - `permissions` (jsonb) - {can_edit: true, can_book: false, can_invite: false}
      - `cost_split_percentage` (decimal) - 50.00 = 50%
      - `invited_at` (timestamptz)
      - `accepted_at` (timestamptz, nullable)
      - `invited_by` (uuid, references users)

    - `para_rationale_thread` - AI explanations
      - `id` (uuid, primary key)
      - `canvas_id` (uuid, references para_plan_canvas)
      - `card_id` (uuid, references para_plan_cards, nullable)
      - `message_type` (text) - suggestion, explanation, trade_off, question, answer
      - `author` (text) - para_ai, user, system
      - `content` (text)
      - `reasoning_data` (jsonb) - AI reasoning details
      - `parent_id` (uuid, references para_rationale_thread, nullable) - For threading
      - `created_at` (timestamptz)

    - `para_wardrobe_pack_plan` - Wardrobe AI integration
      - `id` (uuid, primary key)
      - `canvas_id` (uuid, references para_plan_canvas)
      - `day_number` (integer)
      - `occasion` (text) - "Beach day", "Fine dining", "City tour"
      - `outfit_items` (jsonb) - [{item_id, product_id, name, image}]
      - `weather_fit` (boolean)
      - `dress_code_fit` (boolean)
      - `packed` (boolean)
      - `notes` (text)
      - `created_at` (timestamptz)

    - `para_notification_reminders` - Smart alerts
      - `id` (uuid, primary key)
      - `canvas_id` (uuid, references para_plan_canvas)
      - `reminder_type` (text) - passport, visa, shots, booking_window, price_alert, deadline
      - `title` (text)
      - `message` (text)
      - `trigger_date` (timestamptz)
      - `is_sent` (boolean)
      - `is_dismissed` (boolean)
      - `priority` (text) - critical, high, medium, low
      - `action_url` (text, nullable)
      - `created_at` (timestamptz)

    - `para_orchestrator_runs` - AI orchestration logs
      - `id` (uuid, primary key)
      - `canvas_id` (uuid, references para_plan_canvas)
      - `input_data` (jsonb) - C0 + P + B inputs
      - `output_plan` (jsonb) - Generated plan
      - `taste_ai_scores` (jsonb) - Ranking scores
      - `trendmap_data` (jsonb) - Localized picks
      - `family_graph_adjustments` (jsonb) - Age-fit activities
      - `execution_time_ms` (integer)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Owner can read/write their plans
    - Collaborators can read/write based on permissions
    - AI can write rationale threads
*/

-- Main Plan Canvas
CREATE TABLE IF NOT EXISTS para_plan_canvas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  seasonal_plan_id uuid REFERENCES seasonal_plan_contexts(id) ON DELETE SET NULL,
  title text NOT NULL,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', completed', 'archived')),
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,
  version integer DEFAULT 1 NOT NULL,
  is_archived boolean DEFAULT false NOT NULL
);

ALTER TABLE para_plan_canvas ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own canvas"
  ON para_plan_canvas FOR SELECT
  TO authenticated
  USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM para_collaborators
      WHERE para_collaborators.canvas_id = para_plan_canvas.id
      AND para_collaborators.user_id = auth.uid()
      AND para_collaborators.accepted_at IS NOT NULL
    )
  );

CREATE POLICY "Users can create own canvas"
  ON para_plan_canvas FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own canvas"
  ON para_plan_canvas FOR UPDATE
  TO authenticated
  USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM para_collaborators
      WHERE para_collaborators.canvas_id = para_plan_canvas.id
      AND para_collaborators.user_id = auth.uid()
      AND para_collaborators.accepted_at IS NOT NULL
      AND para_collaborators.permissions->>'can_edit' = 'true'
    )
  );

-- Plan Versions (A/B drafts)
CREATE TABLE IF NOT EXISTS para_plan_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canvas_id uuid REFERENCES para_plan_canvas(id) ON DELETE CASCADE NOT NULL,
  version_number integer NOT NULL,
  version_name text NOT NULL,
  snapshot_data jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now() NOT NULL,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL
);

ALTER TABLE para_plan_versions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read versions of accessible canvas"
  ON para_plan_versions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_plan_versions.canvas_id
      AND (
        para_plan_canvas.user_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM para_collaborators
          WHERE para_collaborators.canvas_id = para_plan_canvas.id
          AND para_collaborators.user_id = auth.uid()
          AND para_collaborators.accepted_at IS NOT NULL
        )
      )
    )
  );

CREATE POLICY "Users can create versions"
  ON para_plan_versions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = created_by);

-- Itinerary Spine (Day lanes)
CREATE TABLE IF NOT EXISTS para_itinerary_spine (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canvas_id uuid REFERENCES para_plan_canvas(id) ON DELETE CASCADE NOT NULL,
  day_number integer NOT NULL,
  date date NOT NULL,
  title text NOT NULL,
  notes text,
  sort_order integer NOT NULL
);

ALTER TABLE para_itinerary_spine ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read spine of accessible canvas"
  ON para_itinerary_spine FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_itinerary_spine.canvas_id
      AND (
        para_plan_canvas.user_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM para_collaborators
          WHERE para_collaborators.canvas_id = para_plan_canvas.id
          AND para_collaborators.user_id = auth.uid()
          AND para_collaborators.accepted_at IS NOT NULL
        )
      )
    )
  );

CREATE POLICY "Users can manage spine"
  ON para_itinerary_spine FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_itinerary_spine.canvas_id
      AND (
        para_plan_canvas.user_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM para_collaborators
          WHERE para_collaborators.canvas_id = para_plan_canvas.id
          AND para_collaborators.user_id = auth.uid()
          AND para_collaborators.accepted_at IS NOT NULL
          AND para_collaborators.permissions->>'can_edit' = 'true'
        )
      )
    )
  );

-- Plan Cards (8 types)
CREATE TABLE IF NOT EXISTS para_plan_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canvas_id uuid REFERENCES para_plan_canvas(id) ON DELETE CASCADE NOT NULL,
  spine_day_id uuid REFERENCES para_itinerary_spine(id) ON DELETE SET NULL,
  card_type text NOT NULL CHECK (card_type IN ('flights', 'stay', 'ground', 'activities', 'dining', 'insurance', 'wardrobe', 'content_plan')),
  title text NOT NULL,
  description text,
  card_data jsonb NOT NULL DEFAULT '{}',
  estimated_cost decimal(10,2) DEFAULT 0,
  actual_cost decimal(10,2),
  status text NOT NULL DEFAULT 'planned' CHECK (status IN ('planned', 'booked', 'confirmed', 'completed')),
  ai_ranking_score decimal(5,2) DEFAULT 0,
  rationale text,
  position integer DEFAULT 0,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE para_plan_cards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read cards of accessible canvas"
  ON para_plan_cards FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_plan_cards.canvas_id
      AND (
        para_plan_canvas.user_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM para_collaborators
          WHERE para_collaborators.canvas_id = para_plan_canvas.id
          AND para_collaborators.user_id = auth.uid()
          AND para_collaborators.accepted_at IS NOT NULL
        )
      )
    )
  );

CREATE POLICY "Users can manage cards"
  ON para_plan_cards FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_plan_cards.canvas_id
      AND (
        para_plan_canvas.user_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM para_collaborators
          WHERE para_collaborators.canvas_id = para_plan_canvas.id
          AND para_collaborators.user_id = auth.uid()
          AND para_collaborators.accepted_at IS NOT NULL
          AND para_collaborators.permissions->>'can_edit' = 'true'
        )
      )
    )
  );

-- Collaborators
CREATE TABLE IF NOT EXISTS para_collaborators (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canvas_id uuid REFERENCES para_plan_canvas(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role text NOT NULL CHECK (role IN ('owner', 'editor', 'viewer', 'cost_splitter')),
  permissions jsonb NOT NULL DEFAULT '{"can_edit": false, "can_book": false, "can_invite": false}',
  cost_split_percentage decimal(5,2) DEFAULT 0 CHECK (cost_split_percentage >= 0 AND cost_split_percentage <= 100),
  invited_at timestamptz DEFAULT now() NOT NULL,
  accepted_at timestamptz,
  invited_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  UNIQUE(canvas_id, user_id)
);

ALTER TABLE para_collaborators ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read collaborators of accessible canvas"
  ON para_collaborators FOR SELECT
  TO authenticated
  USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_collaborators.canvas_id
      AND para_plan_canvas.user_id = auth.uid()
    )
  );

CREATE POLICY "Owners can manage collaborators"
  ON para_collaborators FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_collaborators.canvas_id
      AND para_plan_canvas.user_id = auth.uid()
    )
  );

-- Rationale Thread
CREATE TABLE IF NOT EXISTS para_rationale_thread (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canvas_id uuid REFERENCES para_plan_canvas(id) ON DELETE CASCADE NOT NULL,
  card_id uuid REFERENCES para_plan_cards(id) ON DELETE CASCADE,
  message_type text NOT NULL CHECK (message_type IN ('suggestion', 'explanation', 'trade_off', 'question', 'answer')),
  author text NOT NULL CHECK (author IN ('para_ai', 'user', 'system')),
  content text NOT NULL,
  reasoning_data jsonb DEFAULT '{}',
  parent_id uuid REFERENCES para_rationale_thread(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE para_rationale_thread ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read rationale of accessible canvas"
  ON para_rationale_thread FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_rationale_thread.canvas_id
      AND (
        para_plan_canvas.user_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM para_collaborators
          WHERE para_collaborators.canvas_id = para_plan_canvas.id
          AND para_collaborators.user_id = auth.uid()
          AND para_collaborators.accepted_at IS NOT NULL
        )
      )
    )
  );

CREATE POLICY "Users can add rationale messages"
  ON para_rationale_thread FOR INSERT
  TO authenticated
  WITH CHECK (
    author = 'user' AND
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_rationale_thread.canvas_id
      AND (
        para_plan_canvas.user_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM para_collaborators
          WHERE para_collaborators.canvas_id = para_plan_canvas.id
          AND para_collaborators.user_id = auth.uid()
          AND para_collaborators.accepted_at IS NOT NULL
        )
      )
    )
  );

-- Wardrobe Pack Plan
CREATE TABLE IF NOT EXISTS para_wardrobe_pack_plan (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canvas_id uuid REFERENCES para_plan_canvas(id) ON DELETE CASCADE NOT NULL,
  day_number integer NOT NULL,
  occasion text NOT NULL,
  outfit_items jsonb NOT NULL DEFAULT '[]',
  weather_fit boolean DEFAULT true,
  dress_code_fit boolean DEFAULT true,
  packed boolean DEFAULT false,
  notes text,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE para_wardrobe_pack_plan ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read pack plan of accessible canvas"
  ON para_wardrobe_pack_plan FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_wardrobe_pack_plan.canvas_id
      AND (
        para_plan_canvas.user_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM para_collaborators
          WHERE para_collaborators.canvas_id = para_plan_canvas.id
          AND para_collaborators.user_id = auth.uid()
          AND para_collaborators.accepted_at IS NOT NULL
        )
      )
    )
  );

CREATE POLICY "Users can manage pack plan"
  ON para_wardrobe_pack_plan FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_wardrobe_pack_plan.canvas_id
      AND (
        para_plan_canvas.user_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM para_collaborators
          WHERE para_collaborators.canvas_id = para_plan_canvas.id
          AND para_collaborators.user_id = auth.uid()
          AND para_collaborators.accepted_at IS NOT NULL
          AND para_collaborators.permissions->>'can_edit' = 'true'
        )
      )
    )
  );

-- Notification Reminders
CREATE TABLE IF NOT EXISTS para_notification_reminders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canvas_id uuid REFERENCES para_plan_canvas(id) ON DELETE CASCADE NOT NULL,
  reminder_type text NOT NULL CHECK (reminder_type IN ('passport', 'visa', 'shots', 'booking_window', 'price_alert', 'deadline')),
  title text NOT NULL,
  message text NOT NULL,
  trigger_date timestamptz NOT NULL,
  is_sent boolean DEFAULT false,
  is_dismissed boolean DEFAULT false,
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('critical', 'high', 'medium', 'low')),
  action_url text,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE para_notification_reminders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read reminders of accessible canvas"
  ON para_notification_reminders FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_notification_reminders.canvas_id
      AND (
        para_plan_canvas.user_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM para_collaborators
          WHERE para_collaborators.canvas_id = para_plan_canvas.id
          AND para_collaborators.user_id = auth.uid()
          AND para_collaborators.accepted_at IS NOT NULL
        )
      )
    )
  );

CREATE POLICY "System can manage reminders"
  ON para_notification_reminders FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_notification_reminders.canvas_id
      AND para_plan_canvas.user_id = auth.uid()
    )
  );

-- Orchestrator Runs (AI logs)
CREATE TABLE IF NOT EXISTS para_orchestrator_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canvas_id uuid REFERENCES para_plan_canvas(id) ON DELETE CASCADE NOT NULL,
  input_data jsonb NOT NULL DEFAULT '{}',
  output_plan jsonb NOT NULL DEFAULT '{}',
  taste_ai_scores jsonb DEFAULT '{}',
  trendmap_data jsonb DEFAULT '{}',
  family_graph_adjustments jsonb DEFAULT '{}',
  execution_time_ms integer DEFAULT 0,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE para_orchestrator_runs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read orchestrator runs of own canvas"
  ON para_orchestrator_runs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM para_plan_canvas
      WHERE para_plan_canvas.id = para_orchestrator_runs.canvas_id
      AND para_plan_canvas.user_id = auth.uid()
    )
  );

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_para_plan_canvas_user_id ON para_plan_canvas(user_id);
CREATE INDEX IF NOT EXISTS idx_para_plan_canvas_seasonal_plan_id ON para_plan_canvas(seasonal_plan_id);
CREATE INDEX IF NOT EXISTS idx_para_plan_versions_canvas_id ON para_plan_versions(canvas_id);
CREATE INDEX IF NOT EXISTS idx_para_itinerary_spine_canvas_id ON para_itinerary_spine(canvas_id);
CREATE INDEX IF NOT EXISTS idx_para_plan_cards_canvas_id ON para_plan_cards(canvas_id);
CREATE INDEX IF NOT EXISTS idx_para_plan_cards_spine_day_id ON para_plan_cards(spine_day_id);
CREATE INDEX IF NOT EXISTS idx_para_collaborators_canvas_id ON para_collaborators(canvas_id);
CREATE INDEX IF NOT EXISTS idx_para_collaborators_user_id ON para_collaborators(user_id);
CREATE INDEX IF NOT EXISTS idx_para_rationale_thread_canvas_id ON para_rationale_thread(canvas_id);
CREATE INDEX IF NOT EXISTS idx_para_rationale_thread_card_id ON para_rationale_thread(card_id);
CREATE INDEX IF NOT EXISTS idx_para_wardrobe_pack_plan_canvas_id ON para_wardrobe_pack_plan(canvas_id);
CREATE INDEX IF NOT EXISTS idx_para_notification_reminders_canvas_id ON para_notification_reminders(canvas_id);
CREATE INDEX IF NOT EXISTS idx_para_orchestrator_runs_canvas_id ON para_orchestrator_runs(canvas_id);
