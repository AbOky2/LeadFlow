-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
-- Note: id comes from Clerk, not auto-generated
CREATE TABLE users (
  id TEXT PRIMARY KEY, -- Clerk user ID
  email TEXT UNIQUE NOT NULL,
  linkedin_connected BOOLEAN DEFAULT false,
  linkedin_access_token TEXT,
  stripe_customer_id TEXT,
  subscription_status TEXT DEFAULT 'free' CHECK (subscription_status IN ('free', 'active', 'cancelled')),
  subscription_ends_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leads table
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  job TEXT NOT NULL,
  company TEXT NOT NULL,
  linkedin_url TEXT NOT NULL,
  last_post TEXT,
  avatar TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Messages table
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  prompt TEXT NOT NULL,
  model TEXT NOT NULL DEFAULT 'gpt-4o-mini',
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'replied')),
  sent_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX idx_leads_user_id ON leads(user_id);
CREATE INDEX idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX idx_messages_user_id ON messages(user_id);
CREATE INDEX idx_messages_lead_id ON messages(lead_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
-- Note: With Clerk, we handle auth in the application layer
-- These policies are for additional security
CREATE POLICY "Users can view own data" ON users
  FOR SELECT 
  USING (true); -- Allow read, auth checked in API

CREATE POLICY "Users can update own data" ON users
  FOR UPDATE 
  USING (true); -- Allow update, auth checked in API

-- RLS Policies for leads table
-- Auth is handled by Clerk in the API layer
CREATE POLICY "Users can view own leads" ON leads
  FOR SELECT 
  USING (true);

CREATE POLICY "Users can insert own leads" ON leads
  FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Users can update own leads" ON leads
  FOR UPDATE 
  USING (true);

CREATE POLICY "Users can delete own leads" ON leads
  FOR DELETE 
  USING (true);

-- RLS Policies for messages table
-- Auth is handled by Clerk in the API layer
CREATE POLICY "Users can view own messages" ON messages
  FOR SELECT 
  USING (true);

CREATE POLICY "Users can insert own messages" ON messages
  FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Users can update own messages" ON messages
  FOR UPDATE 
  USING (true);

CREATE POLICY "Users can delete own messages" ON messages
  FOR DELETE 
  USING (true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers to auto-update updated_at
CREATE TRIGGER update_users_updated_at 
  BEFORE UPDATE ON users
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_leads_updated_at 
  BEFORE UPDATE ON leads
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_messages_updated_at 
  BEFORE UPDATE ON messages
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- Comments for documentation
COMMENT ON TABLE users IS 'Application users synced from Clerk with subscription and LinkedIn connection status';
COMMENT ON TABLE leads IS 'LinkedIn prospects for each user';
COMMENT ON TABLE messages IS 'AI-generated messages for leads';

COMMENT ON COLUMN users.id IS 'Clerk user ID (not UUID, comes from Clerk)';
COMMENT ON COLUMN users.subscription_status IS 'free: Free tier, active: Paid subscription, cancelled: Subscription cancelled';
COMMENT ON COLUMN messages.status IS 'draft: Generated but not sent, sent: Sent to LinkedIn, replied: Lead replied';

