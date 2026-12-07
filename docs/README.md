# Thư viện Lịch sử Việt Nam — Vietnam History Library

Kho lưu trữ số và không gian nghiên cứu học thuật về toàn bộ tiến trình lịch sử Việt Nam (từ Tiền sử & Sơ sử đến giai đoạn 1945–2026), xây dựng theo phong cách **Thư viện Học thuật + Lưu trữ Số** tối giản, có hệ thống xác thực tài khoản thực, đồng bộ tri thức cá nhân trên cơ sở dữ liệu quan hệ, 6 chủ đề đọc di sản và quản trị nguồn sử liệu minh bạch bản quyền.

---

## Tính năng nổi bật

- **Kho sử liệu chuẩn mực 10 Chương (`ch-01` – `ch-10`):**
  - 10 bài nghiên cứu chuyên sâu (mỗi bài đủ 12 mục chuẩn học thuật), 35 sự kiện biên niên, 26 nhân vật trọng yếu và 14 nguồn thư mục được phân loại theo 6 nhóm nguồn.
  - Phân tách rõ 4 lớp nhận thức luận: *Sử liệu kiểm chứng (`fact`)*, *Giả thuyết khảo cổ (`hypothesis`)*, *Truyền thuyết – dân gian (`legend`)* và *Tranh luận sử học (`debate`)*.
  - Tuyệt đối không bịa URL, số trang hay sao chép trái phép sách có bản quyền (`url: null` với mọi nguồn chưa đối chiếu liên kết trực tiếp).
- **Hệ thống 6 Chủ đề (3 Bảng màu Di sản × 2 Chế độ Sáng/Tối):**
  - **Classic Ivory**, **Heritage Green** và **Royal Burgundy** ở cả hai chế độ Sáng và Tối, kèm tùy chỉnh cỡ chữ (`small`/`medium`/`large`), phông chữ đọc sách (`Newsreader` / `Be Vietnam Pro`) và 7 phông nền nghệ thuật lịch sử tuyển chọn.
- **Tài khoản, Xác thực & Bảo mật Thực:**
  - Đăng ký, xác thực email (token băm SHA-256 dùng một lần), đăng nhập phiên cookie `HttpOnly` + bảo vệ `X-CSRF-Token`, quên/đặt lại mật khẩu, đổi mật khẩu, quản lý và thu hồi từng phiên thiết bị.
  - Tải lên ảnh đại diện có kiểm tra **magic bytes thực tế** (PNG/JPEG/WebP, giới hạn 2 MB, đổi tên UUID, phục vụ kèm `nosniff` và `CSP: default-src 'none'`).
- **Hệ thống Tri thức Đã Khám Phá (`/tri-thuc`):**
  - Bản đồ Khám phá Lịch sử theo 10 giai đoạn với 4 trạng thái rõ ràng (*Chưa khám phá*, *Đang tìm hiểu*, *Đã đọc*, *Đã hoàn thành*), Thống kê Tri thức theo chương, Dòng thời gian Tri thức cá nhân, Đánh dấu, Yêu thích và Ghi chú nghiên cứu đồng bộ CSDL.
- **Danh mục Nguồn Sử liệu (`/nguon-tai-lieu`):**
  - Lọc theo 6 nhóm nguồn, giai đoạn và trạng thái kiểm chứng; hiển thị rõ điều khoản bản quyền và chuỗi liên kết `Nguồn → Bài viết → Sự kiện → Nhân vật → Giai đoạn`.
- **Thư mục Tư liệu Hình ảnh & Video lịch sử:**
  - Bổ sung hơn **111 tư liệu hình ảnh** và **4 video** chính thống cho các nhân vật, sự kiện và giai đoạn, hiển thị trực tiếp trong hồ sơ nhân vật, dòng thời gian sự kiện và trang chi tiết giai đoạn (dạng lưới hoặc dải cuộn, có hộp phóng to và trình phát video).
  - **Ảnh nhân vật là chân dung chính thống:** mỗi nhân vật lấy **ảnh đại diện (infobox) từ Wikipedia tiếng Việt** — chân dung hoặc tượng được sử học công nhận (thí dụ Chủ tịch Hồ Chí Minh với bức chân dung 1946, Phan Bội Châu với ảnh chân dung kinh điển) — thay vì ảnh ngẫu nhiên khớp tên.
  - **Nguồn và tính pháp lý:** Toàn bộ tư liệu được lấy tự động từ **Wikimedia Commons** — các tệp **phạm vi công cộng (public domain)** hoặc **giấy phép mở Creative Commons (CC BY / CC BY-SA / CC0)**. Mỗi tư liệu đều kèm **giấy phép, tên tác giả, năm và liên kết tới trang nguồn** để ghi công đúng quy định. **Không có URL nào được tự sáng tác** — mọi liên kết đều do script truy vấn API Commons thật sinh ra (`npm run media:gen`, `npm run media:videos`).

---

## Kiến trúc thư mục

