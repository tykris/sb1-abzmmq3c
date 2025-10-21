import { supabase } from '../lib/supabase';

// Types
export interface HoldRequest {
  id: string;
  requested_by: string;
  vendor_id?: string;
  preferred_start_date: string;
  preferred_end_date: string;
  is_flexible: boolean;
  flexible_range_days: number;
  event_type: string;
  event_title: string;
  event_description?: string;
  expected_attendance?: number;
  estimated_budget?: number;
  preferred_location_type?: string;
  preferred_venue_name?: string;
  hold_status: 'pending' | 'reviewing' | 'approved' | 'rejected' | 'expired' | 'converted' | 'cancelled';
  hold_duration_hours: number;
  hold_approved_at?: string;
  hold_expires_at?: string;
  priority_score: number;
  is_urgent: boolean;
  urgency_reason?: string;
  assigned_operator_id?: string;
  operator_notes?: string;
  approved_by?: string;
  approved_at?: string;
  rejection_reason?: string;
  rejected_by?: string;
  rejected_at?: string;
  suggested_alternative_dates: any[];
  converted_event_id?: string;
  converted_at?: string;
  request_source: string;
  created_at: string;
  updated_at: string;
}

export interface AvailabilityBlock {
  id: string;
  start_date: string;
  end_date: string;
  block_type: 'available' | 'blocked' | 'limited' | 'preferred';
  max_events_per_day?: number;
  max_events_total?: number;
  current_events_count: number;
  allowed_event_types: string[];
  blocked_event_types: string[];
  block_reason?: string;
  operator_notes?: string;
  is_internal_note: boolean;
  is_recurring: boolean;
  recurrence_pattern?: string;
  recurrence_end_date?: string;
  created_by: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AvailabilityCheck {
  is_available: boolean;
  is_blocked: boolean;
  existing_events_count: number;
  approved_holds_count: number;
  capacity_limits: {
    max_events_per_day?: number;
    max_events_total?: number;
    current_events_count?: number;
  };
  checked_at: string;
}

export class CalendarEngine {
  // Check date availability
  static async checkAvailability(
    startDate: Date,
    endDate: Date,
    eventType?: string
  ): Promise<AvailabilityCheck | null> {
    try {
      const { data, error } = await supabase.rpc('check_date_availability', {
        p_start_date: startDate.toISOString(),
        p_end_date: endDate.toISOString(),
        p_event_type: eventType || null
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error checking availability:', error);
      return null;
    }
  }

  // Create hold request
  static async createHoldRequest(request: Partial<HoldRequest>): Promise<HoldRequest | null> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      // Calculate priority score if budget provided
      let priorityScore = 50;
      if (request.estimated_budget) {
        const { data: score } = await supabase.rpc('calculate_hold_priority', {
          p_estimated_budget: request.estimated_budget,
          p_is_urgent: request.is_urgent || false,
          p_expected_attendance: request.expected_attendance || 0
        });
        if (score) priorityScore = score;
      }

      const { data, error } = await supabase
        .from('calendar_hold_requests')
        .insert({
          ...request,
          requested_by: user.id,
          priority_score: priorityScore,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating hold request:', error);
      return null;
    }
  }

  // Get hold requests (filtered by user role)
  static async getHoldRequests(filters?: {
    status?: string;
    vendorId?: string;
    operatorId?: string;
    urgent?: boolean;
  }): Promise<HoldRequest[]> {
    try {
      let query = supabase
        .from('calendar_hold_requests')
        .select('*')
        .order('priority_score', { ascending: false })
        .order('created_at', { ascending: false });

      if (filters?.status) {
        query = query.eq('hold_status', filters.status);
      }

      if (filters?.vendorId) {
        query = query.eq('vendor_id', filters.vendorId);
      }

      if (filters?.operatorId) {
        query = query.eq('assigned_operator_id', filters.operatorId);
      }

      if (filters?.urgent) {
        query = query.eq('is_urgent', true);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching hold requests:', error);
      return [];
    }
  }

  // Update hold request status
  static async updateHoldStatus(
    requestId: string,
    status: HoldRequest['hold_status'],
    operatorNotes?: string,
    rejectionReason?: string
  ): Promise<boolean> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const updates: any = {
        hold_status: status,
        updated_at: new Date().toISOString(),
      };

      if (operatorNotes) {
        updates.operator_notes = operatorNotes;
      }

      if (status === 'reviewing') {
        updates.assigned_operator_id = user.id;
        updates.review_started_at = new Date().toISOString();
      }

      if (status === 'approved') {
        updates.approved_by = user.id;
        updates.approved_at = new Date().toISOString();
        updates.review_completed_at = new Date().toISOString();
      }

      if (status === 'rejected') {
        updates.rejected_by = user.id;
        updates.rejected_at = new Date().toISOString();
        updates.rejection_reason = rejectionReason;
        updates.review_completed_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from('calendar_hold_requests')
        .update(updates)
        .eq('id', requestId);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error updating hold status:', error);
      return false;
    }
  }

  // Convert hold to confirmed event
  static async convertHoldToEvent(
    holdRequestId: string,
    eventDetails: any
  ): Promise<string | null> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      // Get hold request
      const { data: holdRequest, error: holdError } = await supabase
        .from('calendar_hold_requests')
        .select('*')
        .eq('id', holdRequestId)
        .single();

      if (holdError || !holdRequest) throw new Error('Hold request not found');

      if (holdRequest.hold_status !== 'approved') {
        throw new Error('Can only convert approved holds');
      }

      // Create event
      const { data: event, error: eventError } = await supabase
        .from('calendar_events')
        .insert({
          ...eventDetails,
          hold_request_id: holdRequestId,
          is_from_hold: true,
          availability_verified_at: new Date().toISOString(),
          availability_verified_by: user.id,
          created_by: holdRequest.requested_by,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (eventError) throw eventError;

      // Update hold request
      await supabase
        .from('calendar_hold_requests')
        .update({
          hold_status: 'converted',
          converted_event_id: event.id,
          converted_at: new Date().toISOString(),
        })
        .eq('id', holdRequestId);

      return event.id;
    } catch (error) {
      console.error('Error converting hold to event:', error);
      return null;
    }
  }

  // Expire old holds (call periodically)
  static async expireOldHolds(): Promise<number> {
    try {
      await supabase.rpc('expire_old_holds');
      return 1; // Success
    } catch (error) {
      console.error('Error expiring holds:', error);
      return 0;
    }
  }

  // Get expiring holds (within next N hours)
  static async getExpiringHolds(withinHours: number = 24): Promise<HoldRequest[]> {
    try {
      const expirationThreshold = new Date();
      expirationThreshold.setHours(expirationThreshold.getHours() + withinHours);

      const { data, error } = await supabase
        .from('calendar_hold_requests')
        .select('*')
        .eq('hold_status', 'approved')
        .lte('hold_expires_at', expirationThreshold.toISOString())
        .is('converted_event_id', null)
        .order('hold_expires_at', { ascending: true });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching expiring holds:', error);
      return [];
    }
  }

  // Manage availability blocks
  static async createAvailabilityBlock(block: Partial<AvailabilityBlock>): Promise<boolean> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('calendar_availability_blocks')
        .insert({
          ...block,
          created_by: user.id,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error creating availability block:', error);
      return false;
    }
  }

  static async getAvailabilityBlocks(activeOnly: boolean = true): Promise<AvailabilityBlock[]> {
    try {
      let query = supabase
        .from('calendar_availability_blocks')
        .select('*')
        .order('start_date', { ascending: true });

      if (activeOnly) {
        query = query.eq('is_active', true);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching availability blocks:', error);
      return [];
    }
  }

  static async updateAvailabilityBlock(
    blockId: string,
    updates: Partial<AvailabilityBlock>
  ): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('calendar_availability_blocks')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', blockId);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error updating availability block:', error);
      return false;
    }
  }

