// One-time media registry generator.
// Pulls VERIFIED, freely-licensed media (public domain / CC) from the Wikimedia
// Commons API for historical figures, events and periods. Never fabricates URLs:
// every asset recorded below comes straight from a live API response, together
// with its real license, author and source page. Re-run to refresh provenance:
//   node server/scripts/gen-commons-media.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '../../src/data/media.ts');

const API = 'https://commons.wikimedia.org/w/api.php';
const WIKI_API = 'https://vi.wikipedia.org/w/api.php';

// Canonical Vietnamese-Wikipedia article title per figure. The article's lead /
// infobox image is the portrait accepted by mainstream historiography, so we use
// it as the authoritative figure image instead of name-matched Commons guesses.
const FIGURE_WIKI = {
  'fig-hung-vuong': 'Hùng Vương',
  'fig-an-duong-vuong': 'An Dương Vương',
  'fig-hai-ba-trung': 'Hai Bà Trưng',
  'fig-ba-trieu': 'Bà Triệu',
  'fig-ly-bi': 'Lý Nam Đế',
  'fig-khuc-thua-du': 'Khúc Thừa Dụ',
  'fig-ngo-quyen': 'Ngô Quyền',
  'fig-dinh-bo-linh': 'Đinh Tiên Hoàng',
  'fig-le-hoan': 'Lê Hoàn',
  'fig-ly-cong-uan': 'Lý Thái Tổ',
  'fig-ly-thuong-kiet': 'Lý Thường Kiệt',
  'fig-tran-quoc-tuan': 'Trần Hưng Đạo',
  'fig-tran-nhan-tong': 'Trần Nhân Tông',
  'fig-ho-quy-ly': 'Hồ Quý Ly',
  'fig-le-loi': 'Lê Lợi',
  'fig-nguyen-trai': 'Nguyễn Trãi',
  'fig-le-thanh-tong': 'Lê Thánh Tông',
  'fig-mac-dang-dung': 'Mạc Đăng Dung',
  'fig-nguyen-hoang': 'Nguyễn Hoàng',
  'fig-nguyen-hue': 'Quang Trung',
  'fig-nguyen-anh': 'Gia Long',
  'fig-minh-mang': 'Minh Mạng',
  'fig-phan-boi-chau': 'Phan Bội Châu',
  'fig-phan-chau-trinh': 'Phan Châu Trinh',
  'fig-ho-chi-minh': 'Hồ Chí Minh',
  'fig-vo-nguyen-giap': 'Võ Nguyên Giáp',
};

