import type {
  ApiResponse,
  AuthResponse,
  Mention,
  PaginatedResponse,
  Template,
  User,
  UserSettings,
  MentionType,
} from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  getToken(): string | null {
    if (this.token) return this.token;
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('token');
    }
    return this.token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = this.getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.error || { code: 'ERROR', message: 'Request failed' },
        };
      }

      return data;
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'NETWORK_ERROR',
          message: error instanceof Error ? error.message : 'Network error',
        },
      };
    }
  }

  // Auth
  getOAuthUrl(): string {
    return `${API_URL}/api/v1/auth/threads`;
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    return this.request<User>('/api/v1/auth/me');
  }

  async logout(): Promise<ApiResponse<void>> {
    const result = await this.request<void>('/api/v1/auth/logout', {
      method: 'POST',
    });
    this.setToken(null);
    return result;
  }

  // User Settings
  async getSettings(): Promise<ApiResponse<{ auto_reply_enabled: boolean; settings: UserSettings }>> {
    return this.request('/api/v1/user/settings');
  }

  async updateSettings(settings: Partial<UserSettings>): Promise<ApiResponse<{ auto_reply_enabled: boolean; settings: UserSettings }>> {
    return this.request('/api/v1/user/settings', {
      method: 'PATCH',
      body: JSON.stringify(settings),
    });
  }

  async toggleAutoReply(enabled: boolean): Promise<ApiResponse<{ auto_reply_enabled: boolean }>> {
    return this.request('/api/v1/user/auto-reply/toggle', {
      method: 'POST',
      body: JSON.stringify({ enabled }),
    });
  }

  async deleteAccount(): Promise<ApiResponse<void>> {
    return this.request('/api/v1/user/account', {
      method: 'DELETE',
    });
  }

  // Templates
  async getTemplates(): Promise<ApiResponse<Template[]>> {
    return this.request<Template[]>('/api/v1/templates');
  }

  async getTemplate(id: string): Promise<ApiResponse<Template>> {
    return this.request<Template>(`/api/v1/templates/${id}`);
  }

  async createTemplate(data: {
    name: string;
    mention_type: MentionType;
    content: string;
  }): Promise<ApiResponse<Template>> {
    return this.request<Template>('/api/v1/templates', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateTemplate(
    id: string,
    data: {
      name: string;
      content: string;
      is_active: boolean;
      priority: number;
    }
  ): Promise<ApiResponse<Template>> {
    return this.request<Template>(`/api/v1/templates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteTemplate(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/api/v1/templates/${id}`, {
      method: 'DELETE',
    });
  }

  // Mentions
  async getMentions(
    limit = 20,
    offset = 0
  ): Promise<ApiResponse<PaginatedResponse<Mention>>> {
    return this.request<PaginatedResponse<Mention>>(
      `/api/v1/mentions?limit=${limit}&offset=${offset}`
    );
  }

  async getMention(id: string): Promise<ApiResponse<Mention>> {
    return this.request<Mention>(`/api/v1/mentions/${id}`);
  }

  async retryMention(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/api/v1/mentions/${id}/retry`, {
      method: 'POST',
    });
  }

  async syncMentions(): Promise<ApiResponse<SyncResult>> {
    return this.request<SyncResult>('/api/v1/mentions/sync', {
      method: 'POST',
    });
  }
}

export interface SyncResult {
  threads_checked: number;
  new_mentions: number;
  skipped: number;
  errors: number;
}

export const api = new ApiClient();
