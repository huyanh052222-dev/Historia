import type {
  ArticleSectionKey,
  AuthUser,
  AvatarPresetId,
  BackendNote,
  BackendProgress,
  DiscoveredEntity,
  DiscoveredEntityType,
  KnowledgeStats,
  KnowledgeTimelineItem,
  ReadingStatus,
  SessionInfo,
  SourceRecord,
  UserPreferences,
} from '../types/library';

export class ApiError extends Error {
  status: number;
  code: string;
  details?: unknown;

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

let cachedCsrfToken: string | null = null;

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null;
}

export function setCsrfToken(token: string | null) {
  cachedCsrfToken = token;
}

export async function ensureCsrfToken(forceRefresh = false): Promise<string> {
  if (!forceRefresh) {
    const cookieToken = readCookie('vhl_csrf');
    if (cookieToken) {
      cachedCsrfToken = cookieToken;
      return cookieToken;
    }
    if (cachedCsrfToken) {
      return cachedCsrfToken;
    }
  }
  const res = await fetch('/api/auth/csrf', {
    method: 'GET',
    credentials: 'include',
  });
  if (!res.ok) {
    throw new ApiError(res.status, 'CSRF_FETCH_FAILED', 'Không thể khởi tạo mã bảo mật phiên.');
  }
  const data = (await res.json()) as { csrfToken: string };
  cachedCsrfToken = data.csrfToken;
  return data.csrfToken;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  formData?: FormData;
  requireCsrf?: boolean;
  retryOnCsrfFail?: boolean;
}

