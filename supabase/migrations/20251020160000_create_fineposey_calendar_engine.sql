/*
  # FinePOSEY Calendar Engine™

  ## Overview
  A cultural orchestration calendar that understands context, taste, LOOP memory,
  event hierarchies, and visual storytelling - not just scheduling.

  ## Core Philosophy
  - Time as a cultural layer, not just scheduling
  - Events connected to Clone Tree lineage, LOOP memory, wardrobe, media
  - Contextual metadata: taste profiles, budget layers, vendor involvement
  - Real-time sync with visibility controls

  ## New Tables

  ### `calendar_events`
  The core event table with rich cultural context
  - Event basics (title, description, dates, location)
  - Cultural context (event_type, cultural_tags, taste_profile)
  - Budget and vendor tracking
  - Visibility controls (internal, vendor-shared, public)
  - Clone Tree and LOOP connections

  ### `calendar_event_guests`
  Guest management with cultural roles
  - Standard guest data (RSVP, attendance)
  - Cultural roles (host, co-host, organizer, guest, performer, vendor)
  - Wardrobe connections
  - Media capture permissions

  ### `calendar_event_vendors`
  Vendor involvement tracking
  - Vendor assignments with categories
  - Status tracking (invited, confirmed, completed, cancelled)
  - Payment and contract tracking
  - Performance ratings

  ### `calendar_event_media`
  Media and memory connections
  - Link to LOOP memories
  - Clone Tree ancestry
  - POV content created during event
  - FacePin appearances

  ### `calendar_event_budgets`
  Budget tracking per event
  - Planned vs actual spending
  - Category breakdowns
  - Vendor payments
  - Sponsorship offsets

  ### `calendar_recurring_patterns`
  Recurring event templates
  - Flexible recurrence rules
  - Exception dates
  - Template inheritance

  ### `calendar_visibility_rules`
  Fine-grained visibility control
  - Who can see what (internal, vendors, public)
  - Time-based visibility (before/after event)
  - Role-based access

  ## Event Types
  - personal: Birthday, Anniversary, Date Night
  - social: Party, Gathering, Meetup
  - cultural: Festival, Cultural Celebration, Holiday
  - travel: Vacation, Trip, Getaway
  - wedding: Wedding, Reception, Rehearsal
  - business: Meeting, Conference, Launch
  - content: Photoshoot, Recording, Campaign
  - seasonal: Seasonal collection events

  ## Visibility Levels
  - internal_only: Only event creator and invited guests
  - vendor_shared: Shared with assigned vendors
  - community_visible: Visible to FinePOSEY community
  - public_highlight: Featured publicly

  ## Security
  - Enable RLS on all tables
  - Users can only manage their own events
  - Vendors can see events they're assigned to
  - Visibility rules enforced at database level
*/

