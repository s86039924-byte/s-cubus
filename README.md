# S-CUBUS Website (Frontend-Only)

Modern React + TypeScript landing experience for **S-CUBUS Coaching Institute**. This repo now hosts the client-side interface, hero messaging, navigation, course highlights, and contact journeys without a dedicated backend, making it easy to deploy as a static site or connect to your preferred API later.

## Key Features

- **Purpose-built layout** with sections for hero quote, philosophy, course highlight cards, stats, and calls-to-action.
- **Logo-aware navigation** with theme switching, mobile-friendly menu, and active link tracking.
- **Contact page & form** that currently simulate submissions on the client side (no outbound POST requests).
- **Accessible styling** (responsive grids, focus styles, high contrast) powered by CSS custom properties and utility classes.
- **Modern build pipeline** using Webpack 5 so you can ship optimized JS/CSS bundles.

## Tech Stack

- **React 19 & React Router 7** for component-driven pages and client-side navigation.
- **TypeScript** for type safety across components, hooks, and utilities.
- **Webpack 5** with loaders/plugins for CSS, assets, and production optimizations.
- **Jest + Testing Library** (with `fast-check` support) for unit/property testing.
- **ESLint + TypeScript ESLint** for maintainable code quality.

## Project Structure

```
s-cubus-website/
├── public/                  # Static assets served directly by Webpack dev server
├── src/
│   ├── assets/              # Images, icons, fonts, etc.
│   ├── components/           # Reusable UI pieces (Navigation, Hero, CourseCard…)
│   ├── contexts/             # Theme context/provider
│   ├── pages/                # Route-specific screens
│   ├── styles/              # Global/reset/theme utilities
│   ├── utils/               # Shared helpers
│   ├── App.tsx               # Router + layout root
│   └── main.tsx              # React entry point
├── dist/                    # Webpack output (generated)
├── package.json
├── tsconfig.json
└── webpack.config.js
```

## Getting Started

### Prerequisites

- Node.js >= 16
- npm >= 8

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

- Starts the webpack dev server on http://localhost:3003 with hot reloading.
- Static assets under `public/` are served alongside the compiled bundle.

### Production

```bash
npm run build
npm start
```

- `npm run build` generates optimized code in `dist/`.
- `npm start` runs `npx serve dist`, so you can preview the production bundle locally.

## Testing & Quality

- `npm test` — run the Jest suite (currently focused on utility helpers/units).
- `npm run lint` — lint source files (`.ts`, `.tsx`).
- `npm run type-check` — run `tsc --noEmit`.

## Contact Form Behavior

The site no longer ships a backend, so the contact form and inquiry CTA simulate a submission in the browser (no POST request). Replace this stub with your email service, webhook, or form processor when integrating with production services.

## Notes

- You can still wire a backend or serverless functions by sending requests from the form to the desired endpoint.
- Webpack already copies `public/` assets so you can drop logos, PDF downloads, or manifest files there and reference them via `/assets/...`.
