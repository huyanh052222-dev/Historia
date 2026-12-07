# KẾ HOẠCH NÂNG CẤP KIẾN TRÚC TOÀN DIỆN (V2.0)
## Thư viện Lịch sử Việt Nam — Vietnam History Library

> **Phạm vi nâng cấp:** Chuyển hóa từ ứng dụng thư viện tĩnh lưu cục bộ (`localStorage`) sang kiến trúc **Full-Stack Research Platform** bảo mật cao có xác thực tài khoản thực, cơ sở dữ liệu quan hệ (PostgreSQL / SQLite cục bộ), hệ thống 6 chủ đề thiết kế (3 bảng màu × 2 chế độ Sáng/Tối), bản đồ Tri thức Đã Khám Phá (Discovered Knowledge System) và quản trị nguồn sử liệu minh bạch bản quyền.

---

## 1. Kiểm toán mã nguồn hiện tại (Codebase Audit v1.0)

### 1.1. Điểm mạnh đã kiểm chứng từ v1.0
- **Kho tri thức học thuật nhất quán:** 10 chương lịch sử hoàn chỉnh (`ch-01`..`ch-10`), 10 bài nghiên cứu sâu (~2.900–3.600 từ/bài, đủ 11 mục tự sự + mục 12 tài liệu tham khảo), 35 sự kiện biên niên, 26 nhân vật lịch sử và 14 nguồn thư mục chuẩn không URL giả mạo.
- **Tính nghiêm cẩn nhận thức luận:** Phân định rõ `fact` / `hypothesis` / `legend` / `debate`, có cảnh báo phương pháp sử học riêng cho Chương I, Chương II và Chương X (kèm mốc cắt nghiên cứu `2026-12`).
- **Giao diện đọc tối giản, không nhiễu:** React 19 + TypeScript 5.8 + Tailwind CSS v4 + Vite 6; typography `Newsreader` + `Be Vietnam Pro` + `JetBrains Mono`; build sạch, lint sạch, đã xác minh ngoại tuyến qua Service Worker (`public/sw.js`).

### 1.2. Các giới hạn cốt lõi của v1.0 cần giải quyết ở v2.0
1. **Dữ liệu người dùng chỉ nằm cục bộ trong `localStorage`:** Mất dữ liệu nếu xóa trình duyệt, không thể đồng bộ đa thiết bị, không có tài khoản xác thực thực sự và không có lịch sử phiên làm việc (`sessions`).
2. **Hệ thống giao diện mới chỉ có 3 chủ đề đơn lẻ (`light` / `sepia` / `dark`):** Chưa hỗ trợ ma trận 6 chủ đề có hệ thống theo sắc thái lưu trữ (3 bảng màu × 2 chế độ Sáng/Tối) và chưa có cá nhân hóa hồ sơ (avatar tải lên an toàn, nền thư viện lịch sử tuyển chọn).
3. **Trang `/kho-ca-nhan` mới chỉ là danh sách phẳng:** Chưa phân tách rõ trạng thái *Mở xem (`exploring`)* với *Đã đọc (`read`)* và *Hoàn thành (`completed`)*, chưa có Bản đồ Khám phá Lịch sử theo 10 giai đoạn, chưa ghi nhận khám phá nhân vật/sự kiện vào CSDL và chưa có Dòng thời gian Tri thức cá nhân (`user_activity_logs`).
4. **Siêu dữ liệu nguồn sử liệu cần chuẩn hóa pháp lý – học thuật sâu hơn:** Cần bổ sung rõ 6 nhóm nguồn (`sourceCategory`), nhà xuất bản, năm xuất bản, ngày tra cứu thư mục (`accessedAt`), liên kết đa chương (`periodIds`), tình trạng bản quyền (`copyrightStatus`) và điều khoản sử dụng (`usageTerms`), kèm trang tra cứu nguồn chuyên biệt `/nguon-tai-lieu`.

---

## 2. Kiến trúc Backend & Cơ sở dữ liệu (PostgreSQL + Local SQLite)