-- Calendar Events (Core Table)
CREATE TABLE IF NOT EXISTS calendar_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Basic Event Info
  title text NOT NULL,
  description text,
  event_type text NOT NULL CHECK (event_type IN (
    'personal', 'social', 'cultural', 'travel', 'wedding',
    'business', 'content', 'seasonal'
  )),

  -- Date & Time
  start_date timestamptz NOT NULL,
  end_date timestamptz NOT NULL,
  is_all_day boolean DEFAULT false,
  timezone text DEFAULT 'UTC',

  -- Location
  location_name text,
  location_address text,
  location_coordinates jsonb, -- {lat, lng}
  venue_type text, -- 'indoor', 'outdoor', 'virtual', 'hybrid'

  -- Cultural Context
  cultural_tags text[] DEFAULT '{}', -- African, Asian, Western, etc.
  taste_profile_id uuid, -- Link to user's taste profile
  vibe text, -- 'luxury', 'casual', 'trendy', 'classic', 'intimate', 'grand'
  dress_code text, -- 'formal', 'semi-formal', 'casual', 'themed'

  -- Budget & Financial
  estimated_budget decimal(10,2),
  actual_spend decimal(10,2) DEFAULT 0,
  currency text DEFAULT 'USD',
  budget_category_split jsonb DEFAULT '{}'::jsonb, -- {venue: 40%, catering: 30%, etc}

  -- Capacity
  expected_attendance integer,
  max_capacity integer,
  current_rsvp_count integer DEFAULT 0,

  -- Visibility & Privacy
  visibility text DEFAULT 'internal_only' CHECK (visibility IN (
    'internal_only', 'vendor_shared', 'community_visible', 'public_highlight'
  )),
  is_featured boolean DEFAULT false,
  is_archived boolean DEFAULT false,

  -- Recurrence
  is_recurring boolean DEFAULT false,
  recurrence_pattern_id uuid, -- References calendar_recurring_patterns
  parent_event_id uuid REFERENCES calendar_events(id), -- For recurring instances

  -- LOOP Memory & Clone Tree Integration
  loop_memory_id uuid, -- Link to LOOP memory
  clone_tree_root_id uuid, -- Original event that inspired this
  has_content_capture boolean DEFAULT false,
  content_licensing_terms jsonb DEFAULT '{
    "content_capture_allowed": true,
    "commercial_usage": false,
    "attribution_required": true,
    "face_pin_required": true
  }'::jsonb,

  -- Status
  status text DEFAULT 'planning' CHECK (status IN (
    'idea', 'planning', 'confirmed', 'in_progress', 'completed', 'cancelled'
  )),
  cancellation_reason text,

  -- Metadata
  custom_fields jsonb DEFAULT '{}'::jsonb,
  color_theme text DEFAULT '#FF69B4', -- Event color for calendar display
  cover_image_url text,

  -- PARA Integration
  para_canvas_id uuid, -- Link to PARA planning canvas
  para_card_id uuid, -- Specific card on canvas

  -- Ownership
  created_by uuid REFERENCES auth.users(id) NOT NULL,
  organization_id uuid, -- For business/vendor events

  -- Timestamps
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  completed_at timestamptz,

  -- Constraints
  CHECK (end_date >= start_date)
);

-- Calendar Event Guests
CREATE TABLE IF NOT EXISTS calendar_event_guests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid REFERENCES calendar_events(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id),

  -- Guest Info
  guest_name text NOT NULL, -- For non-registered users
  guest_email text,
  guest_phone text,

  -- Cultural Role
  role text DEFAULT 'guest' CHECK (role IN (
    'host', 'co_host', 'organizer', 'guest', 'plus_one',
    'performer', 'vendor', 'vip', 'child'
  )),

  -- RSVP Status
  rsvp_status text DEFAULT 'pending' CHECK (rsvp_status IN (
    'pending', 'accepted', 'declined', 'maybe', 'no_response'
  )),
  rsvp_responded_at timestamptz,

  -- Attendance
  attended boolean,
  check_in_time timestamptz,
  check_out_time timestamptz,

  -- Preferences
  dietary_restrictions text[] DEFAULT '{}',
  accessibility_needs text[] DEFAULT '{}',
  plus_ones_allowed integer DEFAULT 0,
  plus_ones_attending integer DEFAULT 0,

  -- Wardrobe & Media
  wardrobe_capsule_id uuid, -- Planned outfit
  face_pin_id uuid, -- FacePin identity
  content_consent boolean DEFAULT false,
  content_consent_timestamp timestamptz,

  -- Communication
  invitation_sent_at timestamptz,
  reminder_sent_at timestamptz,
  thank_you_sent_at timestamptz,

  -- Metadata
  notes text,
  custom_fields jsonb DEFAULT '{}'::jsonb,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Calendar Event Vendors
