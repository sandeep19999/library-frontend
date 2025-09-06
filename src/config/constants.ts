const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH_TOKEN: '/auth/refresh-token',
  },
  BOOKS: {
    BASE: '/books',
    BY_ID: (id: number) => `/books/${id}`,
  },
  USERS: {
    BASE: '/users',
    ME: '/users/me',
    BY_ID: (id: number) => `/users/${id}`,
    CHANGE_PASSWORD: (id: number) => `/users/${id}/change-password`,
  },
  ADMIN: {
    USERS: '/admin/users',
    USER_BY_ID: (id: number) => `/admin/users/${id}`,
    UPDATE_USER_ROLE: (id: number) => `/admin/users/${id}/role`,
    TOGGLE_USER_STATUS: (id: number) => `/admin/users/${id}/status`,
  },
};

const ROLES = {
  ADMIN: 'ROLE_ADMIN',
  USER: 'ROLE_USER',
};

const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER: 'user',
};

const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 25, 50],
};

export { API_BASE_URL, ENDPOINTS, ROLES, STORAGE_KEYS, PAGINATION };
