export type SourceTier =
  | 'primary_chronicle'
  | 'institute_research'
  | 'academic_monograph'
  | 'scholarly_journal'
  | 'museum_archive'
  | 'official_education';

export type SourceCategory =
  | 'Sử liệu gốc'
  | 'Công trình nghiên cứu học thuật'
  | 'Tài liệu lưu trữ'
  | 'Văn bản chính thức'
  | 'Tài liệu giáo dục'
  | 'Tài liệu tham khảo bổ trợ';

export type CopyrightStatus =
  | 'public_domain_historical'
  | 'state_archive_restricted'
  | 'copyrighted_reference_only'
  | 'open_educational_citation';

export type VerificationStatus =
  | 'verified_consensus'
  | 'needs_primary_check'
  | 'archaeological_hypothesis'
  | 'legend_and_tradition'
  | 'scholarly_debate';

export type EpistemicKind = 'fact' | 'hypothesis' | 'legend' | 'debate';

export type ThematicDomain =
  | 'Chính trị & Nhà nước'
  | 'Quân sự & Bảo vệ lãnh thổ'
  | 'Kinh tế & Thương mại'
  | 'Văn hóa & Tôn giáo'
  | 'Xã hội & Pháp luật'
  | 'Khảo cổ & Tiền sử'
  | 'Ngoại giao & Hội nhập';

export type SourceVerificationStatus =
  | 'catalog_reference_only'
  | 'needs_direct_inspection';

export type ReadingTheme = 'light' | 'sepia' | 'dark';

export type ThemeColor = 'ivory' | 'heritage' | 'burgundy' | 'noel';

export type ThemeMode = 'light' | 'dark';

export type ProseFont = 'serif' | 'sans';

export type FontSizePreset = 'small' | 'medium' | 'large';

export type ReadingStatus = 'unread' | 'exploring' | 'read' | 'completed';

export type DiscoveredEntityType =
  | 'article'
  | 'figure'
  | 'event'
  | 'period'
  | 'dynasty';

export type BackgroundPresetId =
  | 'dong-ho-painting'
  | 'hang-trong-painting'
  | 'lang-sinh-painting'
  | 'dong-ho-chicken'
  | 'ancient-vietnam-map'
  | 'dong-son-drum'
  | 'ly-tran-pattern'
  | 'nguyen-royal-motif'
  | 'historical-geography'
  | 'heritage-monuments';

export type AvatarPresetId =
  | 'lotus-seal'
  | 'bronze-drum'
  | 'imperial-scroll'
  | 'scholar-brush'
  | 'citadel-gate'
  | 'lac-bird'
  | 'ceramic-celadon'
  | 'woodblock-folio';

export type ArticleSectionKey =
  | 'overview'
  | 'context'
  | 'deep_causes'
  | 'direct_causes'
  | 'actors'
  | 'chronology'
  | 'analysis'
  | 'outcomes'
  | 'long_term_impact'
  | 'significance'
  | 'debates';

export interface SourceRecord {
  id: string;
  title: string;
  shortTitle: string;
  authorsOrInstitution: string;
  originalPeriod?: string;
  publicationInfo: string;
  publisher: string;
  publicationYear: string;
  tier: SourceTier;
  sourceCategory: SourceCategory;
  isPrimary: boolean;
  url: null;
  accessedAt: string;
  periodIds: string[];
  copyrightStatus: CopyrightStatus;
  usageTerms: string;
  verificationStatus: SourceVerificationStatus;
  notes: string;
  recommendedCheckAction: string;
}

export interface DynastyRecord {
  id: string;
  name: string;
  timeframe: string;
  capital?: string;
  founder?: string;
  summary: string;
  epistemicKind: EpistemicKind;
}

export interface PeriodThemeSummary {
  domain: ThematicDomain;
  summary: string;
}

export interface PeriodRecord {
  id: string;
  chapterNumber: number;
  romanNumeral: string;
  slug: string;
  title: string;
  shortTitle: string;
  timeframe: string;
  startYear: number;
  endYear: number | null;
  summary: string;
  historicalContext: string;
  keyTopics: string[];
  dynasties: DynastyRecord[];
  thematicOverview: PeriodThemeSummary[];
  epistemicWarning?: string;
  verificationStatus: VerificationStatus;
  primarySourceIds: string[];
  media?: MediaAsset[];
}

export interface FigureRecord {
  id: string;
  name: string;
  otherNames?: string[];
  lifespan: string;
  role: string;
  periodId: string;
  dynastyName?: string;
  epistemicKind: EpistemicKind;
  verificationStatus: VerificationStatus;
  summary: string;
  biography: string;
  keyContributions: string[];
  historiographyNote: string;
  sourceIds: string[];
  relatedArticleIds: string[];
  media?: MediaAsset[];
}

export interface EventRecord {
  id: string;
  title: string;
  dateLabel: string;
  sortYear: number;
  periodId: string;
  location: string;
  domains: ThematicDomain[];
  epistemicKind: EpistemicKind;
  verificationStatus: VerificationStatus;
  summary: string;
  significance: string;
  figureIds: string[];
  sourceIds: string[];
  articleId?: string;
  media?: MediaAsset[];
}

export interface EpistemicCallout {
  kind: EpistemicKind;
  title: string;
  body: string;
}

