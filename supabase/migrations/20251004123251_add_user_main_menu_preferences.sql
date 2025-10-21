/*
  # User Main Menu Preferences System

  ## Overview
  Stores user preferences for the main menu personalization including location, timezone, display preferences, and quick access settings.

  ## New Tables
  
  ### `user_main_menu_preferences`
  - `user_id` (uuid, primary key, references auth.users)
  - `display_name` (text) - User's preferred display name
  - `city` (text) - User's current city
  - `country` (text) - User's current country
  - `timezone` (text) - IANA timezone identifier
  - `use_24h_time` (boolean) - Whether to display 24-hour time format
  - `compact_layout` (boolean) - Whether to use compact layout
  - `quick_access_pages` (jsonb) - Array of frequently accessed pages
  - `notification_preferences` (jsonb) - Notification display preferences
  - `theme_preference` (text) - Theme setting (dark, light, auto)
  - `created_at` (timestamptz) - Record creation time
  - `updated_at` (timestamptz) - Last update time

  ### `user_notifications`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `title` (text) - Notification title
  - `body` (text) - Notification content
  - `icon_type` (text) - Icon identifier
  - `action_page` (text) - Page to navigate to on click
  - `is_read` (boolean) - Whether notification has been read
  - `created_at` (timestamptz) - When notification was created

  ## Security
  - Enable RLS on all tables
  - Users can only read/update their own preferences
  - Users can only access their own notifications
*/

-- Create user_main_menu_preferences table
CREATE TABLE IF NOT EXISTS user_main_menu_preferences (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text DEFAULT '',
  city text DEFAULT 'Melbourne',
  country text DEFAULT 'Australia',
  timezone text DEFAULT 'Australia/Melbourne',
  use_24h_time boolean DEFAULT true,
  compact_layout boolean DEFAULT false,
  quick_access_pages jsonb DEFAULT '[]'::jsonb,
  notification_preferences jsonb DEFAULT '{"show_unread_badge": true, "group_by_type": false}'::jsonb,
  theme_preference text DEFAULT 'dark',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create user_notifications table
CREATE TABLE IF NOT EXISTS user_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  body text NOT NULL,
  icon_type text DEFAULT 'bell',
  action_page text,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE user_main_menu_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_main_menu_preferences
CREATE POLICY "Users can view own main menu preferences"
  ON user_main_menu_preferences FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own main menu preferences"
  ON user_main_menu_preferences FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own main menu preferences"
  ON user_main_menu_preferences FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for user_notifications
CREATE POLICY "Users can view own notifications"
  ON user_notifications FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON user_notifications FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_user_main_menu_preferences_user_id ON user_main_menu_preferences(user_id);
CREATE INDEX IF NOT EXISTS idx_user_notifications_user_id ON user_notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_user_notifications_is_read ON user_notifications(is_read);
CREATE INDEX IF NOT EXISTS idx_user_notifications_created_at ON user_notifications(created_at DESC);

-- Update trigger for preferences
CREATE OR REPLACE FUNCTION update_user_main_menu_preferences_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER user_main_menu_preferences_updated_at
  BEFORE UPDATE ON user_main_menu_preferences
  FOR EACH ROW
  EXECUTE FUNCTION update_user_main_menu_preferences_updated_at();