### 2.1. Kiến trúc phân tầng (`server/`)
- **Runtime & Framework:** Node.js (v24) + TypeScript + Express + Zod + Helmet + Express Rate Limit + Multer + Nodemailer.
- **Tầng truy cập dữ liệu song phương (`server/src/db/`):**
  - **Production / Docker:** Kết nối **PostgreSQL 16** thông qua `pg` khi biến môi trường `DATABASE_URL` bắt đầu bằng `postgres://` hoặc `postgresql://`.
  - **Local Development không cần daemon Postgres:** Tự động chạy cơ sở dữ liệu quan hệ thực **SQLite** tại `server/data/library.db` thông qua bộ chuyển đổi truy vấn tham số hóa thống nhất (100% parameterized queries — tuyệt đối không nối chuỗi SQL).
  - **Quản trị di trú (Migrations):** Theo dõi phiên bản tại bảng `schema_migrations` và chạy tệp SQL khởi tạo chuẩn `server/migrations/001_init.sql` cùng seed idempotent cho `historical_sources`, `historical_articles`, `article_sources`.

### 2.2. Lược đồ 15 bảng quan hệ cốt lõi
1. **Định danh & Bảo mật:** `users`, `user_profiles`, `sessions`, `email_verification_tokens`, `password_reset_tokens`, `email_outbox_logs`.
2. **Tri thức & Đọc nghiên cứu cá nhân:** `user_reading_progress`, `user_bookmarks`, `user_favorites`, `user_discovered_entities`, `user_activity_logs`, `user_notes`.
3. **Danh mục sử liệu & Liên kết tri thức:** `historical_sources`, `historical_articles`, `article_sources`.

Mọi bảng thuộc sở hữu cá nhân đều có khóa ngoại `user_id REFERENCES users(id) ON DELETE CASCADE`, chỉ mục tối ưu hóa truy vấn theo `(user_id, ...)` và ràng buộc duy nhất (`UNIQUE`) chống trùng lặp bản ghi.

### 2.3. Chuẩn giao tiếp API & Proxy phát triển
- Toàn bộ REST API đặt dưới tiền tố `/api/*`, tệp avatar an toàn phục vụ qua `/uploads/avatars/*`.
- Trong môi trường phát triển, `vite.config.ts` chuyển tiếp (proxy) trực tiếp `/api` và `/uploads` sang `http://localhost:4000`, giúp cookie `SameSite=Lax` hoạt động đồng nhất cùng nguồn (same-origin) giữa frontend (`:5185`) và backend (`:4000`).

---

## 3. Mô hình Bảo mật (Defense-in-Depth Security Model)

1. **Mật khẩu & Xác thực:**
   - Băm mật khẩu bằng chuẩn mạnh (Argon2id / bcryptjs cost ≥ 12 / scrypt salt ngẫu nhiên + so sánh hằng thời gian `timingSafeEqual`). Tuyệt đối không lưu mật khẩu dạng rõ và không tự chế thuật toán mã hóa.
   - Chính sách mật khẩu tối thiểu 10 ký tự gồm chữ hoa, chữ thường, chữ số và ký tự đặc biệt.
2. **Phiên đăng nhập (Session Security):**
   - Token phiên ngẫu nhiên độ entropy cao lưu trong cookie `HttpOnly`, `SameSite=Lax`, `Secure` (trong production) — **tuyệt đối không lưu token xác thực trong `localStorage`**.
   - Bảng `sessions` lưu `expires_at`, `revoked_at`, `user_agent`, `ip_address`, `last_seen_at` cho phép người dùng xem danh sách thiết bị, thu hồi từng phiên hoặc đăng xuất toàn bộ thiết bị (`POST /api/auth/logout-all`).
3. **Chống CSRF (Double-Submit Cookie Pattern):**
   - `GET /api/auth/csrf` phát hành cookie `vhl_csrf` (non-HttpOnly) và trả `{ csrfToken }`. Mọi yêu cầu thay đổi trạng thái (`POST`, `PATCH`, `DELETE`) đã xác thực bắt buộc đính kèm header `X-CSRF-Token` khớp chính xác với cookie.
4. **Xác thực Email & Đặt lại Mật khẩu:**
   - Token 32 byte ngẫu nhiên (`crypto.randomBytes(32)`), chỉ lưu mã băm `SHA-256` (`token_hash`) kèm `expires_at` và `used_at` (dùng một lần duy nhất).
   - Phản hồi không tiết lộ tồn tại tài khoản (non-enumerating responses) trên đăng nhập, quên mật khẩu và gửi lại email xác thực; giới hạn gửi lại tối đa 3 lần/giờ.
   - Trong môi trường dev không có SMTP thực, email kết xuất thật được lưu vào `email_outbox_logs` và mở cổng kiểm tra `GET /api/dev/outbox` **chỉ khi `NODE_ENV !== 'production'`**.
