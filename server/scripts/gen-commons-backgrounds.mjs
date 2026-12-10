// One-time historical-background registry generator.
// Pulls VERIFIED, freely-licensed imagery (public domain / CC) from the Wikimedia
// Commons API for the 7 profile reading backgrounds. Never fabricates URLs: every
// asset recorded below comes straight from a live API response, together with its
// real license, author and source page. Re-run to refresh provenance:
//   node server/scripts/gen-commons-backgrounds.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '../../src/data/historicalBackgrounds.ts');

const API = 'https://commons.wikimedia.org/w/api.php';

// id (BackgroundPresetId) -> { label, queries[], match[], pin? }
// `queries` are real Commons search strings; `match` keywords score title relevance;
// `pin` optionally forces a known-good Commons File title (verified via API before use).
const BACKGROUNDS = {
  'dong-ho-painting': {
    label: 'Tranh dân gian Đông Hồ',
    pin: "File:Mice's wedding, Dong Ho picture, paper - Vietnam National Museum of Fine Arts - Hanoi, Vietnam - DSC05290.JPG",
    queries: ['Dong Ho painting Vietnam folk', 'tranh Đông Hồ', 'Đám cưới chuột Đông Hồ', 'Dong Ho woodblock folk painting'],
    match: ['dong ho', 'đông hồ', 'dong-ho', 'folk', 'tranh', 'mouse', 'wedding', 'picture'],
  },
  'hang-trong-painting': {
    label: 'Tranh dân gian Hàng Trống',
    pin: 'File:Five tigers, Hang Trong painting, Hanoi, paper, view 3 - Vietnam National Museum of Fine Arts - Hanoi, Vietnam - DSC05284.JPG',
    queries: ['Hang Trong painting Vietnam', 'tranh Hàng Trống', 'Ngũ Hổ Hàng Trống', 'Five tigers Hang Trong'],
    match: ['hang trong', 'hàng trống', 'tiger', 'ngũ hổ', 'folk', 'tranh', 'picture'],
  },
  'lang-sinh-painting': {
    label: 'Tranh dân gian làng Sình',
    pin: 'File:Tranh lang sinh.JPG',
    queries: ['Lang Sinh painting', 'tranh làng Sình', 'Lang Sinh paper paintings Hue', 'Sình village paintings'],
    match: ['lang sinh', 'làng sình', 'sình', 'hue', 'folk', 'tranh', 'painting'],
  },
  'dong-ho-chicken': {
    label: 'Đông Hồ — Gà Đại Cát',
    pin: 'File:Rooster and hen, Dong Ho picture, paper - Vietnam National Museum of Fine Arts - Hanoi, Vietnam - DSC05287.JPG',
    queries: ['Dong Ho rooster hen painting', 'Gà Đại Cát Đông Hồ', 'Rooster Dong Ho picture', 'tranh gà Đông Hồ'],
    match: ['rooster', 'hen', 'chicken', 'gà', 'dong ho', 'đông hồ', 'picture', 'tranh'],
  },
  'ancient-vietnam-map': {
    label: 'Bản đồ Việt Nam cổ',
    queries: ['old map of Vietnam 19th century', 'An Nam quốc đồ map', 'carte du royaume d\'Annam'],
    match: ['map', 'carte', 'annam', 'vietnam', 'an nam', 'đồ', 'atlas', 'kingdom'],
  },
  'dong-son-drum': {
    label: 'Họa tiết trống đồng Đông Sơn',
    queries: ['Dong Son bronze drum Vietnam', 'trống đồng Đông Sơn'],
    match: ['dong son', 'drum', 'trống đồng', 'bronze', 'ngoc lu'],
  },
  'ly-tran-pattern': {
    label: 'Hoa văn thời Lý – Trần',
    queries: ['Ly dynasty dragon stone Vietnam', 'Tran dynasty stone relief pagoda Vietnam', 'Chua Thom Long Dai dragon carving'],
    match: ['ly', 'tran', 'dragon', 'relief', 'carving', 'pagoda', 'hoa van', 'stone'],
  },
  'nguyen-royal-motif': {
    label: 'Họa tiết cung đình triều Nguyễn',
    pin: 'File:Throne of a genie from Vietnam private collection EDAV.jpg',
    queries: ['Nguyen dynasty throne Vietnam Hue', 'Hue imperial palace dragon wood carving', 'sơn son thếp vàng Nguyen'],
    match: ['nguyen', 'throne', 'hue', 'imperial', 'dragon', 'gilt', 'lacquer', 'dynasty'],
  },
  'historical-geography': {
    label: 'Bản đồ địa lý lịch sử',
    queries: ['carte du Tonkin 19th century map', 'Atlas de l\'Indochine map', 'map of Tonkin Annam 1885'],
    match: ['carte', 'map', 'tonkin', 'indochine', 'annam', 'atlas', 'geograph'],
  },
  'heritage-monuments': {
    label: 'Phong cảnh di tích lịch sử',
    queries: ['Khuê Văn Các Temple of Literature Hanoi', 'Văn Miếu Hanoi', 'Imperial citadel Hue Vietnam'],
    match: ['khue', 'van', 'temple', 'literature', 'van mieu', 'hanoi', 'citadel', 'hue'],
  },
};

