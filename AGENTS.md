# AGENTS.md

Hướng dẫn dành cho AI coding agents khi làm việc trong repository **Mithril SPA Template**.

## Ngăn xếp công nghệ

- **Framework**: Mithril.js `^2.3.8` (SPA / Client-Side Rendering)
- **Ngôn ngữ**: TypeScript `^6.0.3` (`strict: true`, path alias `@/*` -> `./src/*`)
- **Build & Styling**: Vite `^8.4.0`, Tailwind CSS `^4.3.5` (`@tailwindcss/vite`), `lucide`, `clsx`, `tailwind-merge`
- **Validation & HTTP**: Zod `^4.6.7`, `httpClient` (`src/lib/httpClient.ts`) bọc `m.request`

## Kiến trúc thư mục (Thin Routes + Feature-Based Hybrid)

- `src/routes/`: Chỉ khai báo route mapping và kết nối layout/feature, không chứa business logic.
- `src/features/<feature>/`: Đóng gói theo tính năng (`api/`, `components/`, `schemas/`, `stores/`, `types/`, `index.ts`).
- `src/components/ui/`: Component UI dùng chung, không phụ thuộc domain.
- `src/layouts/`: Layout khung trang (`MainLayout.ts`).
- `src/config/env.ts`: Xác thực `import.meta.env` fail-fast bằng Zod v4.

## Quy ước code & Chất lượng

- Sử dụng `ClosureComponent` và `m(...)` hyperscript (hoặc JSX với `jsxFactory: "m"`) nhất quán theo kiểu type-safe.
- Không dùng `any`, không bỏ qua lỗi TypeScript; luôn kiểm tra dữ liệu API/form bằng Zod schema.
- Sử dụng `cn()` (`src/utils/cn.ts`) khi gộp class Tailwind động.
- Commit tuân thủ Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).

## Lệnh kiểm tra bắt buộc

Trước khi hoàn tất thay đổi, luôn chạy và đảm bảo pass 100%:

```bash
npm run type-check
npm run lint
npm run build
```