5. **Chống Brute-Force, IDOR, SQLi & XSS:**
   - `express-rate-limit` kết hợp bộ đếm đăng nhập sai và khóa tạm thời theo tài khoản.
   - Mọi truy vấn dữ liệu cá nhân (ghi chú, tiến độ, đánh dấu, phiên) bắt buộc lọc theo `req.user.id` từ phiên hợp lệ — phớt lờ mọi `user_id` giả mạo trong body/params.
   - Xác thực schema bằng `zod`, giới hạn thân JSON `100kb`, lọc bỏ thẻ HTML/script trên đầu vào văn bản và thiết lập header an ninh qua `helmet`.
6. **Tải lên Avatar An toàn (`PATCH /api/users/me/avatar`):**
   - Hỗ trợ chọn bộ biểu trưng cài sẵn (`AvatarPresetId`) hoặc tải ảnh multipart tối đa 2 MB.
   - Kiểm tra **magic bytes thực tế** của tệp (PNG `89 50 4E 47`, JPEG `FF D8 FF`, WebP `RIFF....WEBP`) — từ chối SVG, HTML và MIME giả mạo; đổi tên thành `<UUID>.<ext>` và phục vụ kèm `X-Content-Type-Options: nosniff` + `Content-Security-Policy: default-src 'none'`.

---

## 4. Hệ thống Thiết kế 6 Chủ đề (3 Bảng màu × 2 Chế độ)

Tất cả các thành phần giao diện sử dụng chung bộ biến CSS ngữ nghĩa (`--bg`, `--surface`, `--surface-elevated`, `--primary`, `--secondary`, `--text`, `--muted`, `--border`, `--accent`, `--card`, `--hover`, `--active`) được gắn qua thuộc tính `[data-theme-color="..."][data-theme-mode="..."]`:

| Bảng màu (`themeColor`) | Cảm hứng Di sản | Chế độ Sáng (`light`) | Chế độ Tối (`dark`) |
| :--- | :--- | :--- | :--- |
| **`ivory` — Classic Ivory** | Giấy dó cổ, mực tàu, bìa sách lưu trữ | Giấy ngà ấm, mực nâu-than, nhấn nâu đồng cổ | Đêm lưu trữ ấm, nền than nâu trầm, chữ kem dịu mắt |
| **`heritage` — Heritage Green** | Men ngọc Lý – Trần, rêu đá di tích, thư viện cổ điển | Đá vôi sáng thanh khiết, xanh ngọc bích trầm | Nền đá phiến xanh trầm, điểm nhấn ngọc lục bảo cổ |
| **`burgundy` — Royal Burgundy** | Son dấu triều đình, đồng hun, văn bản cung đình | Kem ấm cổ điển, đỏ son trầm & đồng đánh bóng | Nền gỗ gụ – rượu vang trầm, nhấn vàng đồng ấm |

- Trạng thái cá nhân hóa (6 chủ đề, hình nền lịch sử 7 mẫu tuyển chọn, cỡ chữ, phông chữ đọc sách) được lưu vào `user_profiles` thông qua `PATCH /api/users/me/preferences` khi đăng nhập và tự động đồng bộ ngay sau khi đăng nhập.

---

## 5. Kiến trúc Hệ thống Tri thức Đã Khám Phá (Discovered Knowledge System)

Hệ thống nâng cấp `/tri-thuc` (giữ bí danh tương thích `/kho-ca-nhan`) thành một không gian theo dõi hành trình nghiên cứu khoa học:
1. **Bốn trạng thái đọc minh bạch (`ReadingStatus`):**
   - `unread` (*Chưa khám phá*)
   - `exploring` (*Đang tìm hiểu* — đã mở bài hoặc đọc < 85%)
   - `read` (*Đã đọc* — đọc ≥ 85% nội dung hoặc cuộn tới phần tài liệu tham khảo)
   - `completed` (*Đã hoàn thành* — người đọc chủ động xác nhận hoàn tất nghiên cứu)
