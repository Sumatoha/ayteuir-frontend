export interface User {
  id: string;
  threads_user_id: string;
  username: string;
  display_name: string;
  profile_picture_url: string;
  auto_reply_enabled: boolean;
  settings: UserSettings;
  created_at: string;
  updated_at: string;
}

export interface UserSettings {
  reply_delay_seconds: number;
  max_replies_per_hour: number;
  ignore_verified_accounts: boolean;
  ignore_keywords: string[];
}

export type MentionType = 'complaint' | 'positive' | 'question' | 'neutral' | 'spam';
export type MentionStatus = 'pending' | 'processing' | 'replied' | 'skipped' | 'failed';

export interface Template {
  id: string;
  user_id: string;
  name: string;
  mention_type: MentionType;
  content: string;
  variables: string[];
  is_active: boolean;
  priority: number;
  created_at: string;
  updated_at: string;
}

export interface MentionAuthor {
  threads_user_id: string;
  username: string;
  display_name: string;
}

export interface MentionAnalysis {
  mention_type: MentionType;
  sentiment: number;
  intent: string;
  urgency: string;
  keywords: string[];
  suggested_tone: string;
}

export interface Mention {
  id: string;
  user_id: string;
  threads_post_id: string;
  author: MentionAuthor;
  content: string;
  analysis?: MentionAnalysis;
  status: MentionStatus;
  skip_reason?: string;
  reply_id?: string;
  webhook_received_at: string;
  processed_at?: string;
  created_at: string;
}

export interface Reply {
  id: string;
  user_id: string;
  mention_id: string;
  template_id?: string;
  threads_reply_id?: string;
  content: string;
  status: 'pending' | 'sent' | 'failed';
  error?: string;
  sent_at?: string;
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

export interface PaginatedResponse<T> {
  items: T[];
  total?: number;
  limit: number;
  offset: number;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Keywords

export interface KeywordWatch {
  id: string;
  user_id: string;
  keyword: string;
  is_active: boolean;
  auto_reply: boolean;
  last_polled_at?: string;
  match_count: number;
  created_at: string;
  updated_at: string;
}

export interface KeywordMatch {
  id: string;
  user_id: string;
  keyword_watch_id: string;
  keyword: string;
  threads_post_id: string;
  author: {
    username: string;
  };
  content: string;
  permalink: string;
  post_timestamp: string;
  status: 'new' | 'converted' | 'ignored';
  mention_id?: string;
  created_at: string;
}

export interface DailyCount {
  date: string;
  count: number;
}

export interface Analytics {
  total_mentions: number;
  total_replied: number;
  total_skipped: number;
  total_keyword_matches: number;
  mentions_by_day: DailyCount[];
  replies_by_day: DailyCount[];
  keyword_matches_by_day: DailyCount[];
}

export interface PollResult {
  keywords_polled: number;
  new_matches: number;
  errors: number;
}
