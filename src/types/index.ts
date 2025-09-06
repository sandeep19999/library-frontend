export type Role = 'ROLE_USER' | 'ROLE_ADMIN';

export interface User {
  id: number,
  username: string;
  email: string,
  firstName?: string;
  lastName?: string;


  role: Role;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
  accountNonExpired: boolean;
  accountNonLocked: boolean;
  credentialsNonExpired: boolean;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  publicationYear: number;
  publisher?: string;
  description?: string;
  availableCopies: number;
  totalCopies: number;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  id: number;
  username: string;
  email: string;
  roles: Role[];
  user?: User; // Optional user object that might be included in some responses
}

export interface ErrorResponse {
  message: string;
  status?: number;
  timestamp?: string;
  error?: string;
}
