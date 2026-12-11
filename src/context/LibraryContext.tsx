import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type {
  ArticleSectionKey,
  DiscoveredEntity,
  DiscoveredEntityType,
  FontSizePreset,
  KnowledgeStats,
  KnowledgeTimelineItem,
  LibraryUserState,
  PersonalNote,
  ReadingProgressRecord,
  ReadingStatus,
  ReadingTheme,
  ThemeColor,
  ThemeMode,
} from '../types/library';
import { ARTICLES, EVENTS, FIGURES, PERIODS } from '../data';
import { knowledgeApi, notesApi, readingApi } from '../services/api';
import { isChristmasSeason } from '../utils/noelSeason';
import { useAuth } from './AuthContext';

const STORAGE_KEY = 'vn-history-private-library:v2';
const LEGACY_STORAGE_KEY = 'vn-history-private-library:v1';
const CURRENT_SCHEMA_VERSION = 2;

const DEFAULT_USER_STATE: LibraryUserState = {
  theme: 'light',
  themeColor: 'ivory',
  themeMode: 'light',
  backgroundId: 'dong-ho-painting',
  fontSize: 'medium',
  serifBody: true,
  bookmarks: [],
  favorites: [],
  readArticles: [],
  readingProgress: {},
  recentArticleIds: [],
  discoveredEntities: [],
  notes: [],
  lastVisitedArticleId: null,
  schemaVersion: CURRENT_SCHEMA_VERSION,
};

const THEME_META_COLOR: Record<`${ThemeColor}-${ThemeMode}`, string> = {
  'ivory-light': '#f8f4ec',
  'ivory-dark': '#161310',
  'heritage-light': '#f4f6f2',
  'heritage-dark': '#101614',
  'burgundy-light': '#faf5f1',
  'burgundy-dark': '#171113',
  'noel-light': '#dce7ef',
  'noel-dark': '#152536',
};

function sanitizeThemeColor(v: unknown): ThemeColor {
  return v === 'heritage' || v === 'burgundy' || v === 'noel' || v === 'ivory'
    ? v
    : 'ivory';
}

function sanitizeThemeMode(v: unknown): ThemeMode {
  return v === 'dark' || v === 'light' ? v : 'light';
}

function loadInitialGuestState(): LibraryUserState {
  if (typeof window === 'undefined') return DEFAULT_USER_STATE;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return DEFAULT_USER_STATE;
    const parsed = JSON.parse(raw) as Partial<LibraryUserState>;
    const legacyMode: ThemeMode = parsed.theme === 'dark' ? 'dark' : 'light';
    const themeColor = sanitizeThemeColor(parsed.themeColor);
    const themeMode = parsed.themeMode ? sanitizeThemeMode(parsed.themeMode) : legacyMode;
    const fontSize: FontSizePreset =
      parsed.fontSize === 'small' || parsed.fontSize === 'medium' || parsed.fontSize === 'large'
        ? parsed.fontSize
        : 'medium';

    return {
      theme: themeMode === 'dark' ? 'dark' : 'light',
      themeColor,
      themeMode,
      backgroundId: typeof parsed.backgroundId === 'string' ? parsed.backgroundId : 'dong-ho-painting',
      fontSize,
      serifBody: typeof parsed.serifBody === 'boolean' ? parsed.serifBody : true,
      bookmarks: Array.isArray(parsed.bookmarks)
        ? parsed.bookmarks.filter((x): x is string => typeof x === 'string')
        : [],
      favorites: Array.isArray(parsed.favorites)
        ? parsed.favorites.filter((x): x is string => typeof x === 'string')
        : [],
      readArticles: Array.isArray(parsed.readArticles)
        ? parsed.readArticles.filter((x): x is string => typeof x === 'string')
        : [],
      readingProgress:
        parsed.readingProgress && typeof parsed.readingProgress === 'object'
          ? parsed.readingProgress
          : {},
      recentArticleIds: Array.isArray(parsed.recentArticleIds)
        ? parsed.recentArticleIds.filter((x): x is string => typeof x === 'string')
        : [],
      discoveredEntities: Array.isArray(parsed.discoveredEntities) ? parsed.discoveredEntities : [],
      notes: Array.isArray(parsed.notes)
        ? parsed.notes.filter(
            (n): n is PersonalNote =>
              Boolean(n) &&
              typeof n.id === 'string' &&
              typeof n.articleId === 'string' &&
              typeof n.content === 'string'
          )
        : [],
      lastVisitedArticleId:
        typeof parsed.lastVisitedArticleId === 'string' ? parsed.lastVisitedArticleId : null,
      schemaVersion: CURRENT_SCHEMA_VERSION,
    };
  } catch {
    return DEFAULT_USER_STATE;
  }
}