// entityId -> { label, cat?: Commons category (genuine portraits/press), name?: [portrait tokens],
//               query, query2?, match: [title keywords] }
const ENTITIES = {
  // ---- Figures (ancient) ----
  'fig-hung-vuong': { label: 'Các Vua Hùng', cat: 'Các vua Hùng', name: ['hung king', 'vua hung', 'den hung'], query: 'Hung Kings temple Phu Tho Vietnam', match: ['hung', 'temple', 'den'] },
  'fig-an-duong-vuong': { label: 'An Dương Vương', cat: 'An Dương Vương', name: ['an duong vuong', 'duong vuong'], query: 'Co Loa citadel Hanoi', match: ['loa', 'co loa', 'thanh'] },
  'fig-hai-ba-trung': { label: 'Hai Bà Trưng', cat: 'Hai Bà Trưng', name: ['ba trung', 'hai ba', 'trung'], query: 'Trung sisters monument Vietnam', match: ['trung', 'hai ba'] },
  'fig-ba-trieu': { label: 'Bà Triệu', cat: 'Bà Triệu', name: ['ba trieu', 'trieu'], query: 'Ba Trieu statue Vietnam', match: ['trieu', 'ba trieu'] },
  'fig-ly-bi': { label: 'Lý Nam Đế', cat: 'Lý Nam Đế', name: ['ly nam de', 'nam de'], query: 'Ly Nam De temple', match: ['ly', 'nam de', 'tien duong'] },
  'fig-khuc-thua-du': { label: 'Khúc Thừa Dụ', cat: 'Khúc Thừa Dụ', name: ['khuc thua du', 'khuc'], query: 'Khuc Thua Du Vietnam history', match: ['khuc'] },
  'fig-ngo-quyen': { label: 'Ngô Quyền', cat: 'Ngô Quyền', name: ['ngo quyen', 'quyen'], query: 'Ngo Quyen Bach Dang', match: ['ngo', 'quyen', 'bach dang'] },
  'fig-dinh-bo-linh': { label: 'Đinh Bộ Lĩnh', cat: 'Đinh Bộ Lĩnh', name: ['dinh bo linh', 'bo linh', 'tien hoang'], query: 'Dinh Bo Linh temple Hoa Lư', match: ['dinh', 'hoa lu'] },
  'fig-le-hoan': { label: 'Lê Hoàn', cat: 'Lê Hoàn', name: ['le hoan', 'hoan', 'dau hanh'], query: 'Le Hoan le dau hanh', match: ['le', 'hoan', 'dau hanh'] },
  'fig-ly-cong-uan': { label: 'Lý Công Uẩn', cat: 'Lý Công Uẩn', name: ['ly cong uan', 'cong uan'], query: 'Ly Cong Uan statue Thang Long', match: ['ly', 'cong uan', 'edict'] },
  'fig-ly-thuong-kiet': { label: 'Lý Thường Kiệt', cat: 'Lý Thường Kiệt', name: ['ly thuong kiet', 'thuong kiet'], query: 'Ly Thuong Kiet temple', match: ['thuong kiet', 'ly'] },
  'fig-tran-quoc-tuan': { label: 'Trần Quốc Tuấn (Hưng Đạo Vương)', cat: 'Trần Hưng Đạo', name: ['tran hung dao', 'hung dao', 'quoc tuan'], query: 'Tran Hung Dao temple', match: ['hung dao', 'tran', 'quoc tuan'] },
  'fig-tran-nhan-tong': { label: 'Trần Nhân Tông', cat: 'Trần Nhân Tông', name: ['tran nhan tong', 'nhan tong'], query: 'Tran Nhan Tong', match: ['nhan tong', 'tran', 'thien vien', 'tru lam'] },
  // ---- Figures (modern) ----
  'fig-ho-quy-ly': { label: 'Hồ Quý Ly', cat: 'Hồ Quý Ly', name: ['ho quy ly', 'quy ly'], query: 'Ho Quy Ly Thanh hoa citadel', match: ['ho quy ly', 'tay do'] },
  'fig-le-loi': { label: 'Lê Lợi', cat: 'Lê Thái Tổ', name: ['le loi', 'le thai to', 'thai to'], query: 'Le Thai To statue Hanoi', match: ['le loi', 'thai to'] },
  'fig-nguyen-trai': { label: 'Nguyễn Trãi', cat: 'Nguyễn Trãi', name: ['nguyen trai', 'trai'], query: 'Nguyen Trai temple Hanoi', match: ['nguyen trai', 'trai'] },
  'fig-le-thanh-tong': { label: 'Lê Thánh Tông', cat: 'Lê Thánh Tông', name: ['le thanh tong', 'thanh tong'], query: 'Le Thanh Tong Hong Duc', match: ['thanh tong', 'hong duc'] },
  'fig-mac-dang-dung': { label: 'Mạc Đăng Dung', cat: 'Mạc Đăng Dung', name: ['mac dang dung', 'dang dung'], query: 'Mac Dang Dung', match: ['mac', 'dang dung'] },
  'fig-nguyen-hoang': { label: 'Nguyễn Hoàng', cat: 'Nguyễn Hoàng', name: ['nguyen hoang', 'hien vuong'], query: 'Nguyen Hoang Nguyen lord Hue', match: ['nguyen hoang', 'nguyen lord'] },
  'fig-nguyen-hue': { label: 'Nguyễn Huệ (Quang Trung)', cat: 'Quang Trung', name: ['quang trung', 'nguyen hue', 'nguyen hue'], query: 'Quang Trung statue Vietnam', match: ['quang trung', 'hue'] },
  'fig-nguyen-anh': { label: 'Nguyễn Ánh (Gia Long)', cat: 'Gia Long', name: ['gia long', 'nguyen anh'], query: 'Gia Long emperor Minh Mang tomb', match: ['gia long', 'nguyen anh'] },
  'fig-minh-mang': { label: 'Minh Mạng', cat: 'Minh Mạng', name: ['minh mang', 'thieu tri'], query: 'Minh Mang emperor', match: ['minh mang', 'thieu tri'] },
  'fig-phan-boi-chau': { label: 'Phan Bội Châu', cat: 'Phan Bội Châu', name: ['phan boi chau', 'boi chau'], query: 'Phan Boi Chau portrait', match: ['phan boi chau', 'boi chau'] },
  'fig-phan-chau-trinh': { label: 'Phan Châu Trinh', cat: 'Phan Châu Trinh', name: ['phan chau trinh', 'chau trinh'], query: 'Phan Chau Trinh portrait', match: ['chau trinh', 'phan chau'] },
  'fig-ho-chi-minh': { label: 'Hồ Chí Minh', cat: 'Hồ Chí Minh', name: ['ho chi minh', 'chi minh', 'bac ho'], query: 'Ho Chi Minh portrait photograph', match: ['chi minh'] },
  'fig-vo-nguyen-giap': { label: 'Võ Nguyên Giáp', cat: 'Võ Nguyên Giáp', name: ['vo nguyen giap', 'giap', 'dai tuong'], query: 'Vo Nguyen Giap portrait photograph', match: ['giap', 'nguyen giap'] },

  // ---- Events ----
  'evt-son-vi-hoa-binh-bac-son': { label: 'Hòa bình Sơn Vi – Bắc Sơn', query: 'Son Vi Bac Sơn archaeology Vietnam stone tool', query2: 'Vietnam prehistoric stone artifact museum', match: ['son vi', 'bac son', 'stone', 'archaeolog'] },
  'evt-phung-nguyen-dong-son': { label: 'Văn hóa Phùng Nguyên – Đông Sơn', query: 'Dong Son bronze drum Vietnam', query2: 'Dong Son culture artifact Vietnam museum', match: ['dong son', 'phung nguyen', 'drum', 'bronze'] },
  'evt-nha-nuoc-van-lang': { label: 'Nhà nước Văn Lang', query: 'Hung temple Van Lang Vietnam', query2: 'Dong Son bronze Vietnam ancient', match: ['hung', 'van lang', 'temple', 'dong son'] },
  'evt-thanh-co-loa-au-lac': { label: 'Thành Cổ Loa – Âu Lạc', query: 'Co Loa citadel', query2: 'Co Loa temple Vietnam', match: ['loa', 'au lac', 'co loa'] },
  'evt-trieu-da-bac-thuoc': { label: 'Triệu Đà & Bắc thuộc', query: 'Nanyue Trieu Da Vietnam', query2: 'Vietnam ancient Chinese bronze coin', match: ['trieu da', 'nanyue', 'au lac', 'coin'] },
  'evt-khoi-nghia-hai-ba-trung': { label: 'Khởi nghĩa Hai Bà Trưng', query: 'Hai Ba Trung temple festival Vietnam', query2: 'Trung sisters painting Vietnam', match: ['trung', 'hat giang', 'hai ba'] },
  'evt-khoi-nghia-ba-trieu': { label: 'Khởi nghĩa Bà Triệu', query: 'Ba Trieu temple Thanh hoa', query2: 'Ba Trieu riding elephant statue', match: ['trieu', 'ba trieu', 'elephant'] },
  'evt-nha-nuoc-van-xuan': { label: 'Nhà nước Vạn Xuân', query: 'Ly Nam De Van Xuan temple', query2: 'Ly Nam De Vietnam statue', match: ['van xuan', 'tien duong', 'ly nam de'] },
  'evt-khuc-thua-du-905': { label: 'Khúc Thừa Dụ tự chủ (905)', query: 'Khuc Thua Du Vietnam statue', match: ['khuc'] },
  'evt-chien-thang-bach-dang-938': { label: 'Chiến thắng Bạch Đằng 938', query: 'Bach Dang river Ngo Quyen Vietnam', query2: 'Bach Dang victory Vietnam painting', match: ['bach dang', 'ngo quyen', 'river'] },
  'evt-loan-12-su-quan-nha-dinh': { label: 'Nhà Đinh & Thập nhị Sứ quân', query: 'Hoa Lu ancient capital Dinh temple', match: ['hoa lu', 'dinh', 'temple'] },
  'evt-tien-le-chong-tong-981': { label: 'Tiền Lê chống Tống 981', query: 'Le Hoan Bach Dang Vietnam', query2: 'Bach Dang river stakes Vietnam', match: ['le', 'bach dang', 'hoang giang'] },
  'evt-chieu-doi-do-thang-long': { label: 'Chiếu dời đô & Thăng Long 1010', query: 'Thang Long imperial citadel Hanoi', query2: 'Ly dynasty Thang Long edict', match: ['thang long', 'hoang thanh', 'citadel'] },
  'evt-khang-chien-chong-tong-1075-1077': { label: 'Kháng chiến chống Tống 1075–1077', query: 'Ly Thuong Kiet temple Vietnam', query2: 'Nui That Song Cau Vietnam', match: ['thuong kiet', 'ly', 'tong'] },
  'evt-hoi-nghi-binh-than-dien-hong': { label: 'Hội nghị Bình Than & Diên Hồng', query: 'Tran dynasty Dien Hong pagoda Vietnam', match: ['dien hong', 'binh than', 'tran'] },
  'evt-chien-thang-bach-dang-1288': { label: 'Chiến thắng Bạch Đằng 1288', query: 'Bach Dang stakes 1288', query2: 'Tran Hung Dao Bach Dang river', match: ['bach dang', 'cue', 'stake', 'hung dao'] },
  'evt-nha-ho-cai-cach-1400': { label: 'Nhà Hồ cải cách 1400', query: 'Ho dynasty Tay Do citadel Thanh hoa', match: ['ho', 'tay do', 'citadel'] },
  'evt-minh-thuoc-1407': { label: 'Thời Minh thuộc 1407', query: 'Fourth Chinese domination Vietnam Ming coin', query2: 'Le Thai To Vietnam statue', match: ['ming', 'ho quy ly', 'le loi', 'coin'] },
  'evt-khoi-nghia-lam-son-1418': { label: 'Khởi nghĩa Lam Sơn 1418', query: 'Lam Kinh Le Thai To temple Thanh hoa', query2: 'Le Loi sword Hanoi Hoan Kiem', match: ['lam', 'lam kinh', 'le loi', 'thai to'] },
  'evt-luat-hong-duc-1483': { label: 'Quốc Triều Hình Luật (Hồng Đức 1483)', query: 'Hong Duc code Le dynasty manuscript', query2: 'Le Thanh Tong temple Vietnam', match: ['hong duc', 'le', 'manuscript'] },
  'evt-nam-bac-trieu-1527': { label: 'Nam–Bắc triều 1527', query: 'Mac dynasty Vietnam coin', query2: 'Macao Mac dynasty citadel', match: ['mac', 'le', 'nam bac', 'coin'] },
  'evt-trinh-nguyen-phan-tranh-1627': { label: 'Trịnh–Nguyễn phân tranh 1627', query: 'Dong Hoi Linh Son Trinh Nguyen wall', query2: 'Nguyen lord Hue tomb Vietnam', match: ['trinh', 'nguyen', 'luy', 'hoanh', 'linh son'] },
  'evt-rach-gam-xoai-mut-1785': { label: 'Chiến thắng Rạch Gầm – Xoài Mút 1785', query: 'Tay Son Nguyen Hue Vietnam statue', match: ['tay son', 'hue', 'nguyen hue'] },
  'evt-ngoc-hoi-dong-da-1789': { label: 'Ngọc Hồi – Đống Đa 1789', query: 'Dong Da statue Quang Trung Hanoi', query2: 'Quang Trung museum Vietnam', match: ['dong da', 'quang trung', 'ngoc hoi'] },
  'evt-thanh-lap-nha-nguyen-1802': { label: 'Thành lập nhà Nguyễn 1802', query: 'Nguyen dynasty Hue citadel Vietnam', query2: 'Gia Long emperor portrait', match: ['nguyen', 'hue', 'gia long', 'dynasty'] },
  'evt-cai-cach-minh-mang-1831': { label: 'Cải cách Minh Mạng 1831', query: 'Minh Mang emperor Nguyen dynasty portrait', match: ['minh mang', 'thieu tri'] },
  'evt-phap-tan-cong-da-nang-1858': { label: 'Pháp tấn công Đà Nẵng 1858', query: 'Tourane Da Nang 1858 French siege', query2: 'French conquest Cochinchina 1858', match: ['tourane', 'da nang', 'france', 'siege'] },
  'evt-hoa-uoc-patenotre-1884': { label: 'Hòa ước Patenôtre 1884', query: 'Patenotre treaty Tonkin 1884', query2: 'Tonkin 1884 treaty newspaper', match: ['patenotre', 'tonkin', 'treaty', '1884'] },
  'evt-can-vuong-dong-du-duy-tan-1885': { label: 'Phong trào Cần Vương & Duy Tân', query: 'Ham Nghi emperor Vietnam portrait', query2: 'Duy Tan Thanh Thai emperor Hue', match: ['ham nghi', 'duy tan', 'can vuong', 'thanh thai', 'emperor'] },
  'evt-thanh-lap-dcsvn-1930': { label: 'Thành lập Đảng CSVN 1930', query: 'Communist Party Vietnam founding 1930', query2: 'Ho Chi Minh 1930 Hong Kong conference', match: ['party', 'founded', '1930', 'communist'] },
  'evt-cach-mang-thang-tam-1945': { label: 'Cách mạng Tháng Tám 1945', query: 'August Revolution 1945 Vietnam Ba Dinh', query2: 'Declaration of Independence Vietnam 1945 Ho Chi Minh', match: ['august', '1945', 'ba dinh', 'revolution', 'declaration'] },
  'evt-hiep-dinh-geneve-1954': { label: 'Hiệp định Genève 1954', query: 'Geneva conference 1954 Indochina', query2: 'Dien Bien Phu 1954 Vietnam', match: ['geneva', '1954', 'conference', 'dien bien'] },
  'evt-hiep-dinh-paris-1973': { label: 'Hiệp định Paris 1973', query: 'Paris Peace Accords 1973 Vietnam signing', match: ['paris', 'accord', '1973', 'signing'] },
  'evt-thong-nhat-dat-nuoc-1975': { label: 'Đại thắng mùa Xuân 1975', query: 'Fall of Saigon 1975 tank Independence Palace', query2: 'Reunification Vietnam 1975', match: ['1975', 'saigon', 'tan', 'palace', 'tank', 'reunification'] },
  'evt-cong-cuoc-doi-moi-1986': { label: 'Công cuộc Đổi Mới 1986', query: 'Doi Moi Vietnam Hanoi 1990s development', query2: 'Modern Vietnam Hanoi street', match: ['doi moi', '1986', 'vietnam', 'hanoi'] },

  // ---- Periods ----
  'ch-01': { label: 'Tiền sử & Sơ sử', query: 'Vietnam prehistoric Dong Son artifact museum', match: ['dong son', 'vietnam', 'bronze', 'artifact'] },
  'ch-02': { label: 'Văn Lang – Âu Lạc', query: 'Hung kings Dong Son Vietnam ancient bronze', match: ['hung', 'dong son', 'bronze', 'drum'] },
  'ch-03': { label: 'Thời kỳ Bắc thuộc', query: 'Vietnam Chinese domination temple stele', match: ['temple', 'vietnam', 'stele', 'stone'] },
  'ch-04': { label: 'Ngô – Đinh – Tiền Lê', query: 'Hoa Lu ancient capital Vietnam temple pagoda', match: ['hoa lu', 'temple', 'pagoda'] },
  'ch-05': { label: 'Thời Lý – Trần', query: 'Ly Tran dynasty Vietnam temple pagoda', query2: 'One pillar pagoda Hanoi', match: ['pagoda', 'temple', 'tran', 'ly', 'chua'] },
  'ch-06': { label: 'Nhà Hồ – Minh thuộc – Lam Sơn', query: 'Lam Kinh Ho dynasty Vietnam heritage', match: ['lam', 'ho', 'citadel', 'kinh'] },
  'ch-07': { label: 'Lê Sơ – Mạc – Trịnh – Nguyễn', query: 'Le dynasty Vietnam temple Nguyen lord tomb', match: ['le', 'temple', 'nguyen', 'tomb'] },
  'ch-08': { label: 'Tây Sơn & Nhà Nguyễn', query: 'Hue imperial city Nguyen dynasty Vietnam', match: ['hue', 'imperial', 'nguyen', 'citadel'] },
  'ch-09': { label: 'Thời Pháp thuộc', query: 'French Indochina Hanoi old quarter 1900 photograph', query2: 'French Tonkin 19th century', match: ['french', 'indochina', 'hanoi', 'tonkin', 'saigon'] },
  'ch-10': { label: 'Việt Nam 1945 – nay', query: 'Modern Vietnam Hanoi photograph', query2: 'Vietnam 1975 reunification', match: ['vietnam', 'hanoi', '1975', 'saigon'] },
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
  return (s || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(params, base = API) {
  const u = new URL(base);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(u, { headers: { 'User-Agent': 'VietnamHistoryLibrary-media/2.0 (research; personal use)' } });
    if (res.status === 429 || res.status >= 500) {
      const ra = Number(res.headers.get('retry-after') || 0);
      const back = Math.max(ra * 1000, 3000 * (attempt + 1));
      await sleep(back);
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${u}`);
    return res.json();
  }
  throw new Error('giving up after 5 attempts');
}

const FREE_LICENSE = /public domain|\bpd\b|cc[ -]?by|cc0|attribution|share.?alike|art[ -]?libre|gnu|fdl/i;

async function fetchPages(params) {
  const data = await api(params);
  const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
  pages.sort((a, b) => (a.index ?? 99) - (b.index ?? 99));
  return pages;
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
    const nameScore = (entity.name || []).reduce((n, kw) => n + (norm(title).includes(norm(kw)) ? 3 : 0), 0);
    const matchScore = (entity.match || []).reduce((n, kw) => n + (norm(title).includes(norm(kw)) ? 2 : 0), 0);
    out.push({ title, ii, md, license, cats, score: baseScore + nameScore + matchScore, isFree });
  }
  return out;
}

async function pickFor(entity) {
  const seen = new Set();
  const all = [];
  const push = (cs) => { for (const c of cs) { if (seen.has(c.ii.url)) continue; seen.add(c.ii.url); all.push(c); } };

  // 1) Genuine portraits / press photos from the person's dedicated Commons category.
  if (entity.cat) {
    try {
      const pages = await fetchPages({
        action: 'query', format: 'json', generator: 'categorymembers',
        gcmtitle: `Category:${entity.cat}`, gcmtype: 'file', gcmlimit: '20',
        prop: 'imageinfo', iiprop: 'url|extmetadata|mime|size', iiurlwidth: '1280',
      });
      push(extractCandidates(pages, entity, 3));
    } catch { /* category may not exist — fall back to search only */ }
    await sleep(700);
  }

  // 2) Related monuments / artifacts / event imagery from search.
  for (const q of [entity.query, entity.query2].filter(Boolean)) {
    const pages = await fetchPages({
      action: 'query', format: 'json', generator: 'search',
      gsrnamespace: '6', gsrlimit: '20', prop: 'imageinfo',
      iiprop: 'url|extmetadata|mime|size', iiurlwidth: '1280',
      gsrsearch: `${q} filetype:bitmap`,
    });
    push(extractCandidates(pages, entity, 0));
    await sleep(700);
  }

  all.sort((a, b) => (b.score - a.score) || (a.title.length - b.title.length));
  return all;
}

function classifyFromCats(cats) {
  if (!cats) return '';
  if (/PD-Vietnam|PD-1996|PD-old|Public domain/i.test(cats)) return 'Public domain';
  if (/CC BY SA/i.test(cats)) return 'CC BY-SA';
  if (/CC BY/i.test(cats)) return 'CC BY';
  if (/CC0/i.test(cats)) return 'CC0';
  return '';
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
    caption: (desc || c.title.replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, '')).slice(0, 220),
    date: date && date.length < 40 ? date : '',
    sourceName: 'Wikimedia Commons',
  };
}

// Commons canonicalizes File titles with spaces; URLs use underscores.
// Normalize both to spaces so lookups match.
function fileKey(t) {
  return (t || '').replace(/_/g, ' ').trim();
}

// Derive a Commons File: title from an upload.wikimedia.org/commons image URL.
function fileTitleFromUrl(url) {
  try {
    const u = new URL(url);
    if (!/upload\.wikimedia\.org/.test(u.host) || !u.pathname.includes('/wikipedia/commons/')) return null;
    const seg = decodeURIComponent(u.pathname.split('/').pop() || '');
    return seg ? `File:${seg}` : null;
  } catch {
    return null;
  }
}

// Batched: figureId -> canonical Commons File: title of its Wikipedia lead image.
async function fetchFigureLeadFiles() {
  const titles = Object.values(FIGURE_WIKI);
  const byWikiTitle = {};
  for (let i = 0; i < titles.length; i += 25) {
    const chunk = titles.slice(i, i + 25);
    const data = await api(
      { action: 'query', format: 'json', prop: 'pageimages', piprop: 'original', redirects: '1', converttitles: '1', titles: chunk.join('|') },
      WIKI_API
    );
    for (const p of Object.values(data?.query?.pages || {})) {
      if (p.missing !== undefined) continue;
      const src = p.original?.source;
      const ft = src && fileTitleFromUrl(src);
      if (ft) byWikiTitle[norm(p.title)] = ft;
    }
    // Alias redirect targets back to the requested titles (e.g. Lê Hoàn → Lê Đại Hành).
    for (const r of data?.query?.redirects || []) {
      const ft = byWikiTitle[norm(r.to)];
      if (ft) byWikiTitle[norm(r.from)] = ft;
    }
    await sleep(600);
  }
  const out = {};
  for (const [id, wt] of Object.entries(FIGURE_WIKI)) {
    const ft = byWikiTitle[norm(wt)];
    if (ft) out[id] = ft;
  }
  return out;
}

// Batched Commons imageinfo for a set of File: titles -> Map(fileTitle -> asset|null).
async function commonsAssetsForFiles(fileTitles) {
  const uniq = [...new Set(fileTitles)];
  const map = new Map();
  for (let i = 0; i < uniq.length; i += 25) {
    const chunk = uniq.slice(i, i + 25);
    const data = await api({
      action: 'query', format: 'json', redirects: '1', titles: chunk.join('|'),
      prop: 'imageinfo', iiprop: 'url|extmetadata|mime|size', iiurlwidth: '1280',
    });
    for (const p of Object.values(data?.query?.pages || {})) {
      const ii = p.imageinfo?.[0];
      const key = fileKey(p.title || '');
      if (!ii || !/^image\//.test(ii.mime || '')) { map.set(key, null); continue; }
      const md = ii.extmetadata || {};
      const license = stripHtml(md.LicenseShortName?.value || '') || classifyFromCats(md.Categories?.value || '');
      const cats = md.Categories?.value || '';
      const isFree = FREE_LICENSE.test(license) || /PD-|\bCC\b/i.test(cats);
      if (!isFree) { map.set(key, null); continue; }
      const artist = stripHtml(md.Artist?.value || '');
      const desc = stripHtml(md.ImageDescription?.value || '') || stripHtml(md.ObjectName?.value || '');
      const date = stripHtml(md.DateTimeOriginal?.value || md.DateTime?.value || '');
      const url = ii.url;
      const thumb = ii.thumburl || url;
      map.set(key, {
        kind: 'image', src: thumb, srcFull: url, thumb,
        page: ii.descriptionurl,
        license: license || 'Public domain / free license',
        author: artist && artist.length < 160 ? artist : '—',
        caption: (desc || key.replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, '')).slice(0, 220),
        date: date && date.length < 40 ? date : '',
        sourceName: 'Wikimedia Commons',
      });
    }
    await sleep(600);
  }
  return map;
}

async function main() {
  const ids = Object.keys(ENTITIES);
  const registry = {};
  let total = 0;

  // Pre-resolve authoritative figure portraits from Wikipedia lead images.
  let figurePortraits = {};
  try {
    const leadFiles = await fetchFigureLeadFiles();
    const assetMap = await commonsAssetsForFiles(Object.values(leadFiles));
    for (const [id, ft] of Object.entries(leadFiles)) {
      const a = assetMap.get(fileKey(ft));
      if (a) figurePortraits[id] = a;
    }
    console.log(`Resolved Wikipedia-verified portraits for ${Object.keys(figurePortraits).length}/${Object.keys(FIGURE_WIKI).length} figures.`);
  } catch (e) {
    console.log(`Portrait pre-pass failed (${e.message}); figures will fall back to search.`);
  }

  for (let i = 0; i < ids.length; i++) {
    const id = ids[i];
    const entity = ENTITIES[id];
    const isFigure = id.startsWith('fig-');
    await sleep(800);

    if (isFigure && figurePortraits[id]) {
      registry[id] = { label: entity.label, media: [figurePortraits[id]] };
      total += 1;
      console.log(`[${i + 1}/${ids.length}] ${id} -> portrait (Wikipedia): ${figurePortraits[id].page.replace('https://commons.wikimedia.org/wiki/File:', '')} | ${figurePortraits[id].license}`);
      continue;
    }

    try {
      const cands = await pickFor(entity);
      const good = cands.filter((c) => c.score >= 1 && c.isFree).slice(0, 3);
      if (good.length) {
        registry[id] = { label: entity.label, media: good.map((c) => toAsset(entity, c)) };
        total += good.length;
        console.log(`[${i + 1}/${ids.length}] ${id} -> ${good.length} (best: ${good[0].title} | ${good[0].license})`);
      } else {
        console.log(`[${i + 1}/${ids.length}] ${id} -> (no free-license match)`);
      }
    } catch (e) {
      console.log(`[${i + 1}/${ids.length}] ${id} -> ERROR ${e.message}`);
    }
  }

  const header = `// ============================================================================
// media.ts — VERIFIED historical media registry (Wikimedia Commons)
// Generated by server/scripts/gen-commons-media.mjs against the live Commons API.
// Every URL, license, author and source page below is taken from a real API
// response — no URL is hand-invented. Assets are public-domain / CC-licensed.
// Re-run the generator to refresh provenance and dates.
// ============================================================================
import type { MediaAsset } from '../types/library';

export type { MediaAsset };

export interface MediaEntry {
  label: string;
  media: MediaAsset[];
}

export const MEDIA_BY_ENTITY: Record<string, MediaEntry> = `;
  const body = JSON.stringify(registry, null, 2)
    .replace(/\bnull\b/g, 'undefined');
  const footer = `;

import { EXTRA_MEDIA_BY_ENTITY } from './mediaVideos';

function merge(entityId: string | undefined): MediaEntry | undefined {
  const base = entityId ? MEDIA_BY_ENTITY[entityId] : undefined;
  const extra = entityId ? EXTRA_MEDIA_BY_ENTITY[entityId] : undefined;
  if (!base && !extra) return undefined;
  return { label: base?.label ?? extra?.label ?? '', media: [...(base?.media ?? []), ...(extra?.media ?? [])] };
}

export function getMediaFor(entityId: string | undefined): MediaAsset[] {
  return entityId ? merge(entityId)?.media ?? [] : [];
}

export function getMediaLabel(entityId: string | undefined): string | undefined {
  return entityId ? merge(entityId)?.label : undefined;
}
`;
  fs.writeFileSync(OUT, header + body + footer, 'utf8');
  console.log(`\nWrote ${OUT} — ${Object.keys(registry).length} entities, ${total} media assets.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
