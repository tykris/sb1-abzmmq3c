import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';

// Types
export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  event_type: 'personal' | 'social' | 'cultural' | 'travel' | 'wedding' | 'business' | 'content' | 'seasonal';
  start_date: string;
  end_date: string;
  is_all_day: boolean;
  timezone: string;
  location_name?: string;
  location_address?: string;
  location_coordinates?: { lat: number; lng: number };
  venue_type?: 'indoor' | 'outdoor' | 'virtual' | 'hybrid';
  cultural_tags: string[];
  taste_profile_id?: string;
  vibe?: string;
  dress_code?: string;
  estimated_budget?: number;
  actual_spend?: number;
  currency: string;
  expected_attendance?: number;
  max_capacity?: number;
  current_rsvp_count: number;
  visibility: 'internal_only' | 'vendor_shared' | 'community_visible' | 'public_highlight';
  is_featured: boolean;
  is_archived: boolean;
  is_recurring: boolean;
  recurrence_pattern_id?: string;
  parent_event_id?: string;
  loop_memory_id?: string;
  clone_tree_root_id?: string;
  has_content_capture: boolean;
  content_licensing_terms: any;
  status: 'idea' | 'planning' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  color_theme: string;
  cover_image_url?: string;
  para_canvas_id?: string;
  para_card_id?: string;
  created_by: string;
  organization_id?: string;
  created_at: string;
  updated_at: string;
  completed_at?: string;
}

export interface CalendarEventGuest {
  id: string;
  event_id: string;
  user_id?: string;
  guest_name: string;
  guest_email?: string;
  role: 'host' | 'co_host' | 'organizer' | 'guest' | 'plus_one' | 'performer' | 'vendor' | 'vip' | 'child';
  rsvp_status: 'pending' | 'accepted' | 'declined' | 'maybe' | 'no_response';
  attended?: boolean;
  dietary_restrictions: string[];
  accessibility_needs: string[];
  wardrobe_capsule_id?: string;
  content_consent: boolean;
}

export interface CalendarEventVendor {
  id: string;
  event_id: string;
  vendor_id: string;
  vendor_category: string;
  status: 'invited' | 'proposal_sent' | 'negotiating' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  contract_signed: boolean;
  quoted_price?: number;
  final_price?: number;
  deposit_paid: boolean;
  final_payment_paid: boolean;
  performance_rating?: number;
  loop_licensing_accepted: boolean;
}

interface CalendarContextType {
  events: CalendarEvent[];
  loading: boolean;
  error: string | null;

  // Event CRUD
  fetchEvents: (startDate?: Date, endDate?: Date) => Promise<void>;
  createEvent: (event: Partial<CalendarEvent>) => Promise<CalendarEvent | null>;
  updateEvent: (id: string, updates: Partial<CalendarEvent>) => Promise<boolean>;
  deleteEvent: (id: string) => Promise<boolean>;

  // Event Management
  getEventById: (id: string) => CalendarEvent | undefined;
  getEventsByType: (type: string) => CalendarEvent[];
  getEventsByDateRange: (start: Date, end: Date) => CalendarEvent[];
  getUpcomingEvents: (limit?: number) => CalendarEvent[];
  getFeaturedEvents: () => CalendarEvent[];

  // Guests
  addGuest: (eventId: string, guest: Partial<CalendarEventGuest>) => Promise<boolean>;
  updateGuestRSVP: (guestId: string, status: string) => Promise<boolean>;
  getEventGuests: (eventId: string) => Promise<CalendarEventGuest[]>;

  // Vendors
  assignVendor: (eventId: string, vendorData: Partial<CalendarEventVendor>) => Promise<boolean>;
  updateVendorStatus: (vendorId: string, status: string) => Promise<boolean>;
  getEventVendors: (eventId: string) => Promise<CalendarEventVendor[]>;

