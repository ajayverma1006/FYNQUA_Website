# Fynqua Web

Unified financial services platform web application built for everyday Indian retailers and distributors (**AEPS**, **Money Transfer**, **Mobile Recharge**, and **Bill Payments**).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** for local development and production bundling
- **Tailwind CSS v4** (`@tailwindcss/vite`) for styling and design tokens
- **React Router v7** for multi-page client-side routing
- **Lucide React** for UI icons

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Typecheck and build for production
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```text
fynqua-web/
├── docs/
│   ├── architecture.md       # Routing, layout, and adding new pages
│   ├── design-system.md      # Colors, typography, grid patterns, and UI rules
│   └── pages-roadmap.md      # Full route inventory & status of secondary pages
├── public/
│   └── images/
│       └── hero-retailer.jpg # Hero retailer photography asset
├── src/
│   ├── components/
│   │   ├── common/           # Shared primitives (FynquaLogo, SectionEyebrow, ServiceIcon, DashboardPreviewCard)
│   │   ├── layout/           # Navbar, Footer, MainLayout
│   │   └── sections/         # Modular landing page sections (Hero through CTA Banner)
│   ├── data/
│   │   └── landingData.ts    # Typed content & navigation data
│   ├── pages/
│   │   ├── HomePage.tsx      # Full landing page composition
│   │   ├── ServicesPage.tsx  # Mobile-first service page template (AEPS, Money Transfer, Mobile Recharge, Bill Payments)
│   │   └── PlaceholderPage.tsx # Branded stub for upcoming secondary routes
│   ├── App.tsx               # Route configuration
│   ├── index.css             # Tailwind v4 theme tokens & grid utilities
│   └── main.tsx              # Application entry point
├── index.html
├── package.json
└── vite.config.ts
```

## Landing Page Sections

`src/pages/HomePage.tsx` renders each section in sequence:

1. `HeroSection` — Dark navy grid hero, partner CTA, shopkeeper composite & floating dashboard card
2. `ServiceStrip` — Electric blue service strip (`AEPS`, `Money Transfer`, `Mobile Recharge`, `Bill Payments`)
3. `ServicesOfferSection` — 4-card overview (`01`–`04`) of services retailers can offer
4. `PossibilitiesSection` — 3-card Bento grid (`One Dashboard`, `Earn on Every Transaction`, `Start Light`)
5. `HowItWorksSection` — Dark navy 4-step onboarding timeline (`Register & Verify` through `Earn & Grow`)
6. `DashboardSection` — Mobile app preview inside smartphone frame with floating metric cards
7. `ClaritySection` — 3×2 hairline-bordered grid covering compliance, fees, KYC, and support
8. `CtaBannerSection` — High-contrast blue conversion banner above the 4-column footer

## Documentation

- [Architecture & Adding Pages](./docs/architecture.md)
- [Design System](./docs/design-system.md)
- [Pages Roadmap](./docs/pages-roadmap.md)
