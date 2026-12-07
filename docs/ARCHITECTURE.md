# ĐẶC TẢ KIẾN TRÚC & KẾ HOẠCH TRIỂN KHAI
## Thư viện Lịch sử Việt Nam Cá nhân (Vietnam History Private Library)

> **Phiên bản tài liệu:** 1.0 (Khởi tạo kiến trúc)  
> **Phạm vi sản phẩm:** Ứng dụng web tĩnh cá nhân (Private Digital Archive & Research Reader) độc lập tại `/vietnam-history-library`  
> **Định hướng thẩm mỹ:** Thư viện học thuật + Lưu trữ số (Academic Library & Digital Archive) — tối giản, điềm tĩnh, ưu tiên tuyệt đối trải nghiệm đọc sâu dài hơi.

---

## 1. Phân tích yêu cầu

### 1.1. Mục tiêu cốt lõi & Đối tượng sử dụng
**Thư viện Lịch sử Việt Nam Cá nhân** được thiết kế cho **một người dùng duy nhất (chủ sở hữu thư viện)** có nhu cầu đọc sâu, nghiên cứu có hệ thống, tra cứu chéo và ghi chú lâu dài về toàn bộ tiến trình lịch sử Việt Nam từ thời đại Tiền sử đến năm 2026.

Khác với các cổng thông tin giải trí hay nền tảng học trực tuyến đại trà, hệ thống đặt trọng tâm vào:
- **Chiều sâu học thuật và mạch nhân quả:** Mỗi bài viết là một tiểu luận nghiên cứu chuẩn 12 mục (11 mục tự sự – phân tích + mục 12 tài liệu tham khảo), lý giải rõ bối cảnh, nguyên nhân sâu xa – trực tiếp, diễn biến, kết quả, tác động dài hạn và các tranh luận sử học.
- **Tính trung thực nhận thức luận (Epistemic Integrity):** Phân tách minh bạch giữa 4 lớp tri thức: *Sử liệu đã kiểm chứng (`fact`)*, *Giả thuyết khảo cổ (`hypothesis`)*, *Truyền thuyết – dân gian (`legend`)* và *Vấn đề còn tranh luận học thuật (`debate`)*. Tuyệt đối không bịa URL, số trang hay trích dẫn chưa kiểm chứng.
- **Trải nghiệm đọc kéo dài nhiều giờ (Deep Reading Ergonomics):** Hỗ trợ 3 chế độ màu đọc (*Sáng — Gallery Paper*, *Giấy cổ — Warm Sepia*, *Tối — Archival Dark*), điều chỉnh cỡ chữ (`small` / `medium` / `large`), tùy chọn phông chữ có chân (`Newsreader`) hoặc không chân (`Be Vietnam Pro`), thanh tiến độ đọc theo cuộn trang và mục lục cố định (Sticky TOC).
- **Quyền sở hữu dữ liệu cục bộ (Local-first & Offline-ready):** Toàn bộ trạng thái cá nhân (bookmark, yêu thích, tiến độ đọc, lịch sử đọc gần đây, ghi chú cá nhân theo bài/mục) lưu trực tiếp tại `localStorage` của trình duyệt, có cơ chế **Xuất / Nhập tệp sao lưu JSON** và **Service Worker** hỗ trợ đọc ngoại tuyến.

### 1.2. Phạm vi KHÔNG xây dựng (Non-Goals)
Để giữ không gian nghiên cứu yên tĩnh, bền vững và không phình to kỹ thuật:
- Không đăng nhập công khai, không quản trị đa người dùng, không phân quyền mạng xã hội.
- Không bình luận cộng đồng, không nút chia sẻ mạng xã hội ồn ào, không thông báo tiếp thị.
- Không quảng cáo, không thương mại hóa, không trò chơi hóa (gamification, điểm thưởng, bảng xếp hạng).
- Không dùng hình ảnh minh họa trôi nổi không rõ bản quyền/nguồn gốc; thay bằng **Bản khắc tư liệu typographic (Archival Plate)** có mã lưu trữ, chú thích và ghi chú nguồn minh bạch.