export interface ArticleSectionContent {
  key: ArticleSectionKey;
  title: string;
  paragraphs: string[];
  keyPoints?: string[];
  epistemicCallout?: EpistemicCallout;
}

export type ArchivalPlateMotif =
  | 'bronze-drum'
  | 'citadel'
  | 'river-stakes'
  | 'imperial-seal'
  | 'dragon-scroll'
  | 'edict'
  | 'stele'
  | 'woodblock'
  | 'colonial-map'
  | 'archive-folio';

export interface ArchivalPlate {
  catalogCode: string;
  title: string;
  eraLabel: string;
  locationLabel: string;
  caption: string;
  attributionNote: string;
  motif: ArchivalPlateMotif;
}

export type MediaKind = 'image' | 'video';

export interface MediaAsset {
  kind: MediaKind;
  src: string;
  srcFull?: string;
  thumb?: string;
  page: string;
  sourceName: string;
  license: string;
  author: string;
  caption: string;
  date?: string;
}

export interface ArticleRecord {
  id: string;
  slug: string;
  periodId: string;
  title: string;
  subtitle: string;
  timeframe: string;
  location: string;
  domains: ThematicDomain[];
  epistemicKind: EpistemicKind;
  verificationStatus: VerificationStatus;
  verificationNote: string;
  researchCutoff?: string;
  readingTimeMinutes: number;
  wordCount: number;
  updatedAt: string;
  abstract: string;
  archivalPlate: ArchivalPlate;
  sections: ArticleSectionContent[];
  sourceIds: string[];
  figureIds: string[];
  eventIds: string[];
  relatedArticleIds: string[];
}

export interface PersonalNote {
  id: string;
  articleId: string;
  sectionKey?: ArticleSectionKey | 'references';
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReadingProgressRecord {
  articleId: string;
  progressPercent: number;
  readingStatus?: ReadingStatus;
  lastSectionId?: string;
  lastScrollY?: number;
  lastReadAt: string;
  completed: boolean;
}

export interface UserPreferences {
  themeColor: ThemeColor;
  themeMode: ThemeMode;
  backgroundId: string;
  fontSize: FontSizePreset;
  proseFont: ProseFont;
}

export interface UserProfile {
  displayName: string;
  bio: string;
  researchFocus: string;
  avatarType: 'preset' | 'upload';
  avatarPresetId: string;
  avatarUrl: string | null;
  backgroundId: string;
  themeColor: ThemeColor;
  themeMode: ThemeMode;
  fontSize: FontSizePreset;
  proseFont: ProseFont;
}

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  emailVerified: boolean;
  role: 'member' | 'admin';
  createdAt: string;
  updatedAt: string;
  profile: UserProfile;
}

export interface SessionInfo {
  id: string;
  userAgent: string;
  ipAddress: string;
  createdAt: string;
  lastSeenAt: string;
  expiresAt: string;
  isCurrent: boolean;
}

export interface BackendProgress {
  articleId: string;
  readingStatus: ReadingStatus;
  readingPosition: number;
  lastSectionId: string | null;
  startedAt: string;
  lastReadAt: string;
  completedAt: string | null;
}

export interface BackendNote {
  id: string;
  articleId: string;
  sectionKey: ArticleSectionKey | 'references' | null;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface DiscoveredEntity {
  id: string;
  entityType: DiscoveredEntityType;
  entityId: string;
  periodId: string | null;
  status: ReadingStatus;
  firstDiscoveredAt: string;
  lastInteractedAt: string;
}

export interface PeriodKnowledgeStat {
  periodId: string;
  totalArticles: number;
  exploringArticles: number;
  readArticles: number;
  completedArticles: number;
  totalFigures: number;
  discoveredFigures: number;
  totalEvents: number;
  discoveredEvents: number;
  completionPercent: number;
}

export interface KnowledgeStats {
  totalArticles: number;
  articlesExploring: number;
  articlesRead: number;
  articlesCompleted: number;
  totalFigures: number;
  figuresExplored: number;
  totalEvents: number;
  eventsDiscovered: number;
  totalPeriods: number;
  periodsAccessed: number;
  bookmarksCount: number;
  favoritesCount: number;
  notesCount: number;
  overallProgressPercent: number;
  byPeriod: PeriodKnowledgeStat[];
}

export interface KnowledgeTimelineItem {
  id: string;
  actionType:
    | 'article_opened'
    | 'article_read'
    | 'article_completed'
    | 'figure_discovered'
    | 'event_discovered'
    | 'period_explored'
    | 'bookmark_added'
    | 'favorite_added'
    | 'note_created'
    | 'note_updated';
  entityType: DiscoveredEntityType | 'note';
  entityId: string;
  entityTitle: string;
  periodId: string | null;
  metadata?: Record<string, string | number | boolean | null>;
  createdAt: string;
}

export interface LibraryUserState {
  theme: ReadingTheme;
  themeColor?: ThemeColor;
  themeMode?: ThemeMode;
  backgroundId?: string;
  fontSize: FontSizePreset;
  serifBody: boolean;
  bookmarks: string[];
  favorites: string[];
  readArticles: string[];
  readingProgress: Record<string, ReadingProgressRecord>;
  recentArticleIds: string[];
  discoveredEntities?: DiscoveredEntity[];
  notes: PersonalNote[];
  lastVisitedArticleId: string | null;
  schemaVersion: number;
}
