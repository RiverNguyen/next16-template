# Source Code Guide

Tài liệu cấu trúc và cách dùng **Next.js 16 Template**.

Docs UI trong app: `/` (overview) · `/about` (how it works).

---

## 1. Stack

| Nhóm    | Công nghệ                                       |
| ------- | ----------------------------------------------- |
| Core    | Next.js 16 (App Router), React 19, TypeScript   |
| Style   | Tailwind CSS 4, shadcn/ui, IBM Plex Sans / Mono |
| Data    | nuqs, Zod (+ `@t3-oss/env-nextjs`)              |
| Scroll  | Lenis, GSAP                                     |
| Forms   | react-hook-form + zod                           |
| Quality | Vitest, Playwright, GitHub Actions              |
| Deploy  | `output: 'standalone'`                          |

Package manager: **pnpm**. Alias: `@/*` → `src/*`.

---

## 2. Cấu trúc thư mục

```text
src/
  app/                      # App Router
    layout.tsx              # Root: fonts, nuqs, Lenis
    page.tsx                # Home (docs overview)
    about/page.tsx          # How it works
    loading.tsx             # Route loading UI
    error.tsx               # Error boundary
    not-found.tsx           # 404
    global-error.tsx        # Crash boundary (có html/body riêng)
    opengraph-image.tsx     # OG image
    robots.ts / sitemap.ts
  components/
    ui/                     # shadcn primitives
    providers/              # Lenis, Drawer, Sheet
    site/                   # Section theo project (docs, …)
  configs/                  # env, endpoints, routes
  fetches/                  # HTTP CMS / Rank Math / CF7
  services/                 # Domain wrappers (vd. tour)
  hooks/                    # Shared hooks
  lib/                      # cn, …
  utils/                    # scroll, metadata, parse Rank Math
  styles/globals.css        # Theme tokens
  content/                  # Data tĩnh cho docs
```

---

## 3. Luồng request

```text
Request
  → src/app/layout.tsx           # NuqsAdapter → LenisProvider
  → page.tsx
```

---

## 4. Routing

```tsx
import Link from 'next/link'
import ROUTES from '@/configs/routes'

<Link href={ROUTES.home}>Home</Link>
<Link href={ROUTES.about}>About</Link>
```

| Path     | Page         |
| -------- | ------------ |
| `/`      | Overview     |
| `/about` | How it works |

---

## 5. Thêm page mới

1. Tạo `src/app/ten-trang/page.tsx`
2. Thêm key vào `src/configs/routes.ts` nếu cần
3. Link bằng `next/link` + `ROUTES`

---

## 6. Data layer (CMS)

```text
configs/env.ts → configs/endpoints.ts → fetches/fetchData.ts → services/*
```

Env: copy `.env.example` → `.env.local`. Typed bằng `@t3-oss/env-nextjs` + Zod trong `src/configs/env.ts`.

```tsx
import tourService from '@/services/tour'

const tours = await tourService.getTours()
```

---

## 7. Providers

| Provider       | File                                        | Gắn ở         |
| -------------- | ------------------------------------------- | ------------- |
| nuqs           | `nuqs/adapters/next/app`                    | root layout   |
| Lenis          | `components/providers/lenis-provider.tsx`   | root layout   |
| Drawer / Sheet | `drawer-provider.tsx`, `sheet-provider.tsx` | mount khi cần |

---

## 8. Scripts

| Script                        | Việc                                                 |
| ----------------------------- | ---------------------------------------------------- |
| `pnpm dev`                    | Dev server                                           |
| `pnpm build`                  | lint:fix → format → typecheck → test → analyze build |
| `pnpm analyze`                | Bundle analyzer only                                 |
| `pnpm test` / `pnpm test:e2e` | Vitest / Playwright                                  |
| `pnpm ci`                     | Check-only + build + e2e                             |

---

## 9. Convention nhanh

1. Page mới nằm trong `app/…`
2. Navigate bằng `next/link` + `ROUTES`
3. Fetch CMS qua `services` → `fetches`, không hardcode URL trong page
4. Client-only (Lenis, nuqs) → `'use client'`