  // Filters & Views
  filterEvents: (filters: EventFilters) => CalendarEvent[];
  setViewMode: (mode: 'month' | 'week' | 'day' | 'list') => void;
  viewMode: 'month' | 'week' | 'day' | 'list';
}

interface EventFilters {
  type?: string;
  status?: string;
  visibility?: string;
  startDate?: Date;
  endDate?: Date;
  searchQuery?: string;
}

const CalendarContext = createContext<CalendarContextType | undefined>(undefined);

export function CalendarProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day' | 'list'>('month');

  // Fetch events
  const fetchEvents = async (startDate?: Date, endDate?: Date) => {
    try {
      setLoading(true);
      setError(null);

      let query = supabase
        .from('calendar_events')
        .select('*')
        .eq('is_archived', false)
        .order('start_date', { ascending: true });

      if (startDate) {
        query = query.gte('start_date', startDate.toISOString());
      }

      if (endDate) {
        query = query.lte('end_date', endDate.toISOString());
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      setEvents(data || []);
    } catch (err: any) {
      setError(err.message);
      console.error('Error fetching events:', err);
    } finally {
      setLoading(false);
    }
  };

  // Create event
  const createEvent = async (event: Partial<CalendarEvent>): Promise<CalendarEvent | null> => {
    try {
      setError(null);

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const newEvent = {
        ...event,
        created_by: user.id,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const { data, error: insertError } = await supabase
        .from('calendar_events')
        .insert(newEvent)
        .select()
        .single();

      if (insertError) throw insertError;

      setEvents([...events, data]);
      return data;
    } catch (err: any) {
      setError(err.message);
      console.error('Error creating event:', err);
      return null;
    }
  };

  // Update event
  const updateEvent = async (id: string, updates: Partial<CalendarEvent>): Promise<boolean> => {
    try {
      setError(null);

      const { error: updateError } = await supabase
        .from('calendar_events')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (updateError) throw updateError;

      setEvents(events.map(e => e.id === id ? { ...e, ...updates } : e));
      return true;
    } catch (err: any) {
      setError(err.message);
      console.error('Error updating event:', err);
      return false;
    }
  };

  // Delete event
  const deleteEvent = async (id: string): Promise<boolean> => {
    try {
      setError(null);

      const { error: deleteError } = await supabase
        .from('calendar_events')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;

      setEvents(events.filter(e => e.id !== id));
      return true;
    } catch (err: any) {
      setError(err.message);
      console.error('Error deleting event:', err);
      return false;
    }
  };

  // Get event by ID
  const getEventById = (id: string): CalendarEvent | undefined => {
    return events.find(e => e.id === id);
  };

  // Get events by type
  const getEventsByType = (type: string): CalendarEvent[] => {
    return events.filter(e => e.event_type === type);
  };

  // Get events by date range
  const getEventsByDateRange = (start: Date, end: Date): CalendarEvent[] => {
    return events.filter(e => {
      const eventStart = new Date(e.start_date);
      const eventEnd = new Date(e.end_date);
      return eventStart >= start && eventEnd <= end;
    });
  };

  // Get upcoming events
  const getUpcomingEvents = (limit: number = 10): CalendarEvent[] => {
    const now = new Date();
    return events
      .filter(e => new Date(e.start_date) >= now && e.status !== 'cancelled')
      .sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime())
      .slice(0, limit);
  };

  // Get featured events
  const getFeaturedEvents = (): CalendarEvent[] => {
    return events.filter(e => e.is_featured);
  };

  // Add guest
  const addGuest = async (eventId: string, guest: Partial<CalendarEventGuest>): Promise<boolean> => {
    try {
      setError(null);

      const { error: insertError } = await supabase
        .from('calendar_event_guests')
        .insert({ ...guest, event_id: eventId });

      if (insertError) throw insertError;

      return true;
    } catch (err: any) {
      setError(err.message);
      console.error('Error adding guest:', err);
      return false;
    }
  };

  // Update guest RSVP
  const updateGuestRSVP = async (guestId: string, status: string): Promise<boolean> => {
    try {
      setError(null);

      const { error: updateError } = await supabase
        .from('calendar_event_guests')
        .update({ rsvp_status: status, rsvp_responded_at: new Date().toISOString() })
        .eq('id', guestId);

      if (updateError) throw updateError;

      return true;
    } catch (err: any) {
      setError(err.message);
      console.error('Error updating RSVP:', err);
      return false;
    }
  };

  // Get event guests
  const getEventGuests = async (eventId: string): Promise<CalendarEventGuest[]> => {
    try {
      const { data, error: fetchError } = await supabase
        .from('calendar_event_guests')
        .select('*')
        .eq('event_id', eventId);

      if (fetchError) throw fetchError;

      return data || [];
    } catch (err: any) {
      console.error('Error fetching guests:', err);
      return [];
    }
  };

  // Assign vendor
  const assignVendor = async (eventId: string, vendorData: Partial<CalendarEventVendor>): Promise<boolean> => {
    try {
      setError(null);

      const { error: insertError } = await supabase
        .from('calendar_event_vendors')
        .insert({ ...vendorData, event_id: eventId });

      if (insertError) throw insertError;

      return true;
    } catch (err: any) {
      setError(err.message);
      console.error('Error assigning vendor:', err);
      return false;
    }
  };

  // Update vendor status
  const updateVendorStatus = async (vendorId: string, status: string): Promise<boolean> => {
    try {
      setError(null);

      const { error: updateError } = await supabase
        .from('calendar_event_vendors')
        .update({ status })
        .eq('id', vendorId);

      if (updateError) throw updateError;

      return true;
    } catch (err: any) {
      setError(err.message);
      console.error('Error updating vendor status:', err);
      return false;
    }
  };

  // Get event vendors
  const getEventVendors = async (eventId: string): Promise<CalendarEventVendor[]> => {
    try {
      const { data, error: fetchError } = await supabase
        .from('calendar_event_vendors')
        .select('*')
        .eq('event_id', eventId);

      if (fetchError) throw fetchError;

      return data || [];
    } catch (err: any) {
      console.error('Error fetching vendors:', err);
      return [];
    }
  };

  // Filter events
  const filterEvents = (filters: EventFilters): CalendarEvent[] => {
    return events.filter(event => {
      if (filters.type && event.event_type !== filters.type) return false;
      if (filters.status && event.status !== filters.status) return false;
      if (filters.visibility && event.visibility !== filters.visibility) return false;
      if (filters.startDate && new Date(event.start_date) < filters.startDate) return false;
      if (filters.endDate && new Date(event.end_date) > filters.endDate) return false;
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        return (
          event.title.toLowerCase().includes(query) ||
          event.description?.toLowerCase().includes(query) ||
          event.location_name?.toLowerCase().includes(query)
        );
      }
      return true;
    });
  };

  // Initialize - fetch upcoming events
  useEffect(() => {
    const now = new Date();
    const threeMonthsLater = new Date();
    threeMonthsLater.setMonth(threeMonthsLater.getMonth() + 3);

    fetchEvents(now, threeMonthsLater);
  }, []);

  const value: CalendarContextType = {
    events,
    loading,
    error,
    fetchEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    getEventById,
    getEventsByType,
    getEventsByDateRange,
    getUpcomingEvents,
    getFeaturedEvents,
    addGuest,
    updateGuestRSVP,
    getEventGuests,
    assignVendor,
    updateVendorStatus,
    getEventVendors,
    filterEvents,
    setViewMode,
    viewMode,
  };

  return (
    <CalendarContext.Provider value={value}>
      {children}
    </CalendarContext.Provider>
  );
}

export function useCalendar() {
  const context = useContext(CalendarContext);
  if (context === undefined) {
    throw new Error('useCalendar must be used within a CalendarProvider');
  }
  return context;
}