  // Generate .ics file content
  static generateICSFile(events: any[]): string {
    const formatDate = (date: string) => {
      return new Date(date).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const escapeICS = (text: string) => {
      return text.replace(/[,;\\]/g, '\\$&').replace(/\n/g, '\\n');
    };

    let ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//FinePOSEY//Calendar Engine//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:FinePOSEY Events',
      'X-WR-TIMEZONE:UTC',
    ];

    events.forEach(event => {
      ics.push('BEGIN:VEVENT');
      ics.push(`UID:${event.id}@fineposey.com`);
      ics.push(`DTSTAMP:${formatDate(event.created_at)}`);
      ics.push(`DTSTART:${formatDate(event.start_date)}`);
      ics.push(`DTEND:${formatDate(event.end_date)}`);
      ics.push(`SUMMARY:${escapeICS(event.title)}`);

      if (event.description) {
        ics.push(`DESCRIPTION:${escapeICS(event.description)}`);
      }

      if (event.location_name) {
        ics.push(`LOCATION:${escapeICS(event.location_name)}`);
      }

      ics.push(`STATUS:${event.status.toUpperCase()}`);
      ics.push(`CATEGORIES:${event.event_type.toUpperCase()}`);
      ics.push('END:VEVENT');
    });

    ics.push('END:VCALENDAR');

    return ics.join('\r\n');
  }

  // Download .ics file
  static downloadICSFile(events: any[], filename: string = 'fineposey-calendar.ics') {
    const icsContent = this.generateICSFile(events);
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Calculate time until expiration
  static getTimeUntilExpiration(expiresAt: string): {
    hours: number;
    minutes: number;
    seconds: number;
    total_seconds: number;
    is_expired: boolean;
  } {
    const now = new Date().getTime();
    const expiration = new Date(expiresAt).getTime();
    const diff = expiration - now;

    if (diff <= 0) {
      return {
        hours: 0,
        minutes: 0,
        seconds: 0,
        total_seconds: 0,
        is_expired: true,
      };
    }

    const total_seconds = Math.floor(diff / 1000);
    const hours = Math.floor(total_seconds / 3600);
    const minutes = Math.floor((total_seconds % 3600) / 60);
    const seconds = total_seconds % 60;

    return {
      hours,
      minutes,
      seconds,
      total_seconds,
      is_expired: false,
    };
  }

  // Format time remaining as string
  static formatTimeRemaining(expiresAt: string): string {
    const time = this.getTimeUntilExpiration(expiresAt);

    if (time.is_expired) {
      return 'Expired';
    }

    if (time.hours > 24) {
      const days = Math.floor(time.hours / 24);
      return `${days}d ${time.hours % 24}h`;
    }

    if (time.hours > 0) {
      return `${time.hours}h ${time.minutes}m`;
    }

    if (time.minutes > 0) {
      return `${time.minutes}m ${time.seconds}s`;
    }

    return `${time.seconds}s`;
  }
}
