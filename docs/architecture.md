# Architecture & Adding New Pages

## Layout & Routing

All pages are wrapped by `MainLayout` (`src/components/layout/MainLayout.tsx`), which renders:

- `Navbar` (sticky header with desktop navigation, mobile drawer, and `Login` / `Sign Up` actions)
- `<main>` (active route content)
- `Footer` (brand summary + `PLATFORM`, `COMPANY`, and `LEGAL` columns)
- Automatic scroll-to-top (or smooth hash scrolling) on route navigation

Routes are registered in `src/App.tsx` using `react-router-dom`.

## How to Add a Full Page

Every navigation and footer link is already wired in `src/App.tsx` to `PlaceholderPage`. When implementing a new page (for example, `ServicesPage`):

1. Create `src/pages/ServicesPage.tsx` (and any page-specific section components under `src/components/sections/services/`).
2. Reuse shared primitives from `src/components/common/` (`SectionEyebrow`, `FynquaLogo`, `ServiceIcon`, `DashboardPreviewCard`) to keep visual consistency.
3. Update the route in `src/App.tsx`:

```tsx
import { ServicesPage } from "./pages/ServicesPage";

// Replace the PlaceholderPage element:
<Route path="/services" element={<ServicesPage />} />
```

4. Update `docs/pages-roadmap.md` to mark the page as implemented.

## Data Separation

Static navigation links, service items, onboarding steps, and clarity items live in `src/data/landingData.ts` so copy updates do not require editing layout JSX.