### 1.3. Yêu cầu chức năng (Functional Requirements)
1. **Khung phân kỳ 10 Chương chuẩn mực (`ch-01` – `ch-10`):** Bao phủ liên tục từ Tiền sử & Sơ sử đến Việt Nam 1945 – 2026, kèm cảnh báo nhận thức luận cho Chương I, Chương II và Chương X.
2. **Trang đọc bài chuyên sâu chuẩn 12 mục:** Thanh tiến độ đọc tự động cập nhật, mục lục 12 mục cố định tự đánh dấu mục đang đọc, ghi chú nội tuyến theo từng bài viết, liên kết chéo sang Sự kiện – Nhân vật – Bài viết liên quan và phân loại Tư liệu gốc / Nghiên cứu thứ cấp.
3. **Dòng thời gian tổng hợp (Timeline):** Lọc theo 10 giai đoạn và theo bản chất sử liệu (`fact`, `hypothesis`, `legend`, `debate`).
4. **Danh mục Nhân vật lịch sử:** Tìm kiếm và lọc theo thời kỳ, hiển thị tiểu sử, đóng góp, nhận định sử học (`historiographyNote`) và bài viết liên quan.
5. **Tìm kiếm toàn văn & Lọc đa chiều:** Tìm kiếm xuyên suốt tiêu đề, tóm tắt, **toàn bộ nội dung 11 mục bài viết**, sự kiện, nhân vật và giai đoạn; kết hợp bộ lọc Thời kỳ, Chủ đề (`ThematicDomain`), Nhân vật và Mức độ kiểm chứng (`VerificationStatus`).
6. **Bàn làm việc / Kho cá nhân (`/kho-ca-nhan`):** Quản lý bài đã đánh dấu, bài yêu thích, tiến độ đọc dở/đã đọc, CRUD ghi chú cá nhân, lịch sử đọc gần đây, trạng thái sẵn sàng ngoại tuyến và xuất/nhập bản sao lưu JSON.

---

## 2. Đề xuất Sitemap & Kiến trúc thông tin

```text
/ (Trang chủ — Tổng quan Thư viện)
├── Tiếp tục đọc (Resume Reading Card với % tiến độ)
├── Dòng thời gian tổng quan 10 giai đoạn (Interactive Overview Strip)
├── Mục lục 10 Chương Lịch sử Việt Nam (ch-01 .. ch-10)
├── Chủ đề đang nghiên cứu & Bài viết chuyên khảo nổi bật
│
├── /giai-doan/:slug (Trang chi tiết Giai đoạn — 10 Chương)
│   ├── Bối cảnh lịch sử & Cảnh báo phương pháp sử học (nếu có)
│   ├── Dòng sự kiện tiêu biểu trong giai đoạn
│   ├── Danh sách Triều đại / Thể chế (Dynasties)
│   ├── Các lĩnh vực chuyên đề (Chính trị, Kinh tế, Văn hóa, Xã hội...)
│   ├── Nhân vật lịch sử nổi bật
│   └── Danh sách bài viết chuyên sâu thuộc chương
│
├── /bai-viet/:slug (Trình đọc chuyên sâu — Long-form Academic Reader)
│   ├── Thanh tiến độ đọc cố định trên đỉnh trang
│   ├── Mục lục cố định 12 mục (Sticky TOC)
│   ├── Thông tin thư mục (Niên đại, Địa bàn, Chủ đề, Thời gian đọc, Số từ, Nhãn kiểm chứng)
│   ├── Bản khắc tư liệu biên tập (Archival Plate)
│   ├── 11 Mục tự sự – phân tích có Khung cảnh báo nhận thức luận (Epistemic Callout)
│   ├── Mục 12: Tài liệu tham khảo (Tách riêng Tư liệu gốc & Nghiên cứu thứ cấp)
│   ├── Thanh tác vụ (Bookmark, Yêu thích, Đánh dấu đã đọc, Cỡ chữ, Chế độ màu)
│   ├── Bảng Ghi chú cá nhân nội tuyến (Thêm / Sửa / Xóa)
│   └── Liên kết chéo: Sự kiện – Nhân vật – Bài viết liên quan
│
├── /dong-thoi-gian (Dòng thời gian toàn sử Việt Nam)
│   └── Bộ lọc theo 10 Giai đoạn & Loại hình sử liệu (Kiểm chứng / Giả thuyết / Truyền thuyết / Tranh luận)
│
├── /nhan-vat (Từ điển Nhân vật Lịch sử)
│   └── Tìm kiếm tức thì, lọc theo thời kỳ, tiểu sử, đóng góp & ghi chú sử học
│
├── /tim-kiem (Thư mục & Tìm kiếm toàn văn)
│   └── Tìm toàn văn + Lọc đa chiều (Thời kỳ, Chủ đề, Nhân vật, Mức độ kiểm chứng)
│
└── /kho-ca-nhan (Kho nghiên cứu cá nhân — Personal Research Desk)
    ├── Đánh dấu (Bookmarks) & Yêu thích (Favorites)
    ├── Đang đọc / Đã hoàn thành (kèm thanh tiến độ)
    ├── Trình quản lý Ghi chú cá nhân (CRUD theo bài)
    ├── Lịch sử đọc gần đây
    └── Trạng thái Ngoại tuyến (Service Worker) & Sao lưu / Khôi phục JSON
```

