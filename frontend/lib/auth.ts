import { api } from './api';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface AuthResponse {
  success: boolean;
  data?: {
    user: User;
    token: string;
  };
  message?: string;
  errors?: Record<string, string[]>;
}

export const authApi = {
  register: async (name: string, email: string, password: string, password_confirmation: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/register', {
      name,
      email,
      password,
      password_confirmation,
    });
    return response.data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/login', {
      email,
      password,
    });
    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post('/logout');
  },

  me: async (): Promise<User> => {
    const response = await api.get<{ success: boolean; data: User }>('/me');
    return response.data.data;
  },

  setToken: (token: string): void => {
    localStorage.setItem('auth_token', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  },

  getToken: (): string | null => {
    return localStorage.getItem('auth_token');
  },

  removeToken: (): void => {
    localStorage.removeItem('auth_token');
    delete api.defaults.headers.common['Authorization'];
  },

  initAuth: (): void => {
    const token = authApi.getToken();
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  },
};

