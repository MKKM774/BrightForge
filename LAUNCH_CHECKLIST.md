# BrightForge Arcade V11 Launch Checklist

## Required before deploy

- [x] `npm install --no-audit --no-fund --ignore-scripts` passes
- [x] `npm run typecheck` passes
- [x] `npm run lint` passes
- [x] `npm run build` fully completes
- [x] `npm run build` exits with code 0
- [x] Static pages generated: 10/10
- [x] No backend required
- [x] No environment variables required
- [x] No external images required
- [x] localStorage guarded

## Route smoke checks

- [x] `/`
- [x] `/games`
- [x] `/games/spark-grid`
- [x] `/play/spark-grid`
- [x] `/favorites`
- [x] `/recent`
- [x] `/achievements`
- [x] `/challenges`
- [x] `/settings`

## Game route smoke checks

- [x] Spark Grid
- [x] Type Trail
- [x] Memory Meteors
- [x] Comet Dash
- [x] Prism Pop
- [x] Bounce Drop Lab
- [x] Neon Lane Racer
- [x] Snack Stack Sprint
- [x] Style Mix Studio
- [x] Goal Burst Arena
- [x] Word Bloom
- [x] Cloud Jump Circuit

## Manual browser QA still recommended

- [ ] Click/tap through every playable game
- [ ] Test mobile layout on real phone
- [ ] Test Chromebook-sized viewport
- [ ] Test localStorage reset
- [ ] Test reduced-motion mode
- [ ] Test dark/light settings
- [ ] Test favorites/recent/achievements after refresh

## Product boundaries

- [x] No chat
- [x] No comments
- [x] No ads
- [x] No backend
- [x] No login wall
- [x] No external images
- [x] No copied IP