function computeLocalKnowledgeStats(state: LibraryUserState): KnowledgeStats {
  const discovered = state.discoveredEntities ?? [];
  const discoveredFigureIds = new Set(
    discovered.filter((d) => d.entityType === 'figure').map((d) => d.entityId)
  );
  const discoveredEventIds = new Set(
    discovered.filter((d) => d.entityType === 'event').map((d) => d.entityId)
  );
  const discoveredPeriodIds = new Set(
    discovered.filter((d) => d.entityType === 'period').map((d) => d.entityId)
  );

  let articlesExploring = 0;
  let articlesRead = 0;
  let articlesCompleted = 0;

  for (const art of ARTICLES) {
    const prog = state.readingProgress[art.id];
    const completed = state.readArticles.includes(art.id) || prog?.completed || prog?.readingStatus === 'completed';
    const status: ReadingStatus = completed
      ? 'completed'
      : prog?.readingStatus ??
        (prog && prog.progressPercent >= 70
          ? 'read'
          : prog && prog.progressPercent > 0
            ? 'exploring'
            : 'unread');

    if (status === 'completed') {
      articlesCompleted += 1;
      articlesRead += 1;
      discoveredPeriodIds.add(art.periodId);
    } else if (status === 'read') {
      articlesRead += 1;
      discoveredPeriodIds.add(art.periodId);
    } else if (status === 'exploring') {
      articlesExploring += 1;
      discoveredPeriodIds.add(art.periodId);
    }
  }

  const byPeriod = PERIODS.map((period) => {
    const pArticles = ARTICLES.filter((a) => a.periodId === period.id);
    const pFigures = FIGURES.filter((f) => f.periodId === period.id);
    const pEvents = EVENTS.filter((e) => e.periodId === period.id);

    let pExploring = 0;
    let pRead = 0;
    let pCompleted = 0;

    for (const art of pArticles) {
      const prog = state.readingProgress[art.id];
      const completed = state.readArticles.includes(art.id) || prog?.completed || prog?.readingStatus === 'completed';
      if (completed) {
        pCompleted += 1;
        pRead += 1;
      } else if (prog?.readingStatus === 'read' || (prog && prog.progressPercent >= 70)) {
        pRead += 1;
      } else if (prog && (prog.readingStatus === 'exploring' || prog.progressPercent > 0)) {
        pExploring += 1;
      }
    }

    const pDiscFig = pFigures.filter((f) => discoveredFigureIds.has(f.id)).length;
    const pDiscEv = pEvents.filter((e) => discoveredEventIds.has(e.id)).length;
    const totalUnits = pArticles.length + pFigures.length + pEvents.length;
    const doneUnits = pCompleted + pRead * 0.5 - pCompleted * 0.5 + pDiscFig + pDiscEv;
    const completionPercent =
      totalUnits > 0 ? Math.min(100, Math.round((doneUnits / totalUnits) * 100)) : 0;

    return {
      periodId: period.id,
      totalArticles: pArticles.length,
      exploringArticles: pExploring,
      readArticles: pRead,
      completedArticles: pCompleted,
      totalFigures: pFigures.length,
      discoveredFigures: pDiscFig,
      totalEvents: pEvents.length,
      discoveredEvents: pDiscEv,
      completionPercent,
    };
  });

  const overallProgressPercent =
    ARTICLES.length > 0 ? Math.round((articlesCompleted / ARTICLES.length) * 100) : 0;

  return {
    totalArticles: ARTICLES.length,
    articlesExploring,
    articlesRead,
    articlesCompleted,
    totalFigures: FIGURES.length,
    figuresExplored: discoveredFigureIds.size,
    totalEvents: EVENTS.length,
    eventsDiscovered: discoveredEventIds.size,
    totalPeriods: PERIODS.length,
    periodsAccessed: discoveredPeriodIds.size,
    bookmarksCount: state.bookmarks.length,
    favoritesCount: state.favorites.length,
    notesCount: state.notes.length,
    overallProgressPercent,
    byPeriod,
  };
}

export interface ImportResult {
  ok: boolean;
  message: string;
}