---

## 3. Thiết kế cấu trúc dữ liệu (TypeScript Schema)

Toàn bộ lược đồ định nghĩa tập trung tại [`src/types/library.ts`](../src/types/library.ts), bảo đảm kiểm tra kiểu tĩnh nghiêm ngặt (`strict: true`) giữa các mô-đun dữ liệu và giao diện.

### 3.1. Các kiểu phân loại cốt lõi (Taxonomies)
- **`SourceTier`**: Phân tầng 6 cấp độ nguồn học thuật:
  - `'primary_chronicle'` (Chính sử biên niên & văn kiện gốc)
  - `'institute_research'` (Công trình Viện Sử học / Viện Khảo cổ học / Viện Hàn lâm KHXH)
  - `'academic_monograph'` (Chuyên khảo học thuật)
  - `'scholarly_journal'` (Tạp chí nghiên cứu có phản biện)
  - `'museum_archive'` (Hồ sơ bảo tàng & Trung tâm Lưu trữ quốc gia)
  - `'official_education'` (Giáo trình đại học & tư liệu giáo dục chính thống)
- **`VerificationStatus`**: Trạng thái kiểm chứng tri thức (`'verified_consensus'`, `'needs_primary_check'`, `'archaeological_hypothesis'`, `'legend_and_tradition'`, `'scholarly_debate'`).
- **`EpistemicKind`**: Bản chất dữ kiện (`'fact'`, `'hypothesis'`, `'legend'`, `'debate'`).
- **`ThematicDomain`**: 7 trục chủ đề xuyên suốt (`'Chính trị & Nhà nước'`, `'Quân sự & Bảo vệ lãnh thổ'`, `'Kinh tế & Thương mại'`, `'Văn hóa & Tôn giáo'`, `'Xã hội & Pháp luật'`, `'Khảo cổ & Tiền sử'`, `'Ngoại giao & Hội nhập'`).

### 3.2. Các thực thể dữ liệu chính (Core Entities)
| Thực thể | Tệp nguồn | Khóa chính & Quan hệ | Ghi chú thiết kế |
| :--- | :--- | :--- | :--- |
| `SourceRecord` | `src/data/sources.ts` | `id` (`src-*`) | Cố định `url: null`, có cờ `isPrimary`, `verificationStatus` và `recommendedCheckAction` |
| `PeriodRecord` | `src/data/periods.ts` | `id` (`ch-01`..`ch-10`), `slug`, `primarySourceIds[]` | Chứa `dynasties[]`, `thematicOverview[]`, `keyTopics[]`, `epistemicWarning?` |
| `FigureRecord` | `ancientData.ts`, `modernData.ts` | `id`, `periodId`, `sourceIds[]`, `relatedArticleIds[]` | Kèm `epistemicKind` và `historiographyNote` để phân tích đánh giá sử học |
| `EventRecord` | `ancientData.ts`, `modernData.ts` | `id`, `periodId`, `sortYear`, `figureIds[]`, `sourceIds[]`, `articleId?` | Dùng `sortYear` (số âm cho TCN) để sắp xếp tuyến tính chính xác trên dòng thời gian |
| `ArticleRecord` | `ancientData.ts`, `modernData.ts` | `id`, `slug`, `periodId`, `sections[11]`, `sourceIds[]`, `figureIds[]`, `eventIds[]`, `relatedArticleIds[]` | Chứa đúng 11 mục chuẩn (`overview` → `debates`); mục 12 render tự động từ `sourceIds` |
| `LibraryUserState` | `localStorage` | `schemaVersion`, `theme`, `fontSize`, `serifBody`, `bookmarks[]`, `favorites[]`, `readArticles[]`, `readingProgress`, `recentArticleIds[]`, `notes[]` | Có phiên bản lược đồ (`schemaVersion`) để hỗ trợ di trú và sao lưu/khôi phục JSON an toàn |