2. **Bản đồ Khám phá Lịch sử (Historical Exploration Map):** Hiển thị theo trục 10 chương, mở rộng xuống Triều đại, Sự kiện, Nhân vật, Lĩnh vực chuyên đề và Bài viết chuyên sâu kèm trạng thái khám phá thực từ CSDL (`user_reading_progress` + `user_discovered_entities`).
3. **Thống kê Tri thức (`GET /api/knowledge/statistics`):** Tổng hợp số bài đang tìm hiểu / đã đọc / hoàn thành, số nhân vật và sự kiện đã khám phá, số giai đoạn đã tiếp cận và thanh tiến độ chi tiết cho từng chương `ch-01`..`ch-10`.
4. **Dòng thời gian Tri thức cá nhân (`GET /api/knowledge/timeline`):** Nhật ký theo trình tự thời gian mọi mốc nghiên cứu (mở bài, hoàn tất bài, khám phá nhân vật/sự kiện, đánh dấu, tạo ghi chú) truy xuất từ `user_activity_logs`.
5. **Quản lý Nguồn Sử liệu (`/nguon-tai-lieu`):** Trang thư mục riêng cho phép lọc theo 6 loại nguồn (`SourceCategory`), giai đoạn lịch sử và trạng thái kiểm chứng; hiển thị đầy đủ siêu dữ liệu bản quyền – điều khoản sử dụng và chuỗi liên kết `Nguồn tài liệu → Bài viết → Sự kiện → Nhân vật → Giai đoạn`.

---

## 6. Lộ trình Triển khai 5 Giai đoạn (5-Phase Rollout Plan)

- **Giai đoạn 1 — Kiến trúc, Lược đồ & Hạ tầng (`@architect`):**
  Hoàn tất kiểm toán & `docs/UPGRADE_PLAN.md`, nâng cấp `src/types/library.ts` và `src/data/sources.ts` với siêu dữ liệu bản quyền/danh mục nguồn, cấu hình proxy Vite (`/api`, `/uploads`), `.env.example`, `docker-compose.yml` và `README.md`.
- **Giai đoạn 2 — Backend, CSDL & An ninh (`@backend-dev`):**
  Xây dựng máy chủ TypeScript/Express tại `server/`, migration SQL 15 bảng hỗ trợ cả PostgreSQL và SQLite cục bộ, toàn bộ luồng xác thực cookie HttpOnly + CSRF + xác thực email + đặt lại mật khẩu + giới hạn tần suất + tải lên avatar kiểm tra magic bytes và API đầy đủ cho Hồ sơ, Tri thức, Đọc bài, Ghi chú và Nguồn sử liệu.
- **Giai đoạn 3 — Kiểm thử Bảo mật & Tích hợp Tự động (`@sec-tester`):**
  Xây dựng bộ kiểm thử tự động trong `server/tests/` xác minh 9 nhóm kịch bản an ninh (chính sách mật khẩu, tái sử dụng/hết hạn token, khóa brute-force, chống IDOR liên tài khoản, 401 khi chưa đăng nhập, CSRF 403, SQLi/XSS, kiểm định magic bytes tải ảnh và đồng bộ bền vững sau đăng nhập lại) cùng báo cáo `docs/SECURITY_CHECKLIST.md`.
- **Giai đoạn 4 — Giao diện 6 Chủ đề, Xác thực, Hồ sơ, Tri thức & Nguồn sử liệu (`@ui-builder`):**
  Triển khai hệ thống 6 chủ đề, tầng `api.ts` + `AuthContext` + `LibraryContext` đồng bộ backend, các trang xác thực (`/dang-nhap`, `/dang-ky`, `/xac-thuc-email`, `/quen-mat-khau`, `/dat-lai-mat-khau`), Hồ sơ (`/ho-so`), Cài đặt (`/cai-dat`), Hệ thống Tri thức (`/tri-thuc`) và Danh mục Nguồn (`/nguon-tai-lieu`).
- **Giai đoạn 5 — Kiểm định Toàn diện E2E & Nghiệm thu (`@verifier`):**
  Chạy kiểm thử tự động 100% pass, xác minh `npm run build` & `npm run lint` sạch lỗi, kiểm thử trình duyệt full-stack giữa `:5185` và `:4000` (đăng ký → xác thực email từ outbox dev → đăng nhập → đổi avatar/nền/6 chủ đề → đọc bài/ghi chú/khám phá → đăng xuất & đăng nhập lại chứng minh dữ liệu lưu bền vững trong CSDL).

---

## 7. Trạng thái Nghiệm thu & Hướng dẫn Triển khai Production

