export interface LeadProfile {
  id: string;
  name: string;
  job: string;
  company: string;
  linkedinUrl: string;
  lastPost?: string;
  avatar?: string;
  createdAt: Date;
  userId: string;
}

export interface GeneratedMessage {
  id: string;
  leadId: string;
  content: string;
  prompt: string;
  model: string;
  createdAt: Date;
  sentAt?: Date;
  status: 'draft' | 'sent' | 'replied';
}

export interface User {
  id: string;
  email: string;
  linkedinConnected: boolean;
  linkedinAccessToken?: string;
  stripeCustomerId?: string;
  subscriptionStatus: 'free' | 'active' | 'cancelled';
  subscriptionEndsAt?: Date;
}

export interface MessageGenerationRequest {
  leadId: string;
  customPrompt?: string;
}

export interface MessageGenerationResponse {
  message: string;
  leadName: string;
  metadata: {
    tokensUsed: number;
    model: string;
    generatedAt: string;
  };
}

export interface LinkedInAuthResponse {
  accessToken: string;
  expiresIn: number;
}

export interface StripeWebhookEvent {
  type: string;
  data: {
    object: any;
  };
}

