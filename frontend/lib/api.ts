import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export interface Todo {
  id: number;
  user_id: number;
  title: string;
  description: string | null;
  is_completed: boolean;
  priority: 'low' | 'medium' | 'high';
  file_path: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export const todoApi = {
  getAll: async (): Promise<Todo[]> => {
    const response = await api.get<ApiResponse<Todo[]>>('/todos');
    return response.data.data || [];
  },

  getById: async (id: number): Promise<Todo> => {
    const response = await api.get<ApiResponse<Todo>>(`/todos/${id}`);
    if (!response.data.data) {
      throw new Error('Todo not found');
    }
    return response.data.data;
  },

  create: async (data: FormData): Promise<Todo> => {
    const response = await api.post<ApiResponse<Todo>>('/todos', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    if (!response.data.data) {
      throw new Error('Failed to create todo');
    }
    return response.data.data;
  },

  update: async (id: number, data: FormData): Promise<Todo> => {
    data.append('_method', 'PUT');
    
    const response = await api.post<ApiResponse<Todo>>(`/todos/${id}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    if (!response.data.data) {
      throw new Error('Failed to update todo');
    }
    return response.data.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/todos/${id}`);
  },

  getFileUrl: (filePath: string): string => {
    if (!filePath) return '';
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    return `${baseUrl.replace('/api', '')}/storage/${filePath}`;
  },
};

