// API Service for Vercel deployment
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://creatorflow-ai.vercel.app/api'
  : 'http://localhost:5000/api';

export const apiService = {
  // Health check
  async healthCheck() {
    const response = await fetch(`${API_BASE_URL}/health`);
    return response.json();
  },

  // Authentication
  async register(userData: { name: string; email: string; password: string }) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return response.json();
  },

  async login(credentials: { email: string; password: string }) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return response.json();
  },

  async getCurrentUser(token: string) {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.json();
  },

  // Tools
  async generateVideoIdeas(topic: string, token: string) {
    const response = await fetch(`${API_BASE_URL}/tools/video-ideas`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ topic }),
    });
    return response.json();
  },

  async generateScript(data: { title: string; tone: string }, token: string) {
    const response = await fetch(`${API_BASE_URL}/tools/script`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async generateTitles(topic: string, token: string) {
    const response = await fetch(`${API_BASE_URL}/tools/titles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ topic }),
    });
    return response.json();
  },

  // Update API key
  async updateApiKey(apiKey: string, token: string) {
    const response = await fetch(`${API_BASE_URL}/auth/api-key`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ geminiApiKey: apiKey }),
    });
    return response.json();
  },
};
