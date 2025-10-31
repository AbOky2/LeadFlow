import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import { config } from './config';

// Apply stealth plugin to avoid detection
puppeteer.use(StealthPlugin());

/**
 * LinkedIn scraper with anti-detection measures
 * Uses Puppeteer with stealth mode
 */
export class LinkedInScraper {
  private browser: any = null;

  /**
   * Initialize the browser instance
   */
  async init() {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--disable-gpu',
        ],
      });
    }
  }

  /**
   * Close the browser instance
   */
  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  /**
   * Scrape a LinkedIn profile
   * Note: Requires authentication in production
   */
  async scrapeProfile(profileUrl: string) {
    await this.init();

    try {
      const page = await this.browser.newPage();
      
      // Set realistic viewport
      await page.setViewport({ width: 1366, height: 768 });
      
      // Set user agent
      await page.setUserAgent(
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      );

      // Navigate to profile
      await page.goto(profileUrl, {
        waitUntil: 'networkidle2',
        timeout: 30000,
      });

      // Wait for content to load
      await page.waitForSelector('.pv-top-card', { timeout: 10000 });

      // Extract profile data
      const profileData = await page.evaluate(() => {
        const getName = () => {
          const nameEl = document.querySelector('.pv-top-card--list li:first-child');
          return nameEl?.textContent?.trim() || '';
        };

        const getJob = () => {
          const jobEl = document.querySelector('.pv-top-card--list li:nth-child(2)');
          return jobEl?.textContent?.trim() || '';
        };

        const getLastPost = () => {
          const postEl = document.querySelector('.feed-shared-update-v2__description');
          return postEl?.textContent?.trim() || '';
        };

        return {
          name: getName(),
          job: getJob(),
          lastPost: getLastPost(),
        };
      });

      await page.close();
      return profileData;
    } catch (error) {
      console.error('LinkedIn scraping error:', error);
      throw new Error('Failed to scrape LinkedIn profile');
    }
  }

  /**
   * Send a message on LinkedIn
   * Note: Requires authentication
   */
  async sendMessage(profileUrl: string, message: string, accessToken: string) {
    // This is a placeholder for the actual implementation
    // In production, you would use LinkedIn's Messaging API
    throw new Error('Direct messaging requires LinkedIn API authentication');
  }
}

/**
 * LinkedIn OAuth helper
 */
export class LinkedInAuth {
  /**
   * Generate the OAuth authorization URL
   */
  static getAuthUrl(state: string): string {
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: config.linkedin.clientId,
      redirect_uri: config.linkedin.redirectUri,
      state,
      scope: config.linkedin.scopes.join(' '),
    });

    return `https://www.linkedin.com/oauth/v2/authorization?${params.toString()}`;
  }

  /**
   * Exchange authorization code for access token
   */
  static async getAccessToken(code: string): Promise<{
    accessToken: string;
    expiresIn: number;
  }> {
    const response = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        client_id: config.linkedin.clientId,
        client_secret: config.linkedin.clientSecret,
        redirect_uri: config.linkedin.redirectUri,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to get LinkedIn access token');
    }

    const data = await response.json();
    
    return {
      accessToken: data.access_token,
      expiresIn: data.expires_in,
    };
  }

  /**
   * Get user profile using access token
   */
  static async getUserProfile(accessToken: string): Promise<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  }> {
    const response = await fetch('https://api.linkedin.com/v2/me', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get LinkedIn user profile');
    }

    const data = await response.json();
    
    return {
      id: data.id,
      firstName: data.localizedFirstName,
      lastName: data.localizedLastName,
      email: '', // Requires additional API call
    };
  }
}

/**
 * Singleton instance for scraper
 */
export const linkedInScraper = new LinkedInScraper();