```text
vietnam-history-library/
├── docs/
│   ├── ARCHITECTURE.md         # Đặc tả kiến trúc v1.0 (6 phần tiền lập trình)
│   ├── UPGRADE_PLAN.md         # Kế hoạch nâng cấp Full-Stack v2.0 (5 giai đoạn)
│   └── SECURITY_CHECKLIST.md   # Báo cáo kiểm thử & danh mục rà soát bảo mật
├── public/
│   ├── manifest.json           # Web App Manifest
│   └── sw.js                   # Service Worker (network-first + cache fallback)
├── server/                     # Backend Node.js + Express + TypeScript
│   ├── migrations/             # SQL migrations có kiểm soát phiên bản
│   ├── src/                    # API, Auth, DB adapter (PostgreSQL & SQLite), Upload
│   └── tests/                  # Bộ kiểm thử bảo mật & tích hợp tự động
├── src/                        # Frontend React 19 + TypeScript + Tailwind v4
│   ├── components/             # Layout, EpistemicBadge, SourceList, Artwork...
│   ├── context/                # AuthContext & LibraryContext
│   ├── data/                   # periods.ts, sources.ts, ancientData.ts, modernData.ts
│   ├── pages/                  # Trang chủ, Giai đoạn, Trình đọc, Auth, Hồ sơ, Cài đặt, Tri thức, Nguồn
│   ├── services/               # Tầng giao tiếp REST API + CSRF
│   └── types/                  # Lược đồ TypeScript dùng chung (library.ts)
├── .env.example                # Mẫu cấu hình biến môi trường
├── docker-compose.yml          # PostgreSQL 16 + Mailpit (tùy chọn)
└── vite.config.ts              # Cấu hình Vite + proxy /api & /uploads -> :4000
```

---

## Hướng dẫn cài đặt & Chạy cục bộ

### Yêu cầu hệ thống
- **Node.js** `>= 20` (khuyến nghị Node 22/24) và **npm** `>= 10`.
- **Docker** *(tùy chọn)* nếu muốn chạy PostgreSQL 16 và Mailpit cục bộ; nếu không có PostgreSQL, backend tự động sử dụng cơ sở dữ liệu SQLite cục bộ tại `server/data/library.db`.

### 1. Cài đặt gói phụ thuộc
```bash
# Tại thư mục gốc dự án (Frontend)
npm install

# Cài đặt cho Backend
cd server && npm install && cd ..
```

### 2. Cấu hình biến môi trường
```bash
cp .env.example .env
```
- **Chế độ nhanh cục bộ (SQLite + Dev Outbox):** Giữ nguyên `DATABASE_URL=` và `SMTP_HOST=` rỗng. Khi đăng ký tài khoản hoặc yêu cầu đặt lại mật khẩu, email thực được lưu vào bảng `email_outbox_logs` và có thể xem tại `GET http://localhost:4000/api/dev/outbox` *(chỉ hoạt động khi `NODE_ENV !== 'production'`)*.
- **Chế độ PostgreSQL (+ tùy chọn Mailpit):**
  ```bash
  # Chỉ chạy PostgreSQL 16
  docker compose up -d postgres

  # Hoặc chạy cả PostgreSQL 16 + Mailpit (Web UI tại http://localhost:8025)
  docker compose --profile mail up -d
  ```
  Sau đó bỏ chú thích `DATABASE_URL=postgresql://vhl_user:vhl_dev_password_change_me@localhost:5432/vietnam_history_library` trong `.env`.

### 3. Chạy ứng dụng phát triển
Mở hai cửa sổ terminal:
```bash
# Terminal 1 — Backend API (http://localhost:4000)
npm run dev:server

# Terminal 2 — Frontend Vite (http://localhost:5185, tự động proxy /api & /uploads)
npx vite --port 5185
```

### 4. Kiểm thử, Build & Lint
```bash
# Kiểm thử bảo mật & tích hợp backend
npm run test:security

# Build & Lint Frontend
npm run build
npm run lint

# Build kiểm tra kiểu Backend
npm run build:server
```

---

## Lưu ý Bảo mật & Triển khai Production

1. **Bắt buộc cấu hình môi trường Production:** Đặt `NODE_ENV=production` (tự động bật cờ `Secure` trên session cookie và tắt hoàn toàn cổng `/api/dev/outbox`), cấu hình `APP_BASE_URL` và `CORS_ORIGIN` đúng tên miền HTTPS thực.
2. **Đặt sau Reverse Proxy HTTPS:** Triển khai sau Nginx / Caddy / Cloudflare với TLS 1.2+, cấu hình `trust proxy` phù hợp để rate-limit và IP phiên hoạt động chính xác.
3. **Cơ sở dữ liệu & Sao lưu:** Sử dụng PostgreSQL (`DATABASE_URL=postgresql://...`) có sao lưu định kỳ thay vì tệp SQLite cục bộ khi vận hành chính thức; không bao giờ bật cổng dev `/api/dev/outbox` trên môi trường production (đã khóa cứng theo `NODE_ENV`).
4. **SMTP thực tế:** Cấu hình `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` cùng SPF/DKIM/DMARC cho tên miền gửi thư xác thực.
5. **Tham khảo thêm:** Xem chi tiết kiểm toán an ninh và danh mục rà soát trước khi phát hành tại [docs/SECURITY_CHECKLIST.md](./docs/SECURITY_CHECKLIST.md) và [docs/UPGRADE_PLAN.md](./docs/UPGRADE_PLAN.md).
