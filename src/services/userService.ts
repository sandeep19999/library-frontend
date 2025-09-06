import api from './api';
import { User, Role } from '../types';

class UserService {
  // Get all users (admin only)
  async getAllUsers(): Promise<User[]> {
    try {
      const response = await api.get<User[]>('/admin/users');
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  // Get user by ID
  async getUserById(id: number): Promise<User> {
    try {
      const response = await api.get<User>(`/users/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching user with id ${id}:`, error);
      throw error;
    }
  }

  // Update user role (admin only)
  async updateUserRole(userId: number, role: Role): Promise<User> {
    try {
      const response = await api.put<User>(`/admin/users/${userId}/role`, { role });
      return response.data;
    } catch (error) {
      console.error(`Error updating user role for user ${userId}:`, error);
      throw error;
    }
  }

  // Toggle user status (enable/disable)
  async toggleUserStatus(userId: number): Promise<User> {
    try {
      const response = await api.patch<User>(`/admin/users/${userId}/status`);
      return response.data;
    } catch (error) {
      console.error(`Error toggling status for user ${userId}:`, error);
      throw error;
    }
  }

  // Delete user (admin only)
  async deleteUser(userId: number): Promise<void> {
    try {
      await api.delete(`/admin/users/${userId}`);
    } catch (error) {
      console.error(`Error deleting user ${userId}:`, error);
      throw error;
    }
  }

  // Update user profile
  async updateUser(userId: number, userData: Partial<User>): Promise<User> {
    try {
      const response = await api.put<User>(`/users/${userId}`, userData);
      return response.data;
    } catch (error) {
      console.error(`Error updating user ${userId}:`, error);
      throw error;
    }
  }

  // Change password
  async changePassword(
    userId: number, 
    currentPassword: string, 
    newPassword: string
  ): Promise<void> {
    try {
      await api.post(`/users/${userId}/change-password`, {
        currentPassword,
        newPassword
      });
    } catch (error) {
      console.error('Error changing password:', error);
      throw error;
    }
  }

  // Get current user profile
  async getCurrentUser(): Promise<User> {
    try {
      const response = await api.get<User>('/users/me');
      return response.data;
    } catch (error) {
      console.error('Error fetching current user:', error);
      throw error;
    }
  }
}

export default new UserService();