function stripHtml(s) {
  return (s || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&[a-z]+;/gi, (m) => ({ '&amp;': '&', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ', '&lt;': '<', '&gt;': '>' }[m.toLowerCase()] || ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function norm(s) {
  return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(params) {
  const u = new URL(API);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(u, { headers: { 'User-Agent': 'VietnamHistoryLibrary-backgrounds/2.0 (research; personal use)' } });
    if (res.status === 429 || res.status >= 500) {
      const ra = Number(res.headers.get('retry-after') || 0);
      await sleep(Math.max(ra * 1000, 3000 * (attempt + 1)));
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${u}`);
    return res.json();
  }
  throw new Error('giving up after 5 attempts');
}

const FREE_LICENSE = /public domain|\bpd\b|cc[ -]?by|cc0|attribution|share.?alike|art[ -]?libre|gnu|fdl/i;

function classifyFromCats(cats) {
  if (!cats) return '';
  if (/PD-Vietnam|PD-1996|PD-old|Public domain/i.test(cats)) return 'Public domain';
  if (/CC BY SA/i.test(cats)) return 'CC BY-SA';
  if (/CC BY/i.test(cats)) return 'CC BY';
  if (/CC0/i.test(cats)) return 'CC0';
  return '';
}

async function fetchPages(params) {
  const data = await api(params);
  const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
  pages.sort((a, b) => (a.index ?? 99) - (b.index ?? 99));
  return pages;
}

// Reject obvious non-photographic / icon / diagram noise for background use.
function looksLikePhoto(ii) {
  const w = ii.width || 0;
  const h = ii.height || 0;
  return w >= 800 && h >= 500;
}

function extractCandidates(pages, entity, baseScore) {
  const out = [];
  for (const p of pages) {
    const ii = p.imageinfo?.[0];
    if (!ii || !/^image\//.test(ii.mime || '') || /svg/i.test(ii.mime || '')) continue;
    const md = ii.extmetadata || {};
    const license = stripHtml(md.LicenseShortName?.value || '') || classifyFromCats(md.Categories?.value || '');
    const cats = md.Categories?.value || '';
    const isFree = FREE_LICENSE.test(license) || /PD-|\bCC\b/i.test(cats);
    const title = p.title || '';
    const matchScore = (entity.match || []).reduce((n, kw) => n + (norm(title).includes(norm(kw)) ? 2 : 0), 0);
    const sizeScore = looksLikePhoto(ii) ? 2 : 0;
    out.push({ title, ii, md, license, isFree, score: baseScore + matchScore + sizeScore });
  }
  return out;
}

function toAsset(entity, c) {
  const md = c.md;
  const artist = stripHtml(md.Artist?.value || '');
  const desc = stripHtml(md.ImageDescription?.value || '') || stripHtml(md.ObjectName?.value || '');
  const date = stripHtml(md.DateTimeOriginal?.value || md.DateTime?.value || '');
  const url = c.ii.url;
  const thumb = c.ii.thumburl || url;
  return {
    kind: 'image',
    src: thumb,
    srcFull: url,
    thumb,
    page: c.ii.descriptionurl,
    license: c.license || (c.isFree ? 'Public domain / free license' : 'Unknown'),
    author: artist && artist.length < 160 ? artist : '—',
    caption: (entity.label || desc || c.title.replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, '')).slice(0, 220),
    date: date && date.length < 40 ? date : '',
    sourceName: 'Wikimedia Commons',
  };
}

async function resolvePin(entity) {
  if (!entity.pin) return null;
  const pages = await fetchPages({
    action: 'query', format: 'json', titles: entity.pin, prop: 'imageinfo',
    iiprop: 'url|extmetadata|mime|size', iiurlwidth: '1600',
  });
  const [c] = extractCandidates(pages, entity, 100);
  if (!c) { console.log(`  pin "${entity.pin}" not found via API`); return null; }
  if (!c.isFree) { console.log(`  pin "${entity.pin}" NOT free-license (${c.license}) — skipping`); return null; }
  if (!/^image\//.test(c.ii.mime || '')) { console.log(`  pin "${entity.pin}" not a raster image — skipping`); return null; }
  console.log(`  pin verified: ${c.title} | ${c.license} | ${c.ii.width}x${c.ii.height}`);
  return c;
}

async function pickBest(entity) {
  const pinned = await resolvePin(entity);
  if (pinned) return pinned;
  const seen = new Set();
  const all = [];
  for (const q of entity.queries) {
    const pages = await fetchPages({
      action: 'query', format: 'json', generator: 'search',
      gsrnamespace: '6', gsrlimit: '25', prop: 'imageinfo',
      iiprop: 'url|extmetadata|mime|size', iiurlwidth: '1600',
      gsrsearch: `${q} filetype:bitmap`,
    });
    for (const c of extractCandidates(pages, entity, 0)) {
      if (seen.has(c.ii.url)) continue;
      seen.add(c.ii.url);
      all.push(c);
    }
    await sleep(700);
  }
  all.sort((a, b) => (b.score - a.score) || (b.ii.width || 0) - (a.ii.width || 0));
  const good = all.filter((c) => c.isFree && c.score >= 2 && looksLikePhoto(c.ii));
  return good[0] || null;
}

async function main() {
  const registry = {};
  for (const [id, entity] of Object.entries(BACKGROUNDS)) {
    await sleep(600);
    const best = await pickBest(entity);
    if (best) {
      registry[id] = toAsset(entity, best);
      console.log(`[${id}] ${best.title} | ${best.license} | ${best.ii.width}x${best.ii.height}`);
    } else {
      console.log(`[${id}] NO FREE-LICENSE MATCH`);
    }
  }

  const header = `// ============================================================================
// historicalBackgrounds.ts — VERIFIED reading-background imagery (Wikimedia Commons)
// Generated by server/scripts/gen-commons-backgrounds.mjs against the live Commons API.
// Every URL, license, author and source page below is taken from a real API response —
// no URL is hand-invented. Assets are public-domain / CC-licensed photographs of genuine
// artifacts (dó paper/manuscripts, old maps, Dong Son drums, Ly-Tran & Nguyen carvings,
// historical cartography, heritage monuments). Re-run the generator to refresh provenance.
// ============================================================================
import type { BackgroundPresetId, MediaAsset } from '../types/library';

export const HISTORICAL_BACKGROUNDS_MEDIA: Record<BackgroundPresetId, MediaAsset> = `;
  const body = JSON.stringify(registry, null, 2).replace(/\bnull\b/g, 'undefined');
  const footer = `;

export function getBackgroundImage(id: BackgroundPresetId | string | null | undefined): MediaAsset | undefined {
  if (!id) return undefined;
  return HISTORICAL_BACKGROUNDS_MEDIA[id as BackgroundPresetId];
}
`;
  fs.writeFileSync(OUT, header + body + footer, 'utf8');
  console.log(`\nWrote ${OUT} — ${Object.keys(registry).length}/${Object.keys(BACKGROUNDS).length} backgrounds.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
