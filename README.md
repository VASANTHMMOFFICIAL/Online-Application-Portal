# ApplyPortal — Online Application Portal

A modern, responsive, enterprise-grade online application portal (landing site + authenticated dashboard + multi-step application wizard), built with React, Vite and Tailwind CSS.

## Tech stack
- React 18 + Vite
- Tailwind CSS (custom design tokens: color, radius, shadows, animation)
- React Router v6 (routing)
- React Hook Form + Zod (form state & validation)
- Axios (API client with auth interceptor)
- Framer Motion (page/element animation)
- Recharts (dashboard charts)
- React Icons (iconography)
- React Hot Toast (toast notifications)

## Getting started
```bash
npm install
npm run dev      # start local dev server on http://localhost:5173
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## Folder structure
```
src/
  components/        Reusable UI: KpiCard, StatusBadge, ApplicationsTable,
                      Sidebar, AppHeader, PublicHeader, Footer, Timeline,
                      WizardSteps, DocumentUpload, EmptyState, Skeletons,
                      Breadcrumbs, AuthCard
  layouts/            PublicLayout (marketing + auth pages)
                      AppLayout (sidebar + topbar shell for the app)
  pages/              Landing, Login, Register, ForgotPassword,
                      OtpVerification, Dashboard, MyApplications,
                      ApplyWizard, Profile, Notifications, HelpCenter, NotFound
  context/            ThemeContext (dark mode), AuthContext (session)
  lib/                api.js (axios instance), mockData.js (demo data)
```

## Design tokens
| Token       | Value     |
|-------------|-----------|
| Primary     | `#2563EB` |
| Secondary   | `#1E40AF` |
| Success     | `#22C55E` |
| Warning     | `#F59E0B` |
| Danger      | `#EF4444` |
| Background  | `#F8FAFC` |
| Radius      | 12–16px (`rounded-xl2` / `rounded-xl3`) |
| Display font| Space Grotesk |
| Body font   | Inter |
| Mono font   | JetBrains Mono (IDs, data) |

## Notes
- All data in `lib/mockData.js` is placeholder — wire `lib/api.js` to your real backend endpoints (auth, applications, documents, notifications).
- Dark mode is class-based (`dark:` variants) and toggled via `ThemeContext`; toggle lives in both headers.
- Accessibility: visible focus rings, semantic landmarks, `aria-label`s on icon-only controls, `prefers-reduced-motion` respected globally in `index.css`.
- Replace the OTP/auth flow with real endpoints before production use — this scaffold simulates network calls with timeouts.
