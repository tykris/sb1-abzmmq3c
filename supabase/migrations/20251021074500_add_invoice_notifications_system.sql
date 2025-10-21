/*
  # Invoice Notifications System

  1. Tables
    - `invoice_notification_events` - Event log for all invoice actions
    - `invoice_notification_preferences` - User notification settings
    - `invoice_notification_queue` - Pending notifications to send

  2. Notification Types
    - Invoice sent (to payer)
    - Invoice viewed (to sender, optional)
    - Invoice paid (to sender + split recipients)
    - Split acceptance pending (to pending recipients)
    - Split accepted/rejected (to sender)
    - Escrow auto-revert (to sender)
    - Overdue reminders (24h before, on due, 24h after)
    - Payment failed (to both parties)

  3. Delivery Channels
    - In-app notifications
    - Email (optional)
    - SMS (optional)
    - Push notifications (optional)

  4. Features
    - Event-driven notifications
    - Configurable preferences per user
    - Queue system for batching
    - Retry logic for failed deliveries
*/

-- Invoice Notification Events Table
CREATE TABLE IF NOT EXISTS invoice_notification_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id uuid NOT NULL REFERENCES remote_invoices(id) ON DELETE CASCADE,
  event_type text NOT NULL CHECK (event_type IN (
    'sent',
    'viewed',
    'paid',
    'split_pending',
    'split_accepted',
    'split_rejected',
    'escrow_revert',
    'reminder_24h_before',
    'reminder_due',
    'reminder_24h_after',
    'payment_failed',
    'cancelled',
    'expired'
  )),
  recipient_user_id uuid NOT NULL,
  recipient_type text NOT NULL CHECK (recipient_type IN ('sender', 'payer', 'split_recipient')),
  title text NOT NULL,
  message text NOT NULL,
  data jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Invoice Notification Preferences Table
CREATE TABLE IF NOT EXISTS invoice_notification_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,

  -- Event toggles
  notify_on_sent boolean DEFAULT false, -- Sender gets notified when invoice is sent
  notify_on_viewed boolean DEFAULT true, -- Sender gets notified when payer views
  notify_on_paid boolean DEFAULT true, -- Sender gets notified when paid
  notify_on_split_pending boolean DEFAULT true, -- Split recipient gets acceptance request
  notify_on_split_decision boolean DEFAULT true, -- Sender gets notified of accept/reject
  notify_on_escrow_revert boolean DEFAULT true, -- Sender gets notified of auto-revert
  notify_on_overdue boolean DEFAULT true, -- Payer gets overdue reminders

  -- Channel preferences
  in_app_enabled boolean DEFAULT true,
  email_enabled boolean DEFAULT true,
  sms_enabled boolean DEFAULT false,
  push_enabled boolean DEFAULT true,

  -- Timing preferences
  reminder_24h_before boolean DEFAULT true,
  reminder_on_due boolean DEFAULT true,
  reminder_24h_after boolean DEFAULT true,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),

  UNIQUE(user_id)
);

