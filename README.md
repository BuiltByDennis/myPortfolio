# Dennis Nyaaba | Portfolio

A modern developer portfolio built with Next.js, TypeScript, and Tailwind CSS. It showcases my work as an AI engineer and full-stack developer in Ghana — live products, not demos — with an emphasis on fintech, student platforms, offline-first mobile, accessible speech, and AI safety.

Live site: https://www.dennisme.xyz

## Featured projects

| Project | What it is | Stack |
| --- | --- | --- |
| [CampusStay](https://github.com/BuiltByDennis/CampusStay) | Live student platform for Ghana campuses — deals, clubs, daily Campus Brief, feed (private repo, showcased as a case study) | TypeScript, Next.js, Supabase |
| [Amount](https://github.com/BuiltByDennis/Amount) | Money-transfer app for Ghana with its own double-entry ledger; sandbox rails only, partner-gated for real money (private repo, case study) | Flutter, NestJS, PostgreSQL |
| [CA](https://github.com/BuiltByDennis/CA) | Offline e-receipt app — Ed25519-signed receipts verified entirely offline | Flutter, Dart, Ed25519 |
| [VocalBridge / Kasa Me](https://github.com/BuiltByDennis/VocalBridge) | On-device personalised speech recognition for people with atypical speech; Twi and Ewe | Flutter, Dart, Lab API / Khaya AI |
| [Kea Parrot](https://github.com/BuiltByDennis/kea-parrots) | Web-first social discovery PWA (newest project, Nov 2026) | TypeScript, PWA, Supabase |
| [Agent-guard](https://github.com/BuiltByDennis/Agent-guard) | AI-agent guardrail proxy — deterministic boundaries, PII firewall, cost kill-switch | Python, FastAPI, PostgreSQL, Redis |

Each project has a case-study page at `/projects/<id>` (for example `/projects/amount`). CampusStay and Amount are private repositories, so their pages showcase outcomes and architecture rather than code. No user counts, revenue, or traction figures are claimed anywhere on this site — only what has actually shipped.

## Features

- Responsive, immersive landing page with a video hero
- Project showcase with category filters and per-project case-study pages
- Clean, modern UI with glassmorphism-inspired styling
- Open Graph + Twitter card metadata for sharing
- Component-driven architecture for maintainability

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide Icons
- React Icons
- ESLint

## Project Structure

```bash
app/                # App router pages and layout
app/projects/[id]/  # Per-project case-study pages
components/         # Reusable UI and layout components
data/               # Project content (data/projects.ts)
design-system/      # Design system documentation and assets
public/             # Static assets
```

Project content lives in one place: `data/projects.ts`. To add or update a project, edit that file — the home grid, the category filters, and the case-study pages all read from it.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 to view the site locally.

## Available Scripts

```bash
npm run dev      # Start the local development server
npm run build    # Create a production build
npm run start    # Start the production server
npm run lint     # Run ESLint checks
```

## Deployment

Deployed on Vercel at https://www.dennisme.xyz. Any platform that supports Next.js applications works — the standard `npm run build` + `npm run start` flow is all it needs.

## Connect

- GitHub: https://github.com/BuiltByDennis
- Instagram: https://www.instagram.com/dennistjay/
- X: https://x.com/_Dennyspark
- Email: dennyaaba@gmail.com
- WhatsApp: https://wa.me/+233594948955