async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const {
    method = 'GET',
    body,
    formData,
    requireCsrf = method !== 'GET',
    retryOnCsrfFail = true,
  } = options;

  const headers: Record<string, string> = {};
  if (!formData && body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (requireCsrf) {
    const token = await ensureCsrfToken(false);
    headers['X-CSRF-Token'] = token;
  }

  const res = await fetch(path, {
    method,
    credentials: 'include',
    headers,
    body: formData ? formData : body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let errCode = 'HTTP_ERROR';
    let errMessage = 'Đã xảy ra lỗi khi kết nối máy chủ.';
    let errDetails: unknown;

    try {
      const parsed = (await res.json()) as {
        error?: { code?: string; message?: string; details?: unknown };
      };
      if (parsed?.error) {
        errCode = parsed.error.code ?? errCode;
        errMessage = parsed.error.message ?? errMessage;
        errDetails = parsed.error.details;
      }
    } catch {
      // Non-JSON error response
    }

    if (res.status === 403 && errCode === 'CSRF_INVALID' && requireCsrf && retryOnCsrfFail) {
      await ensureCsrfToken(true);
      return apiRequest<T>(path, { ...options, retryOnCsrfFail: false });
    }

    throw new ApiError(res.status, errCode, errMessage, errDetails);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return (await res.json()) as T;
}

export interface DevOutboxMessage {
  id: string;
  recipientEmail: string;
  emailType: string;
  subject: string;
  textBody: string;
  actionUrl: string | null;
  deliveryStatus: string;
  createdAt: string;
}

export const authApi = {
  getCsrf: () => ensureCsrfToken(true),

  register: (payload: {
    username: string;
    email: string;
    password: string;
    displayName?: string;
  }) =>
    apiRequest<{
      message: string;
      requiresEmailVerification: boolean;
      verificationMethod?: 'email-code' | 'email-link';
      codeExpiresMinutes?: number;
      resendCooldownSeconds?: number;
      email?: string;
      debugVerificationCode?: string;
      user: {
        id: string;
        username: string;
        email: string;
        emailVerified: boolean;
        accountStatus?: 'PENDING_VERIFICATION' | 'ACTIVE' | 'SUSPENDED';
      };
    }>('/api/auth/register', { method: 'POST', body: payload, requireCsrf: false }),

  verifyEmailCode: (payload: { email: string; code: string }) =>
    apiRequest<{ verified: boolean; message: string }>('/api/auth/verify-email-code', {
      method: 'POST',
      body: payload,
      requireCsrf: false,
    }),

  verifyEmail: (token: string) =>
    apiRequest<{ verified: boolean; message: string }>('/api/auth/verify-email', {
      method: 'POST',
      body: { token },
      requireCsrf: false,
    }),

  resendVerification: (email: string) =>
    apiRequest<{
      message: string;
      cooldownSecondsRemaining?: number;
      codeExpiresMinutes?: number;
      resendCooldownSeconds?: number;
      debugVerificationCode?: string;
    }>('/api/auth/resend-verification', {
      method: 'POST',
      body: { email },
      requireCsrf: false,
    }),

  login: async (payload: { identifier: string; password: string }) => {
    const result = await apiRequest<{ user: AuthUser; csrfToken: string }>('/api/auth/login', {
      method: 'POST',
      body: payload,
      requireCsrf: false,
    });
    if (result.csrfToken) {
      setCsrfToken(result.csrfToken);
    }
    return result;
  },

  logout: () => apiRequest<{ message: string }>('/api/auth/logout', { method: 'POST' }),

  logoutAll: () => apiRequest<{ message: string }>('/api/auth/logout-all', { method: 'POST' }),

  getSessions: () => apiRequest<{ sessions: SessionInfo[] }>('/api/auth/sessions'),

  revokeSession: (sessionId: string) =>
    apiRequest<{ message: string; revokedSessionId: string }>(
      `/api/auth/sessions/${encodeURIComponent(sessionId)}`,
      { method: 'DELETE' }
    ),

  forgotPassword: (email: string) =>
    apiRequest<{ message: string }>('/api/auth/forgot-password', {
      method: 'POST',
      body: { email },
      requireCsrf: false,
    }),

  resetPassword: (payload: { token: string; newPassword: string }) =>
    apiRequest<{ message: string }>('/api/auth/reset-password', {
      method: 'POST',
      body: payload,
      requireCsrf: false,
    }),

  changePassword: (payload: { currentPassword: string; newPassword: string }) =>
    apiRequest<{ message: string }>('/api/auth/change-password', {
      method: 'POST',
      body: payload,
    }),
};

export const userApi = {
  getMe: () => apiRequest<{ user: AuthUser }>('/api/users/me'),

  updateProfile: (payload: {
    displayName?: string;
    bio?: string;
    researchFocus?: string;
    username?: string;
  }) => apiRequest<{ user: AuthUser }>('/api/users/me', { method: 'PATCH', body: payload }),

  updatePreferences: (payload: Partial<UserPreferences>) =>
    apiRequest<{ user: AuthUser; preferences: UserPreferences }>('/api/users/me/preferences', {
      method: 'PATCH',
      body: payload,
    }),

  setPresetAvatar: (presetAvatarId: AvatarPresetId) =>
    apiRequest<{
      user: AuthUser;
      avatar: { avatarType: 'preset' | 'upload'; avatarPresetId: string; avatarUrl: string | null };
    }>('/api/users/me/avatar', {
      method: 'PATCH',
      body: { presetAvatarId },
    }),

  uploadAvatarFile: (file: File) => {
    const formData = new FormData();
    formData.append('avatar', file);
    return apiRequest<{
      user: AuthUser;
      avatar: { avatarType: 'preset' | 'upload'; avatarPresetId: string; avatarUrl: string | null };
    }>('/api/users/me/avatar', {
      method: 'PATCH',
      formData,
    });
  },
};

export const knowledgeApi = {
  getProgress: () =>
    apiRequest<{
      progress: BackendProgress[];
      discoveredEntities: DiscoveredEntity[];
      bookmarks: string[];
      favorites: string[];
    }>('/api/knowledge/progress'),

  getStatistics: () => apiRequest<{ statistics: KnowledgeStats }>('/api/knowledge/statistics'),

  getTimeline: (params?: { limit?: number; periodId?: string; entityType?: string }) => {
    const qs = new URLSearchParams();
    if (params?.limit) qs.set('limit', String(params.limit));
    if (params?.periodId) qs.set('periodId', params.periodId);
    if (params?.entityType) qs.set('entityType', params.entityType);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return apiRequest<{ timeline: KnowledgeTimelineItem[] }>(`/api/knowledge/timeline${suffix}`);
  },

  discoverEntity: (payload: {
    entityType: DiscoveredEntityType;
    entityId: string;
    periodId?: string;
    status?: ReadingStatus;
    title?: string;
  }) =>
    apiRequest<{ discovered: DiscoveredEntity }>('/api/knowledge/discover', {
      method: 'POST',
      body: payload,
    }),
};

export const readingApi = {
  getHistory: () => apiRequest<{ progress: BackendProgress[] }>('/api/reading/history'),

  saveProgress: (payload: {
    articleId: string;
    readingStatus?: ReadingStatus;
    readingPosition?: number;
    lastSectionId?: string;
    lastScrollY?: number;
  }) =>
    apiRequest<{ progress: BackendProgress }>('/api/reading/progress', {
      method: 'POST',
      body: payload,
    }),

  getBookmarks: () =>
    apiRequest<{ bookmarks: { articleId: string; createdAt: string }[] }>('/api/reading/bookmarks'),

  addBookmark: (articleId: string) =>
    apiRequest<{ bookmark: { articleId: string } }>('/api/reading/bookmarks', {
      method: 'POST',
      body: { articleId },
    }),

  removeBookmark: (articleId: string) =>
    apiRequest<{ deleted: boolean }>(`/api/reading/bookmarks/${encodeURIComponent(articleId)}`, {
      method: 'DELETE',
    }),

  getFavorites: () =>
    apiRequest<{ favorites: { articleId: string; createdAt: string }[] }>('/api/reading/favorites'),

  addFavorite: (articleId: string) =>
    apiRequest<{ favorite: { articleId: string } }>('/api/reading/favorites', {
      method: 'POST',
      body: { articleId },
    }),

  removeFavorite: (articleId: string) =>
    apiRequest<{ deleted: boolean }>(`/api/reading/favorites/${encodeURIComponent(articleId)}`, {
      method: 'DELETE',
    }),
};

export const notesApi = {
  list: (articleId?: string) => {
    const suffix = articleId ? `?articleId=${encodeURIComponent(articleId)}` : '';
    return apiRequest<{ notes: BackendNote[] }>(`/api/notes${suffix}`);
  },

  create: (payload: {
    articleId: string;
    sectionKey?: ArticleSectionKey | 'references';
    content: string;
  }) => apiRequest<{ note: BackendNote }>('/api/notes', { method: 'POST', body: payload }),

  update: (
    noteId: string,
    payload: { content: string; sectionKey?: ArticleSectionKey | 'references' | null }
  ) =>
    apiRequest<{ note: BackendNote }>(`/api/notes/${encodeURIComponent(noteId)}`, {
      method: 'PATCH',
      body: payload,
    }),

  remove: (noteId: string) =>
    apiRequest<{ deleted: boolean; id: string }>(`/api/notes/${encodeURIComponent(noteId)}`, {
      method: 'DELETE',
    }),
};

export const sourcesApi = {
  list: (params?: {
    category?: string;
    periodId?: string;
    verificationStatus?: string;
    q?: string;
  }) => {
    const qs = new URLSearchParams();
    if (params?.category) qs.set('category', params.category);
    if (params?.periodId) qs.set('periodId', params.periodId);
    if (params?.verificationStatus) qs.set('verificationStatus', params.verificationStatus);
    if (params?.q) qs.set('q', params.q);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return apiRequest<{
      sources: (SourceRecord & {
        linkedArticles?: { id: string; slug: string; title: string; periodId: string }[];
        linkedEventIds?: string[];
        linkedFigureIds?: string[];
      })[];
    }>(`/api/sources${suffix}`);
  },

  getByArticleSlug: (slug: string) =>
    apiRequest<{ article: unknown; sources: SourceRecord[] }>(
      `/api/articles/${encodeURIComponent(slug)}/sources`
    ),
};

export const devApi = {
  getOutbox: async (email?: string): Promise<DevOutboxMessage[]> => {
    try {
      const suffix = email ? `?email=${encodeURIComponent(email)}&limit=10` : '?limit=10';
      const data = await apiRequest<{ messages: DevOutboxMessage[] }>(`/api/dev/outbox${suffix}`);
      return data.messages ?? [];
    } catch {
      return [];
    }
  },
};

export interface AdminMember {
  id: string;
  username: string;
  email: string;
  role: 'member' | 'admin';
  emailVerified: boolean;
  displayName: string;
  createdAt: string;
  lastLoginAt: string | null;
}

export interface MemberListResult {
  members: AdminMember[];
  pagination: { page: number; pageSize: number; total: number; totalPages: number };
}

export interface MemberListParams {
  q?: string;
  role?: 'member' | 'admin';
  verified?: 'all' | 'verified' | 'unverified';
  page?: number;
  pageSize?: number;
}

export const adminApi = {
  listMembers: async (params: MemberListParams = {}): Promise<MemberListResult> => {
    const qs = new URLSearchParams();
    if (params.q) qs.set('q', params.q);
    if (params.role) qs.set('role', params.role);
    if (params.verified && params.verified !== 'all') qs.set('verified', params.verified);
    if (params.page) qs.set('page', String(params.page));
    if (params.pageSize) qs.set('pageSize', String(params.pageSize));
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return apiRequest<MemberListResult>(`/api/admin/members${suffix}`);
  },
  getMember: async (id: string): Promise<AdminMember> => {
    const data = await apiRequest<{ member: AdminMember }>(
      `/api/admin/members/${encodeURIComponent(id)}`
    );
    return data.member;
  },
  createMember: async (payload: {
    username: string;
    email: string;
    password: string;
    role?: 'member' | 'admin';
    emailVerified?: boolean;
    displayName?: string;
  }): Promise<AdminMember> => {
    const data = await apiRequest<{ member: AdminMember }>('/api/admin/members', {
      method: 'POST',
      body: payload,
    });
    return data.member;
  },
  updateMember: async (
    id: string,
    payload: {
      username?: string;
      email?: string;
      role?: 'member' | 'admin';
      emailVerified?: boolean;
      password?: string;
      displayName?: string;
    }
  ): Promise<AdminMember> => {
    const data = await apiRequest<{ member: AdminMember }>(
      `/api/admin/members/${encodeURIComponent(id)}`,
      { method: 'PATCH', body: payload }
    );
    return data.member;
  },
  deleteMember: async (id: string): Promise<{ deleted: boolean; id: string }> =>
    apiRequest<{ deleted: boolean; id: string }>(
      `/api/admin/members/${encodeURIComponent(id)}`,
      { method: 'DELETE' }
    ),
};
