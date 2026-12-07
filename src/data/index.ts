import type {
  ArticleRecord,
  EventRecord,
  FigureRecord,
  PeriodRecord,
  SourceRecord,
} from '../types/library';
import { PERIODS } from './periods';
import { SOURCES } from './sources';
import {
  ANCIENT_ARTICLES,
  ANCIENT_EVENTS,
  ANCIENT_FIGURES,
} from './ancientData';
import {
  MODERN_ARTICLES,
  MODERN_EVENTS,
  MODERN_FIGURES,
} from './modernData';

export { PERIODS, SOURCES };

export const ARTICLES: ArticleRecord[] = [
  ...ANCIENT_ARTICLES,
  ...MODERN_ARTICLES,
];

export const EVENTS: EventRecord[] = [
  ...ANCIENT_EVENTS,
  ...MODERN_EVENTS,
].sort((a, b) => a.sortYear - b.sortYear);

export const FIGURES: FigureRecord[] = [
  ...ANCIENT_FIGURES,
  ...MODERN_FIGURES,
];

export function getPeriodById(id: string): PeriodRecord | undefined {
  return PERIODS.find((period) => period.id === id);
}

export function getPeriodBySlug(slug: string): PeriodRecord | undefined {
  return PERIODS.find((period) => period.slug === slug);
}

export function getArticleBySlug(slug: string): ArticleRecord | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getArticleById(id: string): ArticleRecord | undefined {
  return ARTICLES.find((article) => article.id === id);
}

export function getSourceById(id: string): SourceRecord | undefined {
  return SOURCES.find((source) => source.id === id);
}

export function getEventById(id: string): EventRecord | undefined {
  return EVENTS.find((event) => event.id === id);
}

export function getFigureById(id: string): FigureRecord | undefined {
  return FIGURES.find((figure) => figure.id === id);
}

export function getArticlesByPeriodId(periodId: string): ArticleRecord[] {
  return ARTICLES.filter((article) => article.periodId === periodId);
}

export function getEventsByPeriodId(periodId: string): EventRecord[] {
  return EVENTS.filter((event) => event.periodId === periodId);
}

export function getFiguresByPeriodId(periodId: string): FigureRecord[] {
  return FIGURES.filter((figure) => figure.periodId === periodId);
}

export function getSourcesByIds(sourceIds: string[]): SourceRecord[] {
  const idSet = new Set(sourceIds);
  return SOURCES.filter((source) => idSet.has(source.id));
}