CREATE TABLE IF NOT EXISTS calendar_event_vendors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid REFERENCES calendar_events(id) ON DELETE CASCADE NOT NULL,
  vendor_id uuid REFERENCES vendors(id) NOT NULL,

  -- Vendor Role
  vendor_category text NOT NULL CHECK (vendor_category IN (
    'venue', 'catering', 'photographer', 'videographer',
    'dj', 'band', 'florist', 'decorator', 'planner',
    'transportation', 'accommodation', 'entertainment'
  )),

  -- Status
  status text DEFAULT 'invited' CHECK (status IN (
    'invited', 'proposal_sent', 'negotiating', 'confirmed',
    'in_progress', 'completed', 'cancelled'
  )),

  -- Contract & Payment
  contract_signed boolean DEFAULT false,
  contract_url text,
  contract_signed_at timestamptz,

  quoted_price decimal(10,2),
  final_price decimal(10,2),
  deposit_amount decimal(10,2),
  deposit_paid boolean DEFAULT false,
  deposit_paid_at timestamptz,
  final_payment_paid boolean DEFAULT false,
  final_payment_paid_at timestamptz,

  -- Performance
  performance_rating decimal(2,1), -- 1.0 to 5.0
  performance_notes text,
  would_recommend boolean,

  -- LOOP Licensing
  loop_licensing_accepted boolean DEFAULT false,
  content_discount_applied boolean DEFAULT false,
  content_discount_percentage decimal(5,2),

  -- RFP Integration
  rfp_id uuid, -- Link to para_rfps
  offer_id uuid, -- Link to vendor_offers

  -- Metadata
  notes text,
  internal_notes text, -- Only visible to event organizers

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Calendar Event Media
CREATE TABLE IF NOT EXISTS calendar_event_media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid REFERENCES calendar_events(id) ON DELETE CASCADE NOT NULL,

  -- Media Type
  media_type text NOT NULL CHECK (media_type IN (
    'photo', 'video', 'pov_story', 'highlight_folder', 'loop_memory'
  )),

  -- Storage
  media_url text NOT NULL,
  thumbnail_url text,
  duration_seconds integer, -- For videos

  -- LOOP & Clone Tree
  loop_memory_id uuid,
  clone_tree_node_id uuid,
  is_original_content boolean DEFAULT true,
  parent_content_id uuid REFERENCES calendar_event_media(id),

  -- FacePin
  face_pins_detected uuid[] DEFAULT '{}', -- Array of face_pin IDs
  auto_tagged boolean DEFAULT false,

  -- Licensing
  licensing_tier text DEFAULT 'personal' CHECK (licensing_tier IN (
    'personal', 'community', 'commercial', 'exclusive'
  )),
  royalty_split jsonb DEFAULT '{}'::jsonb, -- {user_id: percentage}

  -- Metadata
  caption text,
  tags text[] DEFAULT '{}',
  location_tagged text,
  taken_at timestamptz,

  -- Visibility
  is_public boolean DEFAULT false,
  is_featured boolean DEFAULT false,

  -- Engagement
  views_count integer DEFAULT 0,
  likes_count integer DEFAULT 0,
  clones_count integer DEFAULT 0,

  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Calendar Event Budgets
CREATE TABLE IF NOT EXISTS calendar_event_budgets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid REFERENCES calendar_events(id) ON DELETE CASCADE NOT NULL,

  -- Budget Category
  category text NOT NULL CHECK (category IN (
    'venue', 'catering', 'entertainment', 'decorations',
    'photography', 'transportation', 'accommodation',
    'attire', 'gifts', 'miscellaneous'
  )),

  -- Amounts
  planned_amount decimal(10,2) NOT NULL,
  actual_amount decimal(10,2) DEFAULT 0,
  deposit_amount decimal(10,2) DEFAULT 0,
  remaining_balance decimal(10,2),

  -- Vendor
  vendor_id uuid REFERENCES vendors(id),
  payment_status text DEFAULT 'pending' CHECK (payment_status IN (
    'pending', 'deposit_paid', 'partially_paid', 'fully_paid', 'refunded'
  )),

  -- Sponsorship
  is_sponsored boolean DEFAULT false,
  sponsor_brand_id uuid,
  sponsor_amount decimal(10,2),
  sponsorship_terms jsonb,

  -- Payment Tracking
  payment_due_date date,
  payment_method text,
  payment_reference text,

  -- Notes
  notes text,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Calendar Recurring Patterns
