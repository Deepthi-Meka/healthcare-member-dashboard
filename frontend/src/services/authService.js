import api from './api';

class AuthService {
  // Login user
  async login(credentials) {
    try {
      const response = await api.post('/auth/login', credentials);
      
      if (response.success && response.token) {
        // Store token and user info
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        localStorage.setItem('loginTime', Date.now().toString());
        
        return {
          success: true,
          user: response.user,
          token: response.token,
        };
      }
      
      return {
        success: false,
        message: response.message || 'Login failed',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Login failed',
      };
    }
  }

  // Register new user
  async register(userData) {
    try {
      const response = await api.post('/auth/register', userData);
      
      if (response.success && response.token) {
        // Store token and user info
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        localStorage.setItem('loginTime', Date.now().toString());
        
        return {
          success: true,
          user: response.user,
          token: response.token,
        };
      }
      
      return {
        success: false,
        message: response.message || 'Registration failed',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Registration failed',
      };
    }
  }

  // Logout user
  async logout() {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout API call failed:', error);
    } finally {
      // Clear local storage regardless of API call result
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      localStorage.removeItem('loginTime');
    }
  }

  // Get current user profile
  async getCurrentUser() {
    try {
      const response = await api.get('/auth/me');
      
      if (response.success) {
        // Update stored user info
        localStorage.setItem('user', JSON.stringify(response.data));
        return {
          success: true,
          user: response.data,
        };
      }
      
      return {
        success: false,
        message: response.message || 'Failed to get user profile',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to get user profile',
      };
    }
  }

  // Update user profile
  async updateProfile(profileData) {
    try {
      const response = await api.put('/auth/profile', profileData);
      
      if (response.success) {
        // Update stored user info
        localStorage.setItem('user', JSON.stringify(response.data));
        return {
          success: true,
          user: response.data,
        };
      }
      
      return {
        success: false,
        message: response.message || 'Failed to update profile',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to update profile',
      };
    }
  }

  // Check if user is authenticated
  isAuthenticated() {
    const token = localStorage.getItem('authToken');
    const loginTime = localStorage.getItem('loginTime');
    
    if (!token || !loginTime) {
      return false;
    }
    
    // Check if token is expired (7 days default)
    const tokenAge = Date.now() - parseInt(loginTime);
    const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds
    
    if (tokenAge > maxAge) {
      this.logout();
      return false;
    }
    
    return true;
  }

  // Get stored user info
  getCurrentUserFromStorage() {
    try {
      const userString = localStorage.getItem('user');
      return userString ? JSON.parse(userString) : null;
    } catch (error) {
      console.error('Error parsing stored user data:', error);
      return null;
    }
  }

  // Get stored auth token
  getToken() {
    return localStorage.getItem('authToken');
  }
}

// Export singleton instance
export default new AuthService();