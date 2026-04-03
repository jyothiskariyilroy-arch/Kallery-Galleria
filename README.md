# Kallery Galleria — Premium Commercial Asset Brochure

A cinematic digital brochure for Kallery Galleria, a 12,000 sq ft institutional-grade commercial building at Puthenthodu, Karuvannur, Thrissur, Kerala.

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** — custom design tokens
- **Framer Motion** — scroll-based animations, parallax, reveals
- **Lenis** — ultra-smooth scroll
- **TypeScript**

## Design System

| Token | Value |
|---|---|
| Primary | `#C9A84C` (Gold) |
| Background | `#0A0A0A` (Obsidian) |
| Surface | `#141414` (Charcoal) |
| Text | `#F5F0E8` (Ivory) |
| Display Font | Cormorant Garamond |
| Body Font | DM Sans |
| Mono Font | DM Mono |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Install

```bash
git clone https://github.com/YOUR_USERNAME/kallery-galleria.git
cd kallery-galleria
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm start
```

## Deploy to Vercel

### Option 1: CLI

```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Import

1. Push to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import repository
4. Click **Deploy** — zero configuration needed

Vercel auto-detects Next.js. No environment variables required.

## Project Structure

```
kallery-galleria/
├── src/
│   ├── app/
│   │   ├── globals.css        # Design tokens, animations, utilities
│   │   ├── layout.tsx         # Root layout + metadata
│   │   └── page.tsx           # Main page assembly
│   ├── components/
│   │   ├── sections/          # Full-page section components
│   │   │   ├── Hero.tsx
│   │   │   ├── Overview.tsx
│   │   │   ├── MarketInsights.tsx
│   │   │   ├── WhyThis.tsx
│   │   │   ├── UseCases.tsx
│   │   │   ├── FloorBreakdown.tsx
│   │   │   ├── Valuation.tsx
│   │   │   ├── SWOT.tsx
│   │   │   ├── FutureGrowth.tsx
│   │   │   ├── Gallery.tsx
│   │   │   └── FinalCTA.tsx
│   │   └── ui/                # Reusable UI primitives
│   │       ├── Navbar.tsx
│   │       ├── AnimatedSection.tsx
│   │       ├── StatCounter.tsx
│   │       ├── SectionLabel.tsx
│   │       └── GoldDivider.tsx
│   ├── hooks/
│   │   ├── useLenis.ts        # Smooth scroll initialiser
│   │   └── useCounter.ts      # Animated number counter
│   └── lib/
│       └── utils.ts           # cn(), formatIndianCurrency()
├── public/
│   └── images/                # Place property photos here
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Adding Real Photos

Replace gallery placeholders:

1. Add images to `public/images/`
2. In `Gallery.tsx`, replace `GalleryPlaceholder` with:

```tsx
import Image from "next/image";

<Image
  src="/images/your-photo.jpg"
  alt="Kallery Galleria — ground floor"
  fill
  className="object-cover"
/>
```

## Contact

**Property:** Kallery Galleria, Puthenthodu, Karuvannur, Thrissur, Kerala  
**Phone:** +91 9495040824
