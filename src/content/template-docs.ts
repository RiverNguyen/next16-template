export const STACK = [
  'Next.js 16',
  'React 19',
  'TypeScript',
  'Tailwind 4',
  'shadcn/ui',
  'nuqs',
  'Zod',
  'GSAP',
] as const

export const FOLDERS = [
  { path: 'src/app/', purpose: 'App Router — layouts, pages, error, not-found' },
  { path: 'src/components/', purpose: 'shadcn UI + providers + site sections' },
  { path: 'src/configs/', purpose: 'ENV, endpoints, routes (constants)' },
  { path: 'src/fetches/', purpose: 'HTTP helpers for CMS / Rank Math / CF7' },
  { path: 'src/services/', purpose: 'Domain API wrappers over fetches' },
  { path: 'src/hooks/', purpose: 'Shared React hooks' },
  { path: 'src/lib/', purpose: 'Small utilities (cn, …)' },
  { path: 'src/utils/', purpose: 'Helpers (scroll, metadata, Rank Math parse)' },
  { path: 'src/styles/', purpose: 'globals.css + Tailwind 4 theme tokens' },
] as const

export const FLOW_STEPS = [
  {
    file: 'src/app/layout.tsx',
    purpose: 'Fonts, globals.css, NuqsAdapter, LenisProvider.',
  },
  {
    file: 'page.tsx',
    purpose: 'Render the matching page (unknown routes → not-found).',
  },
] as const

export const DATA_FLOW = [
  { layer: 'configs/', purpose: 'ENV (DOMAIN/CMS/API), ENDPOINTS, ROUTES.' },
  {
    layer: 'fetches/',
    purpose: 'fetchData() hits ENV.CMS + ENV.API + endpoint; Rank Math / CF7 helpers are separate.',
  },
  {
    layer: 'services/',
    purpose: 'e.g. tourService wraps an endpoint and returns Zod-validated data.',
  },
  {
    layer: 'page / component',
    purpose: 'Server Components await the service; Clients can fetch in effects or server actions.',
  },
] as const

export const DOCS_OVERVIEW = {
  eyebrow: 'Template docs',
  title: 'Source code overview',
  description:
    'A quick map of this Next.js 16 template: stack, main folders, and conventions for extending it.',
  navOverview: 'Overview',
  navHow: 'How it works',
  stackTitle: 'Stack',
  foldersTitle: 'Folder structure',
  foldersIntro: 'Each folder has one clear job. Keep logic in the right layer.',
  conventionsTitle: 'Key conventions',
  conventions: [
    { label: 'Navigation:', text: 'use next/link (or next/navigation) with ROUTES constants.' },
    { label: 'Alias:', text: '@/* maps to src/*.' },
    { label: 'Package manager:', text: 'pnpm.' },
    {
      label: 'Env:',
      text: 'copy .env.example → .env.local; validated by Zod via @t3-oss/env-nextjs.',
    },
  ],
} as const

export const DOCS_HOW = {
  eyebrow: 'Template docs',
  title: 'How the source works',
  description: 'Request flow, data layer, and how to add a new page in this template.',
  navOverview: 'Overview',
  navHow: 'How it works',
  requestTitle: 'Request flow',
  requestIntro: 'Every URL passes through these layers before the page renders.',
  dataTitle: 'Data layer',
  dataIntro: 'Split config → fetch → service → UI.',
  dataExampleBefore: 'Example:',
  dataExampleAfter: '→ fetchData → WordPress REST.',
  providersTitle: 'Providers',
  providers: [
    'NuqsAdapter (root): type-safe URL search params.',
    'LenisProvider (root): smooth scrolling.',
    'Drawer/Sheet providers: controlled wrappers — mount when needed, not globally.',
  ],
  addPageTitle: 'Add a new page',
  addSteps: [
    'Create src/app/your-page/page.tsx.',
    'Add a path in src/configs/routes.ts if you need a shared constant.',
    'Link with next/link using the ROUTES key.',
    'Keep CMS calls in services → fetches, not inside the page.',
  ],
} as const