### 7.1. Bảng đối chiếu hoàn thành 5 giai đoạn
| Giai đoạn | Hạng mục | Trạng thái | Bằng chứng nghiệm thu |
| :--- | :--- | :--- | :--- |
| **1 — Kiến trúc & Hạ tầng** | `types/library.ts`, `sources.ts`, proxy Vite, `.env.example`, `docker-compose.yml`, `README.md` | ✅ Hoàn tất | `vite.config.ts` chuyển tiếp `/api` & `/uploads` → `:4000`; compose config hợp lệ. |
| **2 — Backend, CSDL & An ninh** | Máy chủ Express/TS, migration 15 bảng (PostgreSQL + SQLite), auth cookie + CSRF + email + rate-limit + avatar magic bytes, API đầy đủ | ✅ Hoàn tất | `server/src/` + `server/migrations/001_init.sql`; `npm run build:server` sạch lỗi (`tsc`). |
| **3 — Kiểm thử Bảo mật & Tích hợp** | Bộ test `server/tests/` (9 nhóm kịch bản), báo cáo `SECURITY_CHECKLIST.md` | ✅ Hoàn tất | **20/20 test pass** (`vitest run`, 5 tệp kiểm thử). |
| **4 — Giao diện 6 Chủ đề & Trang** | Hệ thống 6 chủ đề, `api.ts` + `AuthContext` + `LibraryContext`, trang auth/hồ sơ/cài đặt/tri thức/nguồn | ✅ Hoàn tất | `npm run build` (1669 module) & `npm run lint` sạch lỗi. |
| **5 — Kiểm định E2E & Nghiệm thu** | Luồng full-stack thật qua trình duyệt/API | ✅ Hoàn tất | Smoke test: health → đăng ký (201) → dev outbox → verify-email (200) → login (HttpOnly cookie + csrfToken) → `/users/me` → `statistics`/`timeline`/`sources` → CSRF 403 (thiếu token) / 200 (đúng token) → PATCH preferences bền vững. |

### 7.2. Cài đặt môi trường & biến môi trường
1. **Cài đặt phụ thuộc:** `npm install` (gốc) và `npm --prefix server install` (backend). Backend cần Node.js `>= 22` vì dùng mô-đun `node:sqlite` cho chế độ cục bộ.
2. **Tạo biến môi trường:** `cp .env.example .env` tại thư mục gốc — `server/src/config.ts` nạp `.env` gốc trước rồi `server/.env` (ghi đè cục bộ nếu cần).
3. **Hai chế độ CSDL** (đã kiểm chứng trong `server/src/db/client.ts` — 100% parameterized query, chuyển `$n` → `?` tự động cho SQLite):
   - *Phát triển:* `DATABASE_URL=` rỗng → SQLite tại `server/data/library.db`, cộng dev outbox `GET /api/dev/outbox` (chỉ khi `NODE_ENV !== 'production'`).
   - *Production:* `DATABASE_URL=postgresql://...` → PostgreSQL 16 qua `pg.Pool`.
4. **Kiểm tra tính sẵn sàng:** `npm run build:server && npm run build && npm run test:security` phải sạch lỗi và 20/20 pass trước khi phát hành.

### 7.3. Triển khai Production (checklist bắt buộc)
> **Lưu ý:** Chế độ PostgreSQL yêu cầu Docker daemon đang chạy để khởi động `docker compose up -d postgres`. Nếu Docker chưa bật, hãy dùng dịch vụ PostgreSQL quản lý và đặt `DATABASE_URL` trực tiếp.

- [ ] `NODE_ENV=production` (bật cờ `Secure` trên cookie phiên và **tắt cứng** cổng `/api/dev/outbox`).
- [ ] `APP_BASE_URL` và `CORS_ORIGIN` trỏ đúng tên miền HTTPS thật (không dùng `localhost`).
- [ ] `DATABASE_URL=postgresql://<user>:<strong-secret>@<host>:5432/vietnam_history_library` + sao lưu định kỳ (không dùng SQLite tệp cho production).
- [ ] SMTP thực (`SMTP_HOST/PORT/SECURE/USER/PASS/FROM`) kèm SPF/DKIM/DMARC cho miền gửi thư.
- [ ] Đặt sau reverse proxy TLS (Nginx/Caddy/Cloudflare) với `trust proxy` và giới hạn thân request `100kb`.
- [ ] `UPLOADS_DIR` là volume bền vững (không nằm trong thư mục build ephemeral) và phục vụ kèm `nosniff` + `CSP: default-src 'none'`.
- [ ] Build & chạy: `npm run build && npm run build:server && npm --prefix server run start:prod`.
- [ ] Xác minh sau phát hành: `curl https://<domain>/api/health` trả `database: postgres`, `environment: production`; `/api/dev/outbox` phải trả **404**.

