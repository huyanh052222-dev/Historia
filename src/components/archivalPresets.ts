import type { AvatarPresetId, BackgroundPresetId } from '../types/library';

export interface HistoricalBackgroundPreset {
  id: BackgroundPresetId;
  name: string;
  subtitle: string;
  eraNote: string;
}

export const HISTORICAL_BACKGROUNDS: HistoricalBackgroundPreset[] = [
  {
    id: 'dong-ho-painting',
    name: 'Tranh dân gian Đông Hồ',
    subtitle: 'Bản in gỗ "Đám cưới chuột" trên giấy dó — phê phán xã hội hóm hỉnh',
    eraNote: 'Tranh dân gian Đông Hồ (Bắc Ninh)',
  },
  {
    id: 'hang-trong-painting',
    name: 'Tranh dân gian Hàng Trống',
    subtitle: 'Ngũ Hổ (Ngũ Đức Ông) vẽ tay nét mực trầm, sắc đỏ vàng cổ',
    eraNote: 'Tranh dân gian Hàng Trống (Hà Nội)',
  },
  {
    id: 'lang-sinh-painting',
    name: 'Tranh dân gian làng Sình',
    subtitle: 'Tranh thờ in ván khắc giấy đỏ làng Sình — Huế',
    eraNote: 'Tranh dân gian làng Sình (Huế)',
  },
  {
    id: 'dong-ho-chicken',
    name: 'Đông Hồ — Gà Đại Cát',
    subtitle: 'Mẹ con nhà gà trên nền dó vàng — ước mong đại cát, đủ đầy',
    eraNote: 'Tranh dân gian Đông Hồ (Bắc Ninh)',
  },
  {
    id: 'ancient-vietnam-map',
    name: 'Bản đồ Việt Nam cổ',
    subtitle: 'Đường kinh vĩ cổ điển và dải bờ biển chữ S vẽ nét mực trầm',
    eraNote: 'Hồng Đức bản đồ — Địa chí cổ',
  },
  {
    id: 'dong-son-drum',
    name: 'Họa tiết trống đồng Đông Sơn',
    subtitle: 'Mặt trời trung tâm 14 tia cùng vòng đồng tâm khắc chìm',
    eraNote: 'Văn hóa Đông Sơn (TK VII TCN – TK I)',
  },
  {
    id: 'ly-tran-pattern',
    name: 'Hoa văn thời Lý – Trần',
    subtitle: 'Đường vân mây cách điệu và cánh sen đối xứng chạm khắc đá',
    eraNote: 'Thời đại Lý – Trần (1009 – 1400)',
  },
  {
    id: 'nguyen-royal-motif',
    name: 'Họa tiết cung đình triều Nguyễn',
    subtitle: 'Khung ô hộc sơn son, hồi văn và triện lưu trữ Châu bản',
    eraNote: 'Triều Nguyễn (1802 – 1945)',
  },
  {
    id: 'historical-geography',
    name: 'Bản đồ địa lý lịch sử',
    subtitle: 'Lưới trắc địa học thuật, đường đồng mức châu thổ cổ',
    eraNote: 'Địa lý lịch sử & Biên cương',
  },
  {
    id: 'heritage-monuments',
    name: 'Phong cảnh di tích lịch sử',
    subtitle: 'Hình bóng Khuê Văn Các, mái ngói cổ và mặt hồ tĩnh lặng',
    eraNote: 'Di sản kiến trúc & Văn hiến',
  },
];

export interface ResearcherAvatarPreset {
  id: AvatarPresetId;
  label: string;
  monogram: string;
  roleHint: string;
  accentBg: string;
  accentFg: string;
}

export const PRESET_AVATARS: ResearcherAvatarPreset[] = [
  {
    id: 'lotus-seal',
    label: 'Triện Liên Hoa',
    monogram: 'LH',
    roleHint: 'Học giả văn hiến',
    accentBg: '#6B2737',
    accentFg: '#F7EFEA',
  },
  {
    id: 'bronze-drum',
    label: 'Trống đồng Đông Sơn',
    monogram: 'ĐS',
    roleHint: 'Khảo cổ & Sơ sử',
    accentBg: '#5C4028',
    accentFg: '#F8F2E7',
  },
  {
    id: 'imperial-scroll',
    label: 'Cuộn Châu Bản',
    monogram: 'CB',
    roleHint: 'Biên niên & Chính sử',
    accentBg: '#2C3E50',
    accentFg: '#F2EFE9',
  },
  {
    id: 'scholar-brush',
    label: 'Bút Nghiên Sử Quán',
    monogram: 'SQ',
    roleHint: 'Nghiên cứu Hán Nôm',
    accentBg: '#4A433B',
    accentFg: '#F5F0E6',
  },
  {
    id: 'citadel-gate',
    label: 'Cổng Thành Cổ',
    monogram: 'CT',
    roleHint: 'Di sản & Triều đại',
    accentBg: '#284B5B',
    accentFg: '#EEF3F5',
  },
  {
    id: 'lac-bird',
    label: 'Chim Lạc Cổ Đại',
    monogram: 'CL',
    roleHint: 'Văn hóa cổ Việt',
    accentBg: '#3D5A45',
    accentFg: '#F2F5F0',
  },
  {
    id: 'ceramic-celadon',
    label: 'Men Ngọc Lý – Trần',
    monogram: 'MN',
    roleHint: 'Mỹ thuật & Văn hóa',
    accentBg: '#214E3D',
    accentFg: '#EAF2EE',
  },
  {
    id: 'woodblock-folio',
    label: 'Mộc Bản Lưu Trữ',
    monogram: 'MB',
    roleHint: 'Tư liệu & Lưu trữ',
    accentBg: '#5A362C',
    accentFg: '#F6EDE8',
  },
];

export function getBackgroundPreset(id?: string | null): HistoricalBackgroundPreset {
  return (
    HISTORICAL_BACKGROUNDS.find((bg) => bg.id === id) ?? HISTORICAL_BACKGROUNDS[0]
  );
}

export function getAvatarPreset(id?: string | null): ResearcherAvatarPreset {
  return PRESET_AVATARS.find((a) => a.id === id) ?? PRESET_AVATARS[0];
}
