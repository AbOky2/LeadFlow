/**
 * Application configuration
 * Centralizes all environment variables with validation
 */

class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConfigError';
  }
}

function getEnvVar(key: string, required = true): string {
  const value = process.env[key];
  
  if (!value && required) {
    throw new ConfigError(`Missing required environment variable: ${key}`);
  }
  
  return value || '';
}

export const config = {
  // Clerk
  clerk: {
    publishableKey: getEnvVar('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY'),
    secretKey: getEnvVar('CLERK_SECRET_KEY'),
  },

  // Supabase (used only for database, not auth)
  supabase: {
    url: getEnvVar('NEXT_PUBLIC_SUPABASE_URL'),
    anonKey: getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY'),
    serviceRoleKey: getEnvVar('SUPABASE_SERVICE_ROLE_KEY'),
  },

  // OpenAI (optional for testing UI)
  openai: {
    apiKey: getEnvVar('OPENAI_API_KEY', false),
    model: 'gpt-4o-mini',
    temperature: 0.7,
    maxTokens: 300,
  },

  // Stripe (optional for MVP)
  stripe: {
    secretKey: getEnvVar('STRIPE_SECRET_KEY', false),
    webhookSecret: getEnvVar('STRIPE_WEBHOOK_SECRET', false),
    publishableKey: getEnvVar('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY', false),
  },

  // LinkedIn (optional)
  linkedin: {
    clientId: getEnvVar('LINKEDIN_CLIENT_ID', false),
    clientSecret: getEnvVar('LINKEDIN_CLIENT_SECRET', false),
    redirectUri: getEnvVar('LINKEDIN_REDIRECT_URI', false),
    scopes: ['r_liteprofile', 'r_emailaddress', 'w_member_social'],
  },

  // App
  app: {
    url: getEnvVar('NEXT_PUBLIC_APP_URL', false) || 'http://localhost:3000',
    nodeEnv: process.env.NODE_ENV || 'development',
  },
} as const;

export const isDevelopment = config.app.nodeEnv === 'development';
export const isProduction = config.app.nodeEnv === 'production';

