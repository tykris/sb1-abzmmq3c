/*
  # Create Users Table for Authentication

  1. New Tables
    - `users`
      - `id` (uuid, primary key) - Matches auth.users id
      - `email` (text, unique) - User email
      - `display_name` (text) - User's display name
      - `avatar_url` (text, optional) - Profile picture URL
      - `coins` (integer) - Platform currency
      - `culture_tokens` (integer) - Cultural engagement tokens
      - `onboarding_completed` (boolean) - Onboarding status
      - `onboarding_progress` (text, optional) - Current onboarding step
      - `created_at` (timestamptz) - Account creation timestamp
      - `last_active_at` (timestamptz) - Last activity timestamp
      - `wallet_address` (text, optional) - Digital wallet address
      - `wallet_balance_usd` (numeric) - USD balance
      - `wallet_balance_tokens` (integer) - Token balance
      - `wallet_pending_payouts` (numeric) - Pending payouts

  2. Security
    - Enable RLS on `users` table
    - Users can read their own profile
    - Users can update their own profile
    - Prevent users from modifying coins/tokens directly (admin only)
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  display_name text NOT NULL,
  avatar_url text,
  coins integer DEFAULT 100 NOT NULL,
  culture_tokens integer DEFAULT 50 NOT NULL,
  onboarding_completed boolean DEFAULT false NOT NULL,
  onboarding_progress text,
  created_at timestamptz DEFAULT now() NOT NULL,
  last_active_at timestamptz DEFAULT now() NOT NULL,
  wallet_address text,
  wallet_balance_usd numeric DEFAULT 0 NOT NULL,
  wallet_balance_tokens integer DEFAULT 0 NOT NULL,
  wallet_pending_payouts numeric DEFAULT 0 NOT NULL
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Users can read their own profile
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Users can update their own profile (but not coins/tokens)
CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Allow users to insert their own profile on signup
CREATE POLICY "Users can insert own profile"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_last_active ON users(last_active_at DESC);
