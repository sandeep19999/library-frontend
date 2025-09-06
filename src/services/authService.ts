import api from './api';
import { LoginRequest, RegisterRequest, AuthResponse, User } from '../types';

class AuthService {
  async login(loginData: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/api/auth/login', loginData);
      const { accessToken, user } = response.data;
      
      // Store tokens in localStorage
      localStorage.setItem('accessToken', accessToken);
      
      return { accessToken, user };
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }

  async register(registerData: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/api/auth/register', registerData);
      const { accessToken, user } = response.data;
      
      // Store tokens in localStorage
      localStorage.setItem('accessToken', accessToken);
      return response.data
      //return {  user , accessToken};
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  }

  logout(): void {
    // Clear tokens and user data
    localStorage.removeItem('accessToken');
    // Redirect to login page
    window.location.href = '/login';
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  getAuthToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  isAuthenticated(): boolean {
    return !!this.getAuthToken();
  }

  isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user?.role === 'ROLE_ADMIN';
  }
}

export default new AuthService();