CREATE TABLE IF NOT EXISTS calendar_recurring_patterns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Recurrence Rules
  frequency text NOT NULL CHECK (frequency IN (
    'daily', 'weekly', 'monthly', 'yearly'
  )),
  interval integer DEFAULT 1, -- Every N days/weeks/months/years

  -- Days of Week (for weekly)
  days_of_week integer[] DEFAULT '{}', -- 0=Sunday, 6=Saturday

  -- Day of Month (for monthly)
  day_of_month integer, -- 1-31
  week_of_month integer, -- 1-5 (1=first, 5=last)

  -- Months (for yearly)
  months integer[] DEFAULT '{}', -- 1-12

  -- End Conditions
  end_type text DEFAULT 'never' CHECK (end_type IN (
    'never', 'after_occurrences', 'on_date'
  )),
  occurrences integer, -- For 'after_occurrences'
  end_date date, -- For 'on_date'

  -- Exceptions
  exception_dates date[] DEFAULT '{}', -- Dates to skip

  -- Template
  is_template boolean DEFAULT false,
  template_name text,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Calendar Visibility Rules
CREATE TABLE IF NOT EXISTS calendar_visibility_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid REFERENCES calendar_events(id) ON DELETE CASCADE NOT NULL,

  -- Who Can See
  visible_to text NOT NULL CHECK (visible_to IN (
    'creator_only', 'invited_guests', 'assigned_vendors',
    'community', 'public', 'specific_users', 'specific_roles'
  )),

  -- Specific Access
  user_ids uuid[] DEFAULT '{}', -- For 'specific_users'
  roles text[] DEFAULT '{}', -- For 'specific_roles'

  -- What They Can See
  can_see_guest_list boolean DEFAULT false,
  can_see_budget boolean DEFAULT false,
  can_see_vendors boolean DEFAULT false,
  can_see_media boolean DEFAULT true,
  can_see_location boolean DEFAULT true,

  -- Time-Based Visibility
  visible_from timestamptz,
  visible_until timestamptz,
  auto_archive_after_days integer DEFAULT 90,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE calendar_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_event_guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_event_vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_event_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_event_budgets ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_recurring_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_visibility_rules ENABLE ROW LEVEL SECURITY;

-- RLS Policies for calendar_events
CREATE POLICY "Users can create their own events"
  ON calendar_events FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can view their own events"
  ON calendar_events FOR SELECT
  TO authenticated
  USING (
    created_by = auth.uid() OR
    id IN (
      SELECT event_id FROM calendar_event_guests
      WHERE user_id = auth.uid()
    ) OR
    id IN (
      SELECT event_id FROM calendar_event_vendors
      WHERE vendor_id IN (
        SELECT id FROM vendors WHERE created_by = auth.uid()
      )
    ) OR
    visibility IN ('community_visible', 'public_highlight')
  );

CREATE POLICY "Users can update their own events"
  ON calendar_events FOR UPDATE
  TO authenticated
  USING (created_by = auth.uid())
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Users can delete their own events"
  ON calendar_events FOR DELETE
  TO authenticated
  USING (created_by = auth.uid());

-- RLS Policies for calendar_event_guests
CREATE POLICY "Event creators can manage guests"
  ON calendar_event_guests FOR ALL
  TO authenticated
  USING (
    event_id IN (
      SELECT id FROM calendar_events WHERE created_by = auth.uid()
    )
  )
  WITH CHECK (
    event_id IN (
      SELECT id FROM calendar_events WHERE created_by = auth.uid()
    )
  );

CREATE POLICY "Guests can view their own guest record"
  ON calendar_event_guests FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- RLS Policies for calendar_event_vendors
CREATE POLICY "Event creators can manage vendors"
  ON calendar_event_vendors FOR ALL
  TO authenticated
  USING (
    event_id IN (
      SELECT id FROM calendar_events WHERE created_by = auth.uid()
    )
  )
  WITH CHECK (
    event_id IN (
      SELECT id FROM calendar_events WHERE created_by = auth.uid()
    )
  );

CREATE POLICY "Vendors can view their assignments"
  ON calendar_event_vendors FOR SELECT
  TO authenticated
  USING (
    vendor_id IN (
      SELECT id FROM vendors WHERE created_by = auth.uid()
    )
  );

-- RLS Policies for calendar_event_media
CREATE POLICY "Users can view event media based on visibility"
  ON calendar_event_media FOR SELECT
  TO authenticated
  USING (
    is_public = true OR
    created_by = auth.uid() OR
    event_id IN (
      SELECT id FROM calendar_events WHERE created_by = auth.uid()
    ) OR
    event_id IN (
      SELECT event_id FROM calendar_event_guests WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Event participants can add media"
  ON calendar_event_media FOR INSERT
  TO authenticated
  WITH CHECK (
    created_by = auth.uid() AND (
      event_id IN (
        SELECT id FROM calendar_events WHERE created_by = auth.uid()
      ) OR
      event_id IN (
        SELECT event_id FROM calendar_event_guests
        WHERE user_id = auth.uid() AND attended = true
      )
    )
  );

-- RLS Policies for calendar_event_budgets
CREATE POLICY "Event creators can manage budgets"
  ON calendar_event_budgets FOR ALL
  TO authenticated
  USING (
    event_id IN (
      SELECT id FROM calendar_events WHERE created_by = auth.uid()
    )
  )
  WITH CHECK (
    event_id IN (
      SELECT id FROM calendar_events WHERE created_by = auth.uid()
    )
  );

-- RLS Policies for calendar_recurring_patterns
CREATE POLICY "Users can manage their own recurring patterns"
  ON calendar_recurring_patterns FOR ALL
  TO authenticated
  USING (
    id IN (
      SELECT recurrence_pattern_id FROM calendar_events WHERE created_by = auth.uid()
    )
  );

-- RLS Policies for calendar_visibility_rules
CREATE POLICY "Event creators can manage visibility rules"
  ON calendar_visibility_rules FOR ALL
  TO authenticated
  USING (
    event_id IN (
      SELECT id FROM calendar_events WHERE created_by = auth.uid()
    )
  )
  WITH CHECK (
    event_id IN (
      SELECT id FROM calendar_events WHERE created_by = auth.uid()
    )
  );

-- Indexes for Performance
CREATE INDEX idx_calendar_events_created_by ON calendar_events(created_by);
CREATE INDEX idx_calendar_events_dates ON calendar_events(start_date, end_date);
CREATE INDEX idx_calendar_events_status ON calendar_events(status);
CREATE INDEX idx_calendar_events_visibility ON calendar_events(visibility);
CREATE INDEX idx_calendar_events_type ON calendar_events(event_type);
CREATE INDEX idx_calendar_event_guests_user ON calendar_event_guests(user_id);
CREATE INDEX idx_calendar_event_guests_event ON calendar_event_guests(event_id);
CREATE INDEX idx_calendar_event_vendors_vendor ON calendar_event_vendors(vendor_id);
CREATE INDEX idx_calendar_event_vendors_event ON calendar_event_vendors(event_id);
CREATE INDEX idx_calendar_event_media_event ON calendar_event_media(event_id);
CREATE INDEX idx_calendar_event_budgets_event ON calendar_event_budgets(event_id);

-- Functions for automatic timestamp updates
CREATE OR REPLACE FUNCTION update_calendar_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers
CREATE TRIGGER update_calendar_events_updated_at
  BEFORE UPDATE ON calendar_events
  FOR EACH ROW
  EXECUTE FUNCTION update_calendar_updated_at();

CREATE TRIGGER update_calendar_event_guests_updated_at
  BEFORE UPDATE ON calendar_event_guests
  FOR EACH ROW
  EXECUTE FUNCTION update_calendar_updated_at();

CREATE TRIGGER update_calendar_event_vendors_updated_at
  BEFORE UPDATE ON calendar_event_vendors
  FOR EACH ROW
  EXECUTE FUNCTION update_calendar_updated_at();

CREATE TRIGGER update_calendar_event_media_updated_at
  BEFORE UPDATE ON calendar_event_media
  FOR EACH ROW
  EXECUTE FUNCTION update_calendar_updated_at();

CREATE TRIGGER update_calendar_event_budgets_updated_at
  BEFORE UPDATE ON calendar_event_budgets
  FOR EACH ROW
  EXECUTE FUNCTION update_calendar_updated_at();
