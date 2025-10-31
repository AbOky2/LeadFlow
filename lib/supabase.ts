import { createClient } from '@supabase/supabase-js';
import { config } from './config';

/**
 * Supabase client for client-side operations
 * Uses the anon key with RLS enabled
 */
export const supabase = createClient(
  config.supabase.url,
  config.supabase.anonKey,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  }
);

/**
 * Supabase admin client for server-side operations
 * Uses the service role key, bypasses RLS
 * ⚠️ Use only in API routes or server components
 */
export const supabaseAdmin = createClient(
  config.supabase.url,
  config.supabase.serviceRoleKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
);

/**
 * Database helper functions
 * Note: We use Clerk for authentication, Supabase only for data storage
 */
export const db = {
  /**
   * Create a new user in the database
   * Called when a user signs up via Clerk
   */
  async createUser(user: { id: string; email: string }) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .insert({
        id: user.id,
        email: user.email,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },
  /**
   * Fetch all leads for a user
   */
  async getLeads(userId: string) {
    const { data, error } = await supabaseAdmin
      .from('leads')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching leads:', error);
      throw error;
    }
    return data || [];
  },

  /**
   * Create a new lead
   */
  async createLead(lead: {
    name: string;
    job: string;
    company: string;
    linkedinUrl: string;
    lastPost?: string;
    avatar?: string;
    userId: string;
  }) {
    const { data, error } = await supabaseAdmin
      .from('leads')
      .insert({
        name: lead.name,
        job: lead.job,
        company: lead.company,
        linkedin_url: lead.linkedinUrl,
        last_post: lead.lastPost,
        avatar: lead.avatar,
        user_id: lead.userId,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating lead:', error);
      throw error;
    }
    return data;
  },

  /**
   * Get a single lead by ID
   */
  async getLead(leadId: string, userId: string) {
    const { data, error } = await supabaseAdmin
      .from('leads')
      .select('*')
      .eq('id', leadId)
      .eq('user_id', userId)
      .single();

    if (error) {
      console.error('Error fetching lead:', error);
      throw error;
    }
    return data;
  },

  /**
   * Save a generated message
   */
  async saveMessage(message: {
    leadId: string;
    content: string;
    prompt: string;
    model: string;
    userId: string;
  }) {
    const { data, error } = await supabase
      .from('messages')
      .insert({
        lead_id: message.leadId,
        content: message.content,
        prompt: message.prompt,
        model: message.model,
        user_id: message.userId,
        status: 'draft',
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Get messages for a lead
   */
  async getMessages(leadId: string, userId: string) {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('lead_id', leadId)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  /**
   * Update user profile
   */
  async updateUser(userId: string, updates: {
    linkedinConnected?: boolean;
    linkedinAccessToken?: string;
    stripeCustomerId?: string;
    subscriptionStatus?: string;
    subscriptionEndsAt?: Date;
  }) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Get user by ID
   */
  async getUser(userId: string) {
    const { data, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
    return data;
  },
};

