const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.token = null;
  }

  setToken(token) {
    this.token = token;
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    if (this.token) {
      config.headers.Authorization = `Bearer ${this.token}`;
    }

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // Auth endpoints
  async login(email, password) {
    return this.request('/users/login', {
      method: 'POST',
      body: { email, password },
    });
  }

  async register(userData) {
    return this.request('/users/register', {
      method: 'POST',
      body: userData,
    });
  }

  async getProfile() {
    return this.request('/users/profile');
  }

  async updateProfile(data) {
    return this.request('/users/profile', {
      method: 'PUT',
      body: data,
    });
  }

  async updateSubscription(subscription) {
    return this.request('/users/subscription', {
      method: 'PUT',
      body: { subscription },
    });
  }

  // Mood endpoints
  async logMood(moodData) {
    return this.request('/moods', {
      method: 'POST',
      body: moodData,
    });
  }

  async getMoodHistory(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/moods?${queryString}`);
  }

  async getMoodAnalytics(days = 30) {
    return this.request(`/moods/analytics?days=${days}`);
  }

  // Task endpoints
  async getDailyTasks() {
    return this.request('/tasks/daily');
  }

  async createTask(taskData) {
    return this.request('/tasks', {
      method: 'POST',
      body: taskData,
    });
  }

  async completeTask(taskId) {
    return this.request(`/tasks/${taskId}/complete`, {
      method: 'PUT',
    });
  }

  // Skills endpoints
  async getSkills() {
    return this.request('/skills');
  }

  async getSkillProgress(skillId) {
    return this.request(`/skills/${skillId}/progress`);
  }

  async updateSkillProgress(skillId, progress) {
    return this.request(`/skills/${skillId}/progress`, {
      method: 'PUT',
      body: { progress },
    });
  }
}

const api = new ApiService();
export default api;
