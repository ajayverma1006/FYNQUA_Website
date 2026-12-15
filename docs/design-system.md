# Fynqua Design System

## Color Tokens

Defined in `src/index.css` via Tailwind v4 `@theme`:

| Token / Usage | Hex | Role |
| --- | --- | --- |
| Deep Navy (`--color-navy-950` / `#001F6B` / `#00206D`) | `#00206D` | Primary headings, dark section backgrounds, footer, primary dark buttons |
| Electric Blue (`--color-electric-500`) | `#116BF2` | Service strip, icon tiles, active step badges, CTA banner |
| Cool Surface (`--color-surface-50`) | `#F4F7FA` | Light section backgrounds, service cards, Bento background |
| Pure White | `#FFFFFF` | Navbar, alternating sections, primary light cards |
| Body Slate | `#64748B` | Secondary copy and muted labels |

## Typography

- **Display / Headings**: `Plus Jakarta Sans` (`font-display`), weights `700`–`800`, tight letter spacing (`-0.02em` to `-0.025em`).
- **Body / UI**: `Inter` (`font-sans`), weights `400`–`600`.
- **Eyebrows**: `11px` uppercase, `0.18em` tracking, preceded by a `20px × 1.5px` horizontal rule (`SectionEyebrow`).

## Background Utilities

- `.bg-navy-grid` — Deep navy (`#001E68`) with `56px` subtle white grid lines (`HeroSection`).
- `.bg-navy-grid-dense` — Deep navy (`#001C62`) with `64px` subtle grid lines (`HowItWorksSection`).

## Layout Rhythm

- Container max width: `max-w-[1200px]` with `px-5 sm:px-8` horizontal padding.
- Section vertical padding: `py-20 sm:py-24 lg:py-28`.
- Alternating surface cadence across the landing page:
  1. Navy Grid (`HeroSection`)
  2. Electric Blue (`ServiceStrip`)
  3. White (`ServicesOfferSection`)
  4. Cool Surface `#F4F7FA` (`PossibilitiesSection`)
  5. Navy Grid (`HowItWorksSection`)
  6. Cool Surface `#F4F7FA` (`DashboardSection`)
  7. White (`ClaritySection`)
  8. Electric Blue (`CtaBannerSection`)
  9. Deep Navy (`Footer`)