interface LibraryContextValue {
  state: LibraryUserState;
  themeColor: ThemeColor;
  themeMode: ThemeMode;
  backgroundId: string;
  isOnline: boolean;
  swStatus: 'unsupported' | 'registering' | 'ready' | 'error';
  syncingBackend: boolean;
  knowledgeStats: KnowledgeStats;
  knowledgeTimeline: KnowledgeTimelineItem[];
  discoveredEntities: DiscoveredEntity[];
  refreshKnowledgeData: () => Promise<void>;
  setTheme: (theme: ReadingTheme) => void;
  setThemeColor: (color: ThemeColor) => void;
  setThemeMode: (mode: ThemeMode) => void;
  setBackgroundId: (bgId: string) => void;
  setFontSize: (size: FontSizePreset) => void;
  setSerifBody: (serif: boolean) => void;
  toggleBookmark: (articleId: string) => void;
  isBookmarked: (articleId: string) => boolean;
  toggleFavorite: (articleId: string) => void;
  isFavorite: (articleId: string) => boolean;
  toggleRead: (articleId: string) => void;
  markAsRead: (articleId: string) => void;
  isRead: (articleId: string) => boolean;
  getArticleStatus: (articleId: string) => ReadingStatus;
  recordArticleVisit: (articleId: string) => void;
  updateReadingProgress: (
    articleId: string,
    progressPercent: number,
    lastSectionId?: string,
    lastScrollY?: number
  ) => void;
  getReadingProgress: (articleId: string) => ReadingProgressRecord | undefined;
  discoverEntity: (
    entityType: DiscoveredEntityType,
    entityId: string,
    periodId?: string,
    title?: string
  ) => void;
  isEntityDiscovered: (entityType: DiscoveredEntityType, entityId: string) => boolean;
  addNote: (
    articleId: string,
    content: string,
    sectionKey?: ArticleSectionKey | 'references'
  ) => Promise<PersonalNote>;
  updateNote: (noteId: string, content: string) => Promise<void>;
  deleteNote: (noteId: string) => Promise<void>;
  getNotesByArticle: (articleId: string) => PersonalNote[];
  exportLibraryJson: () => string;
  importLibraryJson: (rawJson: string) => ImportResult;
  clearReadingHistory: () => void;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

export const LibraryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated, updatePreferences } = useAuth();
  const [state, setState] = useState<LibraryUserState>(loadInitialGuestState);
  const [backendStats, setBackendStats] = useState<KnowledgeStats | null>(null);
  const [knowledgeTimeline, setKnowledgeTimeline] = useState<KnowledgeTimelineItem[]>([]);
  const [syncingBackend, setSyncingBackend] = useState<boolean>(false);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [swStatus, setSwStatus] = useState<'unsupported' | 'registering' | 'ready' | 'error'>(
    () =>
      typeof navigator !== 'undefined' && 'serviceWorker' in navigator
        ? 'registering'
        : 'unsupported'
  );

  const progressSyncTimerRef = useRef<number | null>(null);
  const discoveredCacheRef = useRef<Set<string>>(new Set());
  const readArticlesRef = useRef<string[]>(state.readArticles);

  useEffect(() => {
    readArticlesRef.current = state.readArticles;
  }, [state.readArticles]);

  const themeColor: ThemeColor = state.themeColor ?? 'ivory';
  const themeMode: ThemeMode = state.themeMode ?? (state.theme === 'dark' ? 'dark' : 'light');
  const backgroundId: string = state.backgroundId ?? 'dong-ho-painting';

  // Sync DOM theme attributes & meta tag
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.themeColor = themeColor;
    root.dataset.themeMode = themeMode;
    root.dataset.theme = themeMode === 'dark' ? 'dark' : 'light';
    root.dataset.fontSize = state.fontSize;
    root.dataset.serifBody = String(state.serifBody);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', THEME_META_COLOR[`${themeColor}-${themeMode}`]);
    }
  }, [themeColor, themeMode, state.fontSize, state.serifBody]);

  // The Noel palette is December-only: if a stale 'noel' selection survives
  // into another month (e.g. a guest's saved local state), fall back to the
  // default archival palette so the seasonal theme never leaks outside the season.
  useEffect(() => {
    if (state.themeColor === 'noel' && !isChristmasSeason()) {
      setState((prev) =>
        prev.themeColor === 'noel' ? { ...prev, themeColor: 'ivory' } : prev
      );
    }
  }, [state.themeColor]);

  // Persist guest state to localStorage ONLY when unauthenticated
  useEffect(() => {
    if (isAuthenticated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, isAuthenticated]);

  // Fetch full user state from backend upon authentication
  const refreshKnowledgeData = useCallback(async () => {
    if (!isAuthenticated) return;
    setSyncingBackend(true);
    try {
      const [progRes, statsRes, timelineRes, notesRes] = await Promise.all([
        knowledgeApi.getProgress(),
        knowledgeApi.getStatistics(),
        knowledgeApi.getTimeline({ limit: 60 }),
        notesApi.list(),
      ]);

      const progressMap: Record<string, ReadingProgressRecord> = {};
      const readIds: string[] = [];
      const sortedByRecent = [...progRes.progress].sort((a, b) =>
        b.lastReadAt.localeCompare(a.lastReadAt)
      );

      for (const item of progRes.progress) {
        const completed = item.readingStatus === 'completed';
        if (completed) {
          readIds.push(item.articleId);
        }
        progressMap[item.articleId] = {
          articleId: item.articleId,
          progressPercent: Math.round(item.readingPosition),
          readingStatus: item.readingStatus,
          lastSectionId: item.lastSectionId ?? undefined,
          lastReadAt: item.lastReadAt,
          completed,
        };
      }

      const mappedNotes: PersonalNote[] = notesRes.notes.map((n) => ({
        id: n.id,
        articleId: n.articleId,
        sectionKey: n.sectionKey ?? undefined,
        content: n.content,
        createdAt: n.createdAt,
        updatedAt: n.updatedAt,
      }));

      discoveredCacheRef.current = new Set(
        progRes.discoveredEntities.map((d) => `${d.entityType}:${d.entityId}`)
      );

      setBackendStats(statsRes.statistics);
      setKnowledgeTimeline(timelineRes.timeline);

      setState((prev) => ({
        ...prev,
        bookmarks: progRes.bookmarks,
        favorites: progRes.favorites,
        readArticles: readIds,
        readingProgress: progressMap,
        recentArticleIds: sortedByRecent.map((p) => p.articleId).slice(0, 20),
        lastVisitedArticleId: sortedByRecent[0]?.articleId ?? null,
        discoveredEntities: progRes.discoveredEntities,
        notes: mappedNotes,
      }));
    } catch {
      // Retain existing UI state if network temporarily unavailable
    } finally {
      setSyncingBackend(false);
    }
  }, [isAuthenticated]);

  // Sync preferences & full library state when Auth user changes (login / reload / logout)
  useEffect(() => {
    if (user) {
      const p = user.profile;
      setState((prev) => ({
        ...prev,
        // 'noel' is a December-only seasonal theme never sent to the backend.
        // Keep the current seasonal pick while in season; otherwise adopt the
        // server value (also reverting a stale 'noel' after the season ends).
        themeColor:
          prev.themeColor === 'noel' && isChristmasSeason()
            ? 'noel'
            : sanitizeThemeColor(p.themeColor),
        themeMode: sanitizeThemeMode(p.themeMode),
        theme: p.themeMode === 'dark' ? 'dark' : 'light',
        backgroundId: p.backgroundId || 'dong-ho-painting',
        fontSize: p.fontSize || 'medium',
        serifBody: p.proseFont !== 'sans',
      }));
      void refreshKnowledgeData();
    } else {
      // Logged out -> restore clean guest local state so previous account's data is never leaked
      setBackendStats(null);
      setKnowledgeTimeline([]);
      discoveredCacheRef.current = new Set();
      setState(loadInitialGuestState());
    }
  }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Also reflect profile preference updates from Settings page immediately
  useEffect(() => {
    if (!user) return;
    const p = user.profile;
    setState((prev) => ({
      ...prev,
      themeColor:
        prev.themeColor === 'noel' && isChristmasSeason()
          ? 'noel'
          : sanitizeThemeColor(p.themeColor),
      themeMode: sanitizeThemeMode(p.themeMode),
      theme: p.themeMode === 'dark' ? 'dark' : 'light',
      backgroundId: p.backgroundId || 'dong-ho-painting',
      fontSize: p.fontSize || 'medium',
      serifBody: p.proseFont !== 'sans',
    }));
  }, [
    user,
    user?.profile.themeColor,
    user?.profile.themeMode,
    user?.profile.backgroundId,
    user?.profile.fontSize,
    user?.profile.proseFont,
  ]);

  // Track online/offline state
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Register lightweight service worker
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    let active = true;
    navigator.serviceWorker
      .register('/sw.js')
      .then(() => {
        if (active) setSwStatus('ready');
      })
      .catch(() => {
        if (active) setSwStatus('error');
      });
    return () => {
      active = false;
    };
  }, []);

  const syncPreference = useCallback(
    (patch: Parameters<typeof updatePreferences>[0]) => {
      if (isAuthenticated) {
        void updatePreferences(patch).catch(() => {});
      }
    },
    [isAuthenticated, updatePreferences]
  );

  const setThemeColor = useCallback(
    (color: ThemeColor) => {
      setState((prev) => ({ ...prev, themeColor: color }));
      // 'noel' is a client-side seasonal theme; the backend schema and the
      // server-side preferences column only persist the three archival palettes.
      if (color !== 'noel') {
        syncPreference({ themeColor: color });
      }
    },
    [syncPreference]
  );

  const setThemeMode = useCallback(
    (mode: ThemeMode) => {
      setState((prev) => ({
        ...prev,
        themeMode: mode,
        theme: mode === 'dark' ? 'dark' : 'light',
      }));
      syncPreference({ themeMode: mode });
    },
    [syncPreference]
  );

  const setTheme = useCallback(
    (theme: ReadingTheme) => {
      if (theme === 'sepia') {
        setThemeColor('ivory');
        setThemeMode('light');
      } else {
        setThemeMode(theme === 'dark' ? 'dark' : 'light');
      }
    },
    [setThemeColor, setThemeMode]
  );

  const setBackgroundId = useCallback(
    (bgId: string) => {
      setState((prev) => ({ ...prev, backgroundId: bgId }));
      syncPreference({ backgroundId: bgId });
    },
    [syncPreference]
  );

  const setFontSize = useCallback(
    (fontSize: FontSizePreset) => {
      setState((prev) => ({ ...prev, fontSize }));
      syncPreference({ fontSize });
    },
    [syncPreference]
  );

  const setSerifBody = useCallback(
    (serifBody: boolean) => {
      setState((prev) => ({ ...prev, serifBody }));
      syncPreference({ proseFont: serifBody ? 'serif' : 'sans' });
    },
    [syncPreference]
  );

  const toggleBookmark = useCallback(
    (articleId: string) => {
      const exists = state.bookmarks.includes(articleId);
      setState((prev) => ({
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== articleId)
          : [articleId, ...prev.bookmarks],
      }));
      if (isAuthenticated) {
        const req = exists
          ? readingApi.removeBookmark(articleId)
          : readingApi.addBookmark(articleId);
        void req.then(() => refreshKnowledgeData()).catch(() => {});
      }
    },
    [state.bookmarks, isAuthenticated, refreshKnowledgeData]
  );

  const isBookmarked = useCallback(
    (articleId: string) => state.bookmarks.includes(articleId),
    [state.bookmarks]
  );

  const toggleFavorite = useCallback(
    (articleId: string) => {
      const exists = state.favorites.includes(articleId);
      setState((prev) => ({
        ...prev,
        favorites: exists
          ? prev.favorites.filter((id) => id !== articleId)
          : [articleId, ...prev.favorites],
      }));
      if (isAuthenticated) {
        const req = exists
          ? readingApi.removeFavorite(articleId)
          : readingApi.addFavorite(articleId);
        void req.then(() => refreshKnowledgeData()).catch(() => {});
      }
    },
    [state.favorites, isAuthenticated, refreshKnowledgeData]
  );

  const isFavorite = useCallback(
    (articleId: string) => state.favorites.includes(articleId),
    [state.favorites]
  );

  const toggleRead = useCallback(
    (articleId: string) => {
      const exists = readArticlesRef.current.includes(articleId);
      const nextStatus: ReadingStatus = exists ? 'exploring' : 'completed';
      const now = new Date().toISOString();

      if (progressSyncTimerRef.current) {
        window.clearTimeout(progressSyncTimerRef.current);
        progressSyncTimerRef.current = null;
      }
      readArticlesRef.current = exists
        ? readArticlesRef.current.filter((id) => id !== articleId)
        : [articleId, ...readArticlesRef.current];

      setState((prev) => {
        const existingProgress = prev.readingProgress[articleId];
        const nextPercent = exists
          ? Math.min(existingProgress?.progressPercent ?? 45, 75)
          : 100;

        return {
          ...prev,
          readArticles: exists
            ? prev.readArticles.filter((id) => id !== articleId)
            : [articleId, ...prev.readArticles],
          readingProgress: {
            ...prev.readingProgress,
            [articleId]: {
              articleId,
              progressPercent: nextPercent,
              readingStatus: nextStatus,
              lastSectionId: existingProgress?.lastSectionId,
              lastScrollY: existingProgress?.lastScrollY,
              lastReadAt: now,
              completed: !exists,
            },
          },
        };
      });

      if (isAuthenticated) {
        void readingApi
          .saveProgress({
            articleId,
            readingStatus: nextStatus,
            readingPosition: exists ? 50 : 100,
          })
          .then(() => refreshKnowledgeData())
          .catch(() => {});
      }
    },
    [isAuthenticated, refreshKnowledgeData]
  );

  const markAsRead = useCallback(
    (articleId: string) => {
      const now = new Date().toISOString();
      if (progressSyncTimerRef.current) {
        window.clearTimeout(progressSyncTimerRef.current);
        progressSyncTimerRef.current = null;
      }
      if (!readArticlesRef.current.includes(articleId)) {
        readArticlesRef.current = [articleId, ...readArticlesRef.current];
      }
      setState((prev) => {
        const already = prev.readArticles.includes(articleId);
        const existing = prev.readingProgress[articleId];
        return {
          ...prev,
          readArticles: already ? prev.readArticles : [articleId, ...prev.readArticles],
          readingProgress: {
            ...prev.readingProgress,
            [articleId]: {
              articleId,
              progressPercent: 100,
              readingStatus: 'completed',
              lastSectionId: existing?.lastSectionId,
              lastScrollY: existing?.lastScrollY,
              lastReadAt: now,
              completed: true,
            },
          },
        };
      });

      if (isAuthenticated) {
        void readingApi
          .saveProgress({
            articleId,
            readingStatus: 'completed',
            readingPosition: 100,
          })
          .then(() => refreshKnowledgeData())
          .catch(() => {});
      }
    },
    [isAuthenticated, refreshKnowledgeData]
  );

  const isRead = useCallback(
    (articleId: string) => state.readArticles.includes(articleId),
    [state.readArticles]
  );

  const getArticleStatus = useCallback(
    (articleId: string): ReadingStatus => {
      if (state.readArticles.includes(articleId)) return 'completed';
      const prog = state.readingProgress[articleId];
      if (!prog) return 'unread';
      if (prog.readingStatus) return prog.readingStatus;
      if (prog.completed || prog.progressPercent >= 95) return 'completed';
      if (prog.progressPercent >= 70) return 'read';
      if (prog.progressPercent > 0) return 'exploring';
      return 'unread';
    },
    [state.readArticles, state.readingProgress]
  );

  const recordArticleVisit = useCallback(
    (articleId: string) => {
      const now = new Date().toISOString();
      setState((prev) => {
        const filtered = prev.recentArticleIds.filter((id) => id !== articleId);
        const nextRecent = [articleId, ...filtered].slice(0, 20);
        const existing = prev.readingProgress[articleId];
        return {
          ...prev,
          lastVisitedArticleId: articleId,
          recentArticleIds: nextRecent,
          readingProgress: {
            ...prev.readingProgress,
            [articleId]: existing
              ? { ...existing, lastReadAt: now }
              : {
                  articleId,
                  progressPercent: 2,
                  readingStatus: 'exploring',
                  lastReadAt: now,
                  completed: prev.readArticles.includes(articleId),
                },
          },
        };
      });

      if (isAuthenticated) {
        void readingApi
          .saveProgress({
            articleId,
            readingStatus: state.readArticles.includes(articleId) ? 'completed' : 'exploring',
          })
          .catch(() => {});
      }
    },
    [isAuthenticated, state.readArticles]
  );

  const updateReadingProgress = useCallback(
    (articleId: string, progressPercent: number, lastSectionId?: string, lastScrollY?: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(progressPercent)));
      const alreadyCompleted = readArticlesRef.current.includes(articleId);
      const effectiveStatus: ReadingStatus = alreadyCompleted
        ? 'completed'
        : clamped >= 95
          ? 'completed'
          : clamped >= 70
            ? 'read'
            : clamped > 0
              ? 'exploring'
              : 'unread';
      const effectivePercent =
        alreadyCompleted || effectiveStatus === 'completed' ? 100 : clamped;

      setState((prev) => {
        const existing = prev.readingProgress[articleId];
        const prevPercent = existing?.progressPercent ?? 0;
        const alreadyRead =
          prev.readArticles.includes(articleId) ||
          Boolean(existing?.completed) ||
          existing?.readingStatus === 'completed';
        const finalStatus: ReadingStatus = alreadyRead ? 'completed' : effectiveStatus;
        const finalPercent = alreadyRead || finalStatus === 'completed' ? 100 : clamped;

        if (
          existing &&
          Math.abs(prevPercent - finalPercent) < 1 &&
          existing.lastSectionId === lastSectionId &&
          existing.readingStatus === finalStatus
        ) {
          return prev;
        }

        const now = new Date().toISOString();
        const nextReadArticles =
          finalStatus === 'completed' && !prev.readArticles.includes(articleId)
            ? [articleId, ...prev.readArticles]
            : prev.readArticles;

        return {
          ...prev,
          readArticles: nextReadArticles,
          lastVisitedArticleId: articleId,
          readingProgress: {
            ...prev.readingProgress,
            [articleId]: {
              articleId,
              progressPercent: finalPercent,
              readingStatus: finalStatus,
              lastSectionId: lastSectionId ?? existing?.lastSectionId,
              lastScrollY: typeof lastScrollY === 'number' ? Math.round(lastScrollY) : existing?.lastScrollY,
              lastReadAt: now,
              completed: finalStatus === 'completed',
            },
          },
        };
      });

      if (isAuthenticated) {
        if (progressSyncTimerRef.current) {
          window.clearTimeout(progressSyncTimerRef.current);
        }
        progressSyncTimerRef.current = window.setTimeout(() => {
          const isNowCompleted =
            readArticlesRef.current.includes(articleId) || effectiveStatus === 'completed';
          void readingApi
            .saveProgress({
              articleId,
              readingStatus: isNowCompleted ? 'completed' : effectiveStatus,
              readingPosition: isNowCompleted ? 100 : effectivePercent,
              lastSectionId,
              lastScrollY,
            })
            .catch(() => {});
        }, 900);
      }
    },
    [isAuthenticated]
  );

  const getReadingProgress = useCallback(
    (articleId: string) => state.readingProgress[articleId],
    [state.readingProgress]
  );

  const discoverEntity = useCallback(
    (
      entityType: DiscoveredEntityType,
      entityId: string,
      periodId?: string,
      title?: string
    ) => {
      const cacheKey = `${entityType}:${entityId}`;
      const now = new Date().toISOString();

      setState((prev) => {
        const list = prev.discoveredEntities ?? [];
        const existingIdx = list.findIndex(
          (d) => d.entityType === entityType && d.entityId === entityId
        );
        if (existingIdx >= 0) {
          return prev;
        }
        const entry: DiscoveredEntity = {
          id: `disc-${entityType}-${entityId}`,
          entityType,
          entityId,
          periodId: periodId ?? null,
          status: 'exploring',
          firstDiscoveredAt: now,
          lastInteractedAt: now,
        };
        return {
          ...prev,
          discoveredEntities: [entry, ...list],
        };
      });

      if (isAuthenticated && !discoveredCacheRef.current.has(cacheKey)) {
        discoveredCacheRef.current.add(cacheKey);
        void knowledgeApi
          .discoverEntity({
            entityType,
            entityId,
            periodId,
            status: 'exploring',
            title,
          })
          .then(() => refreshKnowledgeData())
          .catch(() => {
            discoveredCacheRef.current.delete(cacheKey);
          });
      }
    },
    [isAuthenticated, refreshKnowledgeData]
  );

  const isEntityDiscovered = useCallback(
    (entityType: DiscoveredEntityType, entityId: string) =>
      (state.discoveredEntities ?? []).some(
        (d) => d.entityType === entityType && d.entityId === entityId
      ),
    [state.discoveredEntities]
  );

  const addNote = useCallback(
    async (
      articleId: string,
      content: string,
      sectionKey?: ArticleSectionKey | 'references'
    ): Promise<PersonalNote> => {
      const trimmed = content.trim();
      if (isAuthenticated) {
        const { note: saved } = await notesApi.create({
          articleId,
          sectionKey,
          content: trimmed,
        });
        const mapped: PersonalNote = {
          id: saved.id,
          articleId: saved.articleId,
          sectionKey: saved.sectionKey ?? undefined,
          content: saved.content,
          createdAt: saved.createdAt,
          updatedAt: saved.updatedAt,
        };
        setState((prev) => ({ ...prev, notes: [mapped, ...prev.notes] }));
        void refreshKnowledgeData();
        return mapped;
      }

      const now = new Date().toISOString();
      const note: PersonalNote = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        articleId,
        sectionKey,
        content: trimmed,
        createdAt: now,
        updatedAt: now,
      };
      setState((prev) => ({ ...prev, notes: [note, ...prev.notes] }));
      return note;
    },
    [isAuthenticated, refreshKnowledgeData]
  );

  const updateNote = useCallback(
    async (noteId: string, content: string): Promise<void> => {
      const trimmed = content.trim();
      if (!trimmed) return;
      if (isAuthenticated) {
        const { note: updated } = await notesApi.update(noteId, { content: trimmed });
        setState((prev) => ({
          ...prev,
          notes: prev.notes.map((n) =>
            n.id === noteId
              ? { ...n, content: updated.content, updatedAt: updated.updatedAt }
              : n
          ),
        }));
        return;
      }

      const now = new Date().toISOString();
      setState((prev) => ({
        ...prev,
        notes: prev.notes.map((n) =>
          n.id === noteId ? { ...n, content: trimmed, updatedAt: now } : n
        ),
      }));
    },
    [isAuthenticated]
  );

  const deleteNote = useCallback(
    async (noteId: string): Promise<void> => {
      if (isAuthenticated) {
        await notesApi.remove(noteId);
        setState((prev) => ({
          ...prev,
          notes: prev.notes.filter((n) => n.id !== noteId),
        }));
        void refreshKnowledgeData();
        return;
      }

      setState((prev) => ({
        ...prev,
        notes: prev.notes.filter((n) => n.id !== noteId),
      }));
    },
    [isAuthenticated, refreshKnowledgeData]
  );

  const getNotesByArticle = useCallback(
    (articleId: string) => state.notes.filter((n) => n.articleId === articleId),
    [state.notes]
  );

  const exportLibraryJson = useCallback(() => {
    return JSON.stringify(
      {
        archiveName: 'Thư viện Lịch sử Việt Nam — Bản sao lưu cá nhân',
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2
    );
  }, [state]);

  const importLibraryJson = useCallback(
    (rawJson: string): ImportResult => {
      try {
        const parsed = JSON.parse(rawJson) as { data?: Partial<LibraryUserState> } & Partial<LibraryUserState>;
        const payload = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;

        if (!payload || typeof payload !== 'object') {
          return { ok: false, message: 'Tệp JSON không đúng cấu trúc bản sao lưu thư viện.' };
        }

        const nextState: LibraryUserState = {
          theme: payload.themeMode === 'dark' || payload.theme === 'dark' ? 'dark' : 'light',
          themeColor: sanitizeThemeColor(payload.themeColor ?? state.themeColor),
          themeMode: sanitizeThemeMode(payload.themeMode ?? state.themeMode),
          backgroundId:
            typeof payload.backgroundId === 'string' ? payload.backgroundId : backgroundId,
          fontSize:
            payload.fontSize === 'small' ||
            payload.fontSize === 'medium' ||
            payload.fontSize === 'large'
              ? payload.fontSize
              : state.fontSize,
          serifBody: typeof payload.serifBody === 'boolean' ? payload.serifBody : state.serifBody,
          bookmarks: Array.isArray(payload.bookmarks)
            ? payload.bookmarks.filter((x): x is string => typeof x === 'string')
            : [],
          favorites: Array.isArray(payload.favorites)
            ? payload.favorites.filter((x): x is string => typeof x === 'string')
            : [],
          readArticles: Array.isArray(payload.readArticles)
            ? payload.readArticles.filter((x): x is string => typeof x === 'string')
            : [],
          readingProgress:
            payload.readingProgress && typeof payload.readingProgress === 'object'
              ? payload.readingProgress
              : {},
          recentArticleIds: Array.isArray(payload.recentArticleIds)
            ? payload.recentArticleIds.filter((x): x is string => typeof x === 'string')
            : [],
          discoveredEntities: Array.isArray(payload.discoveredEntities)
            ? payload.discoveredEntities
            : [],
          notes: Array.isArray(payload.notes)
            ? payload.notes.filter(
                (n): n is PersonalNote =>
                  Boolean(n) &&
                  typeof n.id === 'string' &&
                  typeof n.articleId === 'string' &&
                  typeof n.content === 'string'
              )
            : [],
          lastVisitedArticleId:
            typeof payload.lastVisitedArticleId === 'string' ? payload.lastVisitedArticleId : null,
          schemaVersion: CURRENT_SCHEMA_VERSION,
        };

        setState(nextState);
        return {
          ok: true,
          message: `Đã khôi phục ${nextState.bookmarks.length} đánh dấu, ${nextState.notes.length} ghi chú và tiến độ đọc.`,
        };
      } catch {
        return {
          ok: false,
          message: 'Không thể phân tích tệp JSON. Hãy kiểm tra tệp sao lưu xuất từ thư viện này.',
        };
      }
    },
    [state.fontSize, state.serifBody, state.themeColor, state.themeMode, backgroundId]
  );

  const clearReadingHistory = useCallback(() => {
    setState((prev) => ({
      ...prev,
      recentArticleIds: [],
      lastVisitedArticleId: null,
    }));
  }, []);

  const knowledgeStats = useMemo<KnowledgeStats>(() => {
    if (isAuthenticated && backendStats) return backendStats;
    return computeLocalKnowledgeStats(state);
  }, [isAuthenticated, backendStats, state]);

  const discoveredEntities = useMemo(
    () => state.discoveredEntities ?? [],
    [state.discoveredEntities]
  );

  const value = useMemo<LibraryContextValue>(
    () => ({
      state,
      themeColor,
      themeMode,
      backgroundId,
      isOnline,
      swStatus,
      syncingBackend,
      knowledgeStats,
      knowledgeTimeline,
      discoveredEntities,
      refreshKnowledgeData,
      setTheme,
      setThemeColor,
      setThemeMode,
      setBackgroundId,
      setFontSize,
      setSerifBody,
      toggleBookmark,
      isBookmarked,
      toggleFavorite,
      isFavorite,
      toggleRead,
      markAsRead,
      isRead,
      getArticleStatus,
      recordArticleVisit,
      updateReadingProgress,
      getReadingProgress,
      discoverEntity,
      isEntityDiscovered,
      addNote,
      updateNote,
      deleteNote,
      getNotesByArticle,
      exportLibraryJson,
      importLibraryJson,
      clearReadingHistory,
    }),
    [
      state,
      themeColor,
      themeMode,
      backgroundId,
      isOnline,
      swStatus,
      syncingBackend,
      knowledgeStats,
      knowledgeTimeline,
      discoveredEntities,
      refreshKnowledgeData,
      setTheme,
      setThemeColor,
      setThemeMode,
      setBackgroundId,
      setFontSize,
      setSerifBody,
      toggleBookmark,
      isBookmarked,
      toggleFavorite,
      isFavorite,
      toggleRead,
      markAsRead,
      isRead,
      getArticleStatus,
      recordArticleVisit,
      updateReadingProgress,
      getReadingProgress,
      discoverEntity,
      isEntityDiscovered,
      addNote,
      updateNote,
      deleteNote,
      getNotesByArticle,
      exportLibraryJson,
      importLibraryJson,
      clearReadingHistory,
    ]
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export function useLibrary(): LibraryContextValue {
  const ctx = useContext(LibraryContext);
  if (!ctx) {
    throw new Error('useLibrary must be used within LibraryProvider');
  }
  return ctx;
}