### 3.3. Cấu trúc 12 mục chuẩn của một bài viết nghiên cứu
1. `overview` — Tổng quan & Khái niệm trung tâm
2. `context` — Bối cảnh lịch sử (trong nước và khu vực)
3. `deep_causes` — Nguyên nhân sâu xa & Cấu trúc dài hạn
4. `direct_causes` — Nguyên nhân trực tiếp & Bước ngoặt khởi phát
5. `actors` — Nhân vật & Lực lượng lịch sử chủ chốt
6. `chronology` — Diễn biến chính theo trình tự thời gian
7. `analysis` — Phân tích chiến lược, thể chế & quyết sách trọng yếu
8. `outcomes` — Kết quả trực tiếp
9. `long_term_impact` — Tác động dài hạn về chính trị, kinh tế, xã hội & văn hóa
10. `significance` — Ý nghĩa & vị trí trong tiến trình lịch sử Việt Nam
11. `debates` — Quan điểm sử học & Những vấn đề còn tranh luận
12. `references` *(tổng hợp từ `sourceIds`)* — Tài liệu tham khảo & Trạng thái kiểm chứng nguồn

---

## 4. Đề xuất công nghệ & Lý do lựa chọn

| Lớp công nghệ | Lựa chọn | Lý do lựa chọn cho Thư viện cá nhân |
| :--- | :--- | :--- |
| **Giao diện & Định tuyến** | **React 19** + **TypeScript 5.8** + **React Router DOM 7** | Bảo đảm an toàn kiểu dữ liệu tuyệt đối trên toàn bộ kho tri thức; điều hướng SPA mượt mà giữa 10 chương, bài đọc dài, dòng thời gian và tìm kiếm. |
| **Đóng gói & Phát triển** | **Vite 6** | Tốc độ build nhanh, đóng gói ứng dụng tĩnh gọn nhẹ để chạy cục bộ hoặc triển khai trên bất kỳ máy chủ tĩnh nào mà không cần backend phức tạp. |
| **Hệ thống kiểu dáng** | **Tailwind CSS v4** (`@tailwindcss/vite`) + CSS Custom Properties | Dễ xây dựng hệ thống 3 chủ đề đọc (*Sáng / Giấy cổ / Tối*) bằng biến ngữ nghĩa (`--bg-paper`, `--ink-primary`, `--accent-seal`...), kiểm soát nhịp điệu typography (`68ch`, `line-height: 1.85`). |
| **Hệ thống chữ tiếng Việt** | **Newsreader** (tiêu đề & văn bản đọc sách), **Be Vietnam Pro** (UI tiếng Việt sắc nét), **JetBrains Mono** (niên đại & mã lưu trữ) | Khắc phục hoàn toàn lỗi dấu tiếng Việt trên màn hình độ phân giải cao, đem lại cảm giác của ấn phẩm xuất bản hàn lâm. |
| **Biểu tượng** | **lucide-react** | Nét mảnh, tiết chế, đồng bộ với thẩm mỹ lưu trữ số. |
| **Lưu trữ & Ngoại tuyến** | **`localStorage` + JSON Export/Import + Web Manifest + Service Worker (`public/sw.js`)** | Chiến lược *network-first with cache fallback* giúp đọc ổn định khi mất mạng mà không gây lỗi kẹt cache cũ khi cập nhật bài viết mới; người dùng làm chủ hoàn toàn dữ liệu ghi chú. |
| **Chất lượng mã nguồn** | **ESLint 9** + `typescript-eslint` + `tsc -b` | Rà soát lỗi kiểu tĩnh và lỗi móc React trước khi xuất bản. |

---

## 5. Kế hoạch triển khai 3 giai đoạn

