# Mithril.js SPA Template

Template SPA (Client-Side Rendering) chuẩn production sử dụng **Mithril.js**, **TypeScript**, **Vite** và **Tailwind CSS v4**, tối ưu cho dự án solo hoặc team nhỏ (1–6 dev) theo kiến trúc **Thin Routes + Feature-Based Hybrid**.

## 1. Công nghệ & Phiên bản

| Thành phần           | Gói                                                 | Phiên bản (`package.json`)      |
| -------------------- | --------------------------------------------------- | ------------------------------- |
| UI Framework         | `mithril` / `@types/mithril`                        | `^2.3.8` / `^2.2.9`             |
| Ngôn ngữ             | `typescript`                                        | `^6.0.3`                        |
| Bundler              | `vite`                                              | `^8.4.0`                        |
| Styling              | `tailwindcss` / `@tailwindcss/vite`                 | `^4.3.5`                        |
| Icons & Class Utils  | `lucide`, `clsx`, `tailwind-merge`                  | `^1.84.0`, `^2.1.1`, `^3.7.1`   |
| Validation           | `zod`                                               | `^4.6.7`                        |
| Linting & Formatting | `eslint`, `prettier`, `prettier-plugin-tailwindcss` | `^10.16.0`, `^3.10.1`, `^0.8.1` |
| Git Hooks            | `husky`, `lint-staged`, `@commitlint/cli`           | `^9.1.7`, `^17.6.3`, `^21.3.0`  |

## 2. Cấu trúc thư mục

```text
src/
├── components/ui/       # UI primitives dùng chung (Button, Icon)
├── config/env.ts        # Xác thực biến môi trường fail-fast bằng Zod v4
├── features/example/    # Module tính năng mẫu (api, components, schemas, stores, types)
├── layouts/             # Layout khung ứng dụng (MainLayout)
├── lib/httpClient.ts    # Wrapper quanh m.request với typed HttpError
├── routes/              # Thin routes & routing table
├── styles/main.css      # Entry point Tailwind CSS v4 (@import "tailwindcss";)
├── types/api.ts         # Kiểu dữ liệu API dùng chung
├── utils/cn.ts          # Helper gộp class Tailwind (clsx + tailwind-merge)
└── main.ts              # Khởi tạo ứng dụng & mount Mithril router
```

## 3. Cài đặt & Chạy phát triển

Yêu cầu Node.js `>= 22` (xem `.nvmrc`).

```bash
cp .env.example .env
npm install
npm run dev
```

Mặc định server chạy tại `http://localhost:5000` (cấu hình qua `PORT` trong `.env`).

## 4. Biến môi trường

| Biến                | Mô tả                             | Mặc định                    |
| ------------------- | --------------------------------- | --------------------------- |
| `PORT`              | Cổng chạy Vite dev/preview server | `5000`                      |
| `VITE_APP_URL`      | URL công khai của ứng dụng SPA    | `http://localhost:5000`     |
| `VITE_API_BASE_URL` | Base URL của backend API          | `http://localhost:8000/api` |

## 5. Các lệnh kiểm tra & Build

```bash
npm run type-check   # Kiểm tra kiểu TypeScript (tsc --noEmit)
npm run lint         # Kiểm tra ESLint
npm run format:check # Kiểm tra định dạng Prettier
npm run build        # Type-check + build production với Vite
npm run preview      # Xem trước bản build production
```

## 6. Quy ước Git & Đóng góp

- Husky v9 tự động chạy `lint-staged` ở hook `pre-commit` và `commitlint` ở hook `commit-msg`.
- Sử dụng chuẩn Conventional Commits (ví dụ: `feat: add auth store`, `fix: handle 401 response`).
- Mở Pull Request theo mẫu tại `.github/pull_request_template.md`.
