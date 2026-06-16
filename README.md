# BrightForge Arcade V11 Deploy Exit Clean MVP

BrightForge Arcade is a student/player-first browser arcade MVP built with Next.js App Router, React, TypeScript, Tailwind, and localStorage-only progress.

V11 fixes the final deployment blocker from V10: production build now fully completes and exits with code 0.

## Status

```txt
npm install --no-audit --no-fund --ignore-scripts: passed
npm run typecheck: passed
npm run lint: passed
npm run build: passed, fully completed, exited with code 0
Static pages generated: 10/10
```

## Run locally

```bash
npm install --no-audit --no-fund --ignore-scripts
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Production build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Routes

```txt
/
/games
/games/[slug]
/play/[slug]
/favorites
/recent
/achievements
/challenges
/settings
```

## Playable games

```txt
Spark Grid
Type Trail
Memory Meteors
Comet Dash
Prism Pop
Bounce Drop Lab
Neon Lane Racer
Snack Stack Sprint
Style Mix Studio
Goal Burst Arena
Word Bloom
Cloud Jump Circuit
```

## Catalog

The registry includes 53 original game entries. Twelve are playable and the rest are coming-soon catalog cards.

## Local data stored

BrightForge stores only device-local arcade progress:

```txt
guest profile
XP and level
favorites
recently played
achievements
per-game stats
daily challenge
settings
XP ledger
```

V11 uses `brightforge.v11` and migrates legacy local data from earlier BrightForge keys.

## Safety/product boundaries

The MVP has:

```txt
no chat
no public comments
no ads
no backend
no login wall
no external images
no copied IP
```

Safety copy stays quiet in settings/docs/footer. The product itself remains player-first and arcade-like.

## Deployment

Deploy to Vercel as a standard Next.js app:

```txt
Framework Preset: Next.js
Install Command: npm install --no-audit --no-fund --ignore-scripts
Build Command: npm run build
Output Directory: .next
Environment Variables: none required
```

Optional stricter CI:

```bash
npm run typecheck && npm run lint && npm run build
```

## Known limitations

- No backend or cross-device sync yet.
- No Playwright/Cypress automation yet.
- Coming-soon catalog cards are not playable.
- `next lint` is deprecated in Next.js 15 and should later be migrated to ESLint CLI.