### Giai đoạn 1 — Nền tảng kiến trúc & Nội dung cốt lõi 10 Chương (Phiên bản 1.0 — Hiện tại)
- Thiết lập kiến trúc dự án độc lập, lược đồ TypeScript chuẩn hóa, hệ thống 14 nguồn danh mục gốc/thứ cấp không URL giả mạo, và khung phân kỳ đầy đủ 10 Chương (`ch-01` – `ch-10`).
- Biên soạn 10 bài nghiên cứu nền tảng đại diện cho 10 giai đoạn (mỗi bài đủ 12 mục), tối thiểu 21 nhân vật trọng yếu và 31 sự kiện mốc lớn trải dài từ Tiền sử đến 2026.
- Hoàn thiện giao diện thư viện học thuật đầy đủ: 3 chế độ đọc, cỡ chữ tùy biến, trình đọc có Sticky TOC và thanh tiến độ, Dòng thời gian, Nhân vật, Tìm kiếm toàn văn đa bộ lọc, Kho cá nhân với ghi chú CRUD, Sao lưu JSON và Service Worker ngoại tuyến.
- Kiểm định toàn diện: đối chiếu chéo toàn bộ liên kết nội bộ (`periodId`, `sourceIds`, `figureIds`, `eventIds`, `relatedArticleIds`), build sạch, lint sạch và kiểm thử trực quan trên desktop lẫn di động.

### Giai đoạn 2 — Mở rộng chuyên đề & Bản đồ lịch sử tương tác
- Bổ sung mỗi chương lên 3–5 bài chuyên khảo sâu (ví dụ: *Hải thương Hội An – Phố Hiến*, *Chế độ khoa cử Nho học Đại Việt*, *Châu bản triều Nguyễn và chủ quyền Hoàng Sa – Trường Sa*, *Kinh tế Việt Nam thời kỳ Đổi Mới*).
- Tích hợp bản đồ lịch sử dạng SVG tĩnh kiểm chứng (di chỉ Đông Sơn, phòng tuyến Như Nguyệt – Bạch Đằng, ranh giới Đàng Ngoài – Đàng Trong, hành trình mở cõi phương Nam) lưu cục bộ để hoạt động tốt khi ngoại tuyến.
- Nâng cấp hệ thống ghi chú cá nhân: gắn thẻ (tags) cho ghi chú, trích dẫn nhanh đoạn văn (highlight/excerpt) và xuất bộ ghi chú thành tệp Markdown (`.md`) phục vụ viết luận văn/sách.

### Giai đoạn 3 — Đối chiếu sử liệu gốc & Chuyển hóa thành Kho lưu trữ dài hạn
- Chuyển đổi dần các nguồn từ trạng thái `catalog_reference_only` sang trạng thái đã đối chiếu tận gốc (ghi rõ tập, quyển, tờ, số trang và ký hiệu phông lưu trữ sau khi người dùng trực tiếp tra cứu tài liệu in hoặc cơ sở dữ liệu thư viện).
- Cân nhắc bổ sung bộ chỉ mục tìm kiếm mờ (fuzzy search) bỏ dấu tiếng Việt nâng cao (ví dụ gõ `bach dang` tìm ra `Bạch Đằng`) và đồng bộ hóa sao lưu mã hóa tùy chọn sang ổ đĩa cá nhân (Obsidian / Git repo riêng).

---

## 6. Nội dung cần nguồn dữ liệu bên ngoài & Lộ trình kiểm chứng sử liệu

Một nguyên tắc bất biến của thư viện này là **minh bạch về giới hạn của bản biên soạn ban đầu**: mọi nguồn trong [`src/data/sources.ts`](../src/data/sources.ts) hiện đều mang `url: null` và được gán nhãn rõ là `catalog_reference_only` hoặc `needs_direct_inspection`.

### 6.1. Danh mục các nội dung bắt buộc phải đối chiếu nguồn gốc bên ngoài trước khi trích dẫn học thuật
1. **Niên đại khảo cổ tuyệt đối (Chương I & II):**
   - *Nội dung cần kiểm chứng:* Niên đại C14/AMS cụ thể của từng lớp địa tầng tại Sơn Vi, hang Xóm Trại (Hòa Bình), Phùng Nguyên, Đông Sơn và các đợt khai quật mới tại Thành Cổ Loa.
   - *Nguồn cần đối chiếu:* Báo cáo khai quật gốc trên *Tạp chí Khảo cổ học* (Viện Khảo cổ học) và hồ sơ bảo vật quốc gia tại Bảo tàng Lịch sử Quốc gia Việt Nam.
