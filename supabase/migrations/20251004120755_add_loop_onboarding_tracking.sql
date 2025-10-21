/*
  # LOOP Onboarding Tracking System

  ## Overview
  Tracks user onboarding progress through the LOOP™ system to ensure first-time users receive proper education about features.

  ## New Tables
  
  ### `loop_onboarding_status`
  - `user_id` (uuid, primary key, references auth.users)
  - `has_completed_tour` (boolean) - Whether user completed full onboarding tour
  - `tour_completed_at` (timestamptz) - When tour was completed
  - `tour_skipped` (boolean) - Whether user skipped the tour
  - `tour_skipped_at` (timestamptz) - When tour was skipped
  - `times_reopened_help` (integer) - How many times user accessed help overlay
  - `last_help_accessed_at` (timestamptz) - Last time help was accessed
  - `tabs_explored` (jsonb) - Which LOOP tabs user has visited
  - `created_at` (timestamptz) - Record creation time
  - `updated_at` (timestamptz) - Last update time

  ## Security
  - Enable RLS on all tables
  - Users can only read/update their own onboarding status
*/

-- Create loop_onboarding_status table
CREATE TABLE IF NOT EXISTS loop_onboarding_status (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  has_completed_tour boolean DEFAULT false,
  tour_completed_at timestamptz,
  tour_skipped boolean DEFAULT false,
  tour_skipped_at timestamptz,
  times_reopened_help integer DEFAULT 0,
  last_help_accessed_at timestamptz,
  tabs_explored jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE loop_onboarding_status ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own onboarding status"
  ON loop_onboarding_status FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own onboarding status"
  ON loop_onboarding_status FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own onboarding status"
  ON loop_onboarding_status FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_loop_onboarding_user_id ON loop_onboarding_status(user_id);
CREATE INDEX IF NOT EXISTS idx_loop_onboarding_completed ON loop_onboarding_status(has_completed_tour);

-- Update trigger
CREATE OR REPLACE FUNCTION update_loop_onboarding_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER loop_onboarding_updated_at
  BEFORE UPDATE ON loop_onboarding_status
  FOR EACH ROW
  EXECUTE FUNCTION update_loop_onboarding_updated_at();