-- Invoice Notification Queue Table
CREATE TABLE IF NOT EXISTS invoice_notification_queue (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid NOT NULL REFERENCES invoice_notification_events(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  channel text NOT NULL CHECK (channel IN ('in_app', 'email', 'sms', 'push')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed', 'cancelled')),

  -- Delivery details
  scheduled_at timestamptz DEFAULT now(),
  sent_at timestamptz,
  failed_at timestamptz,
  retry_count integer DEFAULT 0,
  max_retries integer DEFAULT 3,
  error_message text,

  -- Message content
  title text NOT NULL,
  message text NOT NULL,
  data jsonb DEFAULT '{}',

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE invoice_notification_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_notification_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_notification_queue ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Notification Events
CREATE POLICY "Users can view own notification events"
  ON invoice_notification_events FOR SELECT
  TO authenticated
  USING (recipient_user_id = auth.uid());

CREATE POLICY "System can insert notification events"
  ON invoice_notification_events FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- RLS Policies: Preferences
CREATE POLICY "Users can view own preferences"
  ON invoice_notification_preferences FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can update own preferences"
  ON invoice_notification_preferences FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can insert own preferences"
  ON invoice_notification_preferences FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- RLS Policies: Queue
CREATE POLICY "Users can view own queued notifications"
  ON invoice_notification_queue FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "System can manage notification queue"
  ON invoice_notification_queue FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Function: Create notification event
CREATE OR REPLACE FUNCTION create_invoice_notification(
  p_invoice_id uuid,
  p_event_type text,
  p_recipient_user_id uuid,
  p_recipient_type text,
  p_title text,
  p_message text,
  p_data jsonb DEFAULT '{}'
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_event_id uuid;
  v_preferences invoice_notification_preferences%ROWTYPE;
  v_should_notify boolean;
BEGIN
  -- Create event
  INSERT INTO invoice_notification_events (
    invoice_id,
    event_type,
    recipient_user_id,
    recipient_type,
    title,
    message,
    data
  )
  VALUES (
    p_invoice_id,
    p_event_type,
    p_recipient_user_id,
    p_recipient_type,
    p_title,
    p_message,
    p_data
  )
  RETURNING id INTO v_event_id;

  -- Get user preferences (create default if not exists)
  SELECT * INTO v_preferences
  FROM invoice_notification_preferences
  WHERE user_id = p_recipient_user_id;

  IF NOT FOUND THEN
    INSERT INTO invoice_notification_preferences (user_id)
    VALUES (p_recipient_user_id)
    RETURNING * INTO v_preferences;
  END IF;

  -- Check if should notify based on event type and preferences
  v_should_notify := CASE p_event_type
    WHEN 'sent' THEN v_preferences.notify_on_sent
    WHEN 'viewed' THEN v_preferences.notify_on_viewed
    WHEN 'paid' THEN v_preferences.notify_on_paid
    WHEN 'split_pending' THEN v_preferences.notify_on_split_pending
    WHEN 'split_accepted', 'split_rejected' THEN v_preferences.notify_on_split_decision
    WHEN 'escrow_revert' THEN v_preferences.notify_on_escrow_revert
    WHEN 'reminder_24h_before', 'reminder_due', 'reminder_24h_after' THEN v_preferences.notify_on_overdue
    ELSE true
  END;

  IF v_should_notify THEN
    -- Queue in-app notification
    IF v_preferences.in_app_enabled THEN
      INSERT INTO invoice_notification_queue (
        event_id, user_id, channel, title, message, data
      )
      VALUES (
        v_event_id, p_recipient_user_id, 'in_app', p_title, p_message, p_data
      );
    END IF;

    -- Queue email notification
    IF v_preferences.email_enabled THEN
      INSERT INTO invoice_notification_queue (
        event_id, user_id, channel, title, message, data
      )
      VALUES (
        v_event_id, p_recipient_user_id, 'email', p_title, p_message, p_data
      );
    END IF;

    -- Queue SMS notification (if enabled)
    IF v_preferences.sms_enabled THEN
      INSERT INTO invoice_notification_queue (
        event_id, user_id, channel, title, message, data
      )
      VALUES (
        v_event_id, p_recipient_user_id, 'sms', p_title, p_message, p_data
      );
    END IF;
  END IF;

  RETURN v_event_id;
END;
$$;

-- Function: Trigger notification on invoice state change
CREATE OR REPLACE FUNCTION trigger_invoice_notifications()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_title text;
  v_message text;
BEGIN
  -- Invoice sent notification (to payer)
  IF NEW.status = 'sent' AND (OLD.status IS NULL OR OLD.status = 'draft') THEN
    v_title := format('Invoice from %s', NEW.sender_name);
    v_message := format('%s sent you an invoice for %s $%.2f',
      NEW.sender_handle, NEW.currency, NEW.amount);

    IF NEW.recipient_user_id IS NOT NULL THEN
      PERFORM create_invoice_notification(
        NEW.id, 'sent', NEW.recipient_user_id, 'payer',
        v_title, v_message,
        jsonb_build_object('invoice_number', NEW.invoice_number, 'amount', NEW.amount)
      );
    END IF;
  END IF;

  -- Invoice viewed notification (to sender)
  IF NEW.status = 'viewed' AND (OLD.status IS NULL OR OLD.status = 'sent') THEN
    v_title := 'Invoice Viewed';
    v_message := format('Your invoice %s was viewed by the recipient', NEW.invoice_number);

    PERFORM create_invoice_notification(
      NEW.id, 'viewed', NEW.sender_user_id, 'sender',
      v_title, v_message,
      jsonb_build_object('invoice_number', NEW.invoice_number)
    );
  END IF;

  -- Invoice paid notification (to sender)
  IF NEW.status = 'paid' AND (OLD.status IS NULL OR OLD.status IN ('viewed', 'sent', 'payment_processing')) THEN
    v_title := 'Invoice Paid!';
    v_message := format('Invoice %s has been paid. Funds are being processed.', NEW.invoice_number);

    PERFORM create_invoice_notification(
      NEW.id, 'paid', NEW.sender_user_id, 'sender',
      v_title, v_message,
      jsonb_build_object(
        'invoice_number', NEW.invoice_number,
        'amount', NEW.amount,
        'net_distributable', NEW.net_distributable
      )
    );
  END IF;

  RETURN NEW;
END;
$$;

-- Attach trigger to remote_invoices
DROP TRIGGER IF EXISTS invoice_state_change_notification ON remote_invoices;
CREATE TRIGGER invoice_state_change_notification
  AFTER UPDATE ON remote_invoices
  FOR EACH ROW
  WHEN (OLD.status IS DISTINCT FROM NEW.status)
  EXECUTE FUNCTION trigger_invoice_notifications();

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_notification_events_recipient ON invoice_notification_events(recipient_user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notification_events_invoice ON invoice_notification_events(invoice_id, event_type);
CREATE INDEX IF NOT EXISTS idx_notification_queue_user_status ON invoice_notification_queue(user_id, status, scheduled_at);
CREATE INDEX IF NOT EXISTS idx_notification_queue_pending ON invoice_notification_queue(status, scheduled_at) WHERE status = 'pending';

-- Comments
COMMENT ON TABLE invoice_notification_events IS 'Event log for all invoice-related notifications';
COMMENT ON TABLE invoice_notification_preferences IS 'Per-user notification preferences for invoices';
COMMENT ON TABLE invoice_notification_queue IS 'Queue for pending notifications to be delivered';
COMMENT ON FUNCTION create_invoice_notification IS 'Creates notification event and queues delivery based on user preferences';
COMMENT ON FUNCTION trigger_invoice_notifications IS 'Automatically creates notifications when invoice status changes';