2. **Nguyên văn Hán – Nôm, chiếu biểu, điều luật cổ (Chương III – VIII):**
   - *Nội dung cần kiểm chứng:* Số quyển, số tờ, dị bản chữ Hán trong *Đại Việt sử ký toàn thư* (bản Chính Hòa 1697), *Khâm định Việt sử Thông giám cương mục*, *Bình Ngô đại cáo*, *Lam Sơn thực lục* và điều khoản cụ thể trong *Quốc triều hình luật* (722 điều).
   - *Nguồn cần đối chiếu:* Các bản dịch khảo đính có in kèm nguyên bản chữ Hán của Viện Sử học / Viện Nghiên cứu Hán Nôm (NXB Khoa học xã hội).
3. **Văn bản hành chính triều Nguyễn & Tư liệu chủ quyền (Chương VIII – IX):**
   - *Nội dung cần kiểm chứng:* Ký hiệu phông, tập, tờ, ngày tháng niên hiệu và nguyên văn ngự phê trên *Châu bản triều Nguyễn* và *Mộc bản triều Nguyễn*.
   - *Nguồn cần đối chiếu:* Trung tâm Lưu trữ quốc gia I (Hà Nội) và Trung tâm Lưu trữ quốc gia IV (Đà Lạt) — Cục Văn thư và Lưu trữ nhà nước.
4. **Văn kiện ngoại giao, lưu trữ chiến tranh và số liệu cận – hiện đại (Chương IX & X):**
   - *Nội dung cần kiểm chứng:* Số liệu nhân khẩu – kinh tế Đông Dương (1858–1945), văn kiện gốc Cách mạng tháng Tám 1945, nguyên văn điều khoản *Hiệp định Genève 1954* và *Hiệp định Paris 1973*, hồ sơ ngoại giao giải mật quốc tế và các chỉ số GDP, cơ cấu kinh tế, dân số giai đoạn 1986–2026.
   - *Nguồn cần đối chiếu:* Cục Văn thư và Lưu trữ nhà nước (Trung tâm Lưu trữ quốc gia III), Văn kiện Đảng toàn tập, lưu trữ Bộ Ngoại giao và Niên giám Thống kê của Tổng cục Thống kê Việt Nam.
5. **Tư liệu hình ảnh & Bản đồ lịch sử (Giai đoạn 2):**
   - *Nội dung cần kiểm chứng:* Quyền sử dụng ảnh hiện vật bảo tàng, ảnh lưu trữ Pháp – Việt thế kỷ XIX–XX và bản đồ hành chính qua các thời kỳ.
   - *Quy tắc hiện tại:* Tuyệt đối không gắn ảnh giả hoặc link ảnh bên ngoài không kiểm soát; thay thế bằng `ArchivalPlate` mang tính thư mục.

### 6.2. Lộ trình kiểm chứng sử liệu 4 bước (Verification Protocol)
- **Bước 1 — Phân loại nhận thức luận (Đã thực hiện ở v1.0):** Mọi chương, sự kiện, nhân vật và đoạn nội dung nhạy cảm (truyền thuyết Hùng Vương, giả thuyết Cổ Loa, tranh luận nhà Hồ/nhà Mạc/triều Nguyễn, mốc cắt 2026 của lịch sử đương đại) đều có nhãn `EpistemicKind`, `VerificationStatus` và `EpistemicCallout` hiển thị công khai cho người đọc.
- **Bước 2 — Đối chiếu thư mục bản in gốc (Người dùng thực hiện dần theo chủ đề):** Khi đọc sâu một bài viết, sử dụng cột `recommendedCheckAction` trong mục 12 Tài liệu tham khảo để tra cứu đúng tập, quyển, trang từ sách chuyên khảo hoặc văn kiện gốc và ghi lại vào **Ghi chú cá nhân** của bài đó.
- **Bước 3 — Đối chiếu đa nguồn (Cross-examination):** Với các sự kiện có tranh luận (như cải cách Hồ Quý Ly, vai trò nhà Mạc, chính sách đối ngoại nhà Nguyễn thế kỷ XIX, hoặc bối cảnh ngoại giao 1954–1975), luôn đặt ít nhất hai góc nhìn học thuật cạnh nhau trong mục 11 (`debates`) thay vì áp đặt kết luận đơn tuyến.
- **Bước 4 — Cập nhật định kỳ mốc thời gian đương đại:** Với Chương X (`ch-10`), cập nhật trường `researchCutoff` mỗi khi bổ sung số liệu thống kê mới hoặc sự kiện lịch sử hậu năm 2026, bảo đảm tính minh bạch về thời điểm biên soạn.
