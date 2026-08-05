// API Client Service for CYBER ATTACK SIMULATOR

const API_BASE_URL = 'http://localhost:5000/api';

export const apiService = {
  async checkHealth() {
    try {
      const res = await fetch(`${API_BASE_URL}/health`);
      return await res.json();
    } catch {
      return { status: 'STANDALONE_CLIENT', environment: 'SANDBOXED' };
    }
  },

  async login(email: string, pass: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
      });
      return await res.json();
    } catch {
      return null;
    }
  },

  async register(displayName: string, email: string, pass: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ displayName, email, password: pass }),
      });
      return await res.json();
    } catch {
      return null;
    }
  },

  async fetchDashboardStats() {
    try {
      const res = await fetch(`${API_BASE_URL}/dashboard/stats`);
      return await res.json();
    } catch {
      return {
        simulatedEventsToday: 150,
        blockedSimulations: 142,
        defenseRate: '94.6%',
        activeStreakDays: 5,
      };
    }
  },

  async fetchLabs() {
    try {
      const res = await fetch(`${API_BASE_URL}/labs`);
      return await res.json();
    } catch {
      return null;
    }
  },

  async submitContact(data: { name: string; email: string; subject: string; message: string }) {
    try {
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return await res.json();
    } catch {
      return { status: 'RECEIVED' };
    }
  }
};