### 7.4. Kết luận
Toàn bộ 5 giai đoạn của kế hoạch V2.0 đã được triển khai và nghiệm thu: mã nguồn build sạch, lint sạch, **20/20 kiểm thử bảo mật pass**, và luồng full-stack qua API hoạt động đúng trên cả hai nhánh PostgreSQL/SQLite. Hạ tầng `.env`, `docker-compose.yml`, proxy Vite và hướng dẫn production đã hoàn thiện. Dự án **sẵn sàng phát hành production** sau khi hoàn tất checklist mục 7.3 (các giá trị bí mật thật do vận hành viên cung cấp, không commit lên VCS).

---

## 8. Bổ sung Tư liệu Hình ảnh & Video lịch sử (Nâng cấp V2.1)

Mở rộng hệ thống tri thức trực quan cho các nhân vật, sự kiện và giai đoạn, ưu tiên **nguồn chính thống, hợp pháp và tôn trọng bản quyền theo Pháp luật Việt Nam**.

### 8.1. Nguyên tắc pháp lý & học thuật
- **Chỉ dùng tư liệu có giấy phép mở:** toàn bộ hình ảnh/video lấy từ **Wikimedia Commons** thuộc phạm vi công cộng (Public Domain, PD-Vietnam, PD-1996) hoặc giấy phép **Creative Commons** (CC BY / CC BY-SA / CC0). Không sao chép trái phép tài liệu còn bản quyền; không dùng ảnh tư nhân không rõ nguồn.
- **Không bịa URL:** mọi liên kết, giấy phép, tác giả và năm đều do script truy vấn **API Wikimedia Commons thật** sinh ra, giữ đúng tính nghiêm cẩn "không URL giả mạo" của dự án.
- **Ghi công minh bạch:** mỗi tư liệu hiển thị badge giấy phép, tên tác giả, năm và liên kết tới trang nguồn (double-click mở ảnh độ phân giải gốc), đáp ứng điều khoản attribution của CC.

### 8.2. Kiến trúc triển khai
- **Kiểu dữ liệu:** `MediaAsset` (`kind: 'image' | 'video'`, `src`, `srcFull`, `thumb`, `page`, `sourceName`, `license`, `author`, `caption`, `date`) trong `src/types/library.ts`; trường `media?` gắn vào `FigureRecord`, `EventRecord`, `PeriodRecord`.
- **Registry kiểm chứng:** `src/data/media.ts` (111 asset cho 55 thực thể) do `server/scripts/gen-commons-media.mjs` sinh; `src/data/mediaVideos.ts` (4 video) do `server/scripts/gen-commons-videos.mjs` sinh qua tra cứu `titles=`; `getMediaFor(id)` gộp cả hai.
- **Ảnh nhân vật lấy từ chân dung chính thống:** `gen-commons-media.mjs` ưu tiên **ảnh đầu bài (infobox) trên Wikipedia tiếng Việt** cho từng nhân vật (`FIGURE_WIKI`) — đây là chân dung/tượng được sử học công nhận (vd. Bác Hồ: `Ho_Chi_Minh_-_1946_Portrait.jpg`; Phan Bội Châu: `Mr._Phan_Boi_Chau.jpg`). Ảnh này được xác minh lại giấy phép qua Commons API (chỉ nhận PD/CC); chỉ khi nhân vật không có ảnh infobox hợp lệ mới fallback tìm kiếm theo tên. Cách này loại bỏ lỗi "thấy gì khớp tên cũng lấy" (đền, bìa sách, văn bản).
- **Giao diện:** `src/components/HistoricalMedia.tsx` — lưới/dải cuộn, lazy-load, lightbox có trình phát `<video>`, badge bản quyền; tích hợp vào `FiguresPage`, `TimelinePage`, `PeriodDetailPage`.
- **Tái tạo dữ liệu:** `npm run media:gen` và `npm run media:videos` (chỉ chạy khi có mạng; script tự xử lý giới hạn tần suất 429 bằng backoff).

### 8.3. Nghiệm thu
- `npm run build` (1672 module) và `npm run lint` sạch lỗi.
- Xác minh bằng trình duyệt thật: trang nhân vật render 38 thẻ ảnh Wikimedia (37/38 tải thành công, 0 lỗi); trang giai đoạn hiển thị ảnh + thẻ video có nút play, mở lightbox phát trực tiếp tệp `.webm` từ `upload.wikimedia.org`.
