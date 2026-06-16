# BrightForge Arcade V11 Build Exit Report

## Status

V11 fixes the V10 failure mode where `next build` printed the route table but did not exit cleanly before timeout.

## Root cause diagnosis

The V10 project was already type-safe, lint-clean, and generated all static pages, but its Next.js 14 production build could leave build worker/tracing processes open after the route table printed on some machines. Earlier V8-V10 workarounds disabled tracing/minification and skipped duplicate validation during `next build`, but the process could still fail to exit in the user's local QA.

## V11 fix

V11 upgrades the project to Next.js `15.5.9` and removes the V10 build-hack config. The dynamic route pages were updated for the Next.js 15 async `params` / `searchParams` PageProps shape. The `next.config.mjs` is now clean and Vercel-friendly:

```txt
reactStrictMode: true
poweredByHeader: false
images.unoptimized: true
```

No production minification hack, no experimental worker/cpu setting, no TypeScript build-error ignore, no ESLint build ignore, and no output tracing disable remain in V11.

## Commands verified

```txt
npm install --no-audit --no-fund --ignore-scripts: passed
npm run typecheck: passed
npm run lint: passed, no ESLint warnings or errors
npm run build: passed, fully completed, exited with code 0
```

## Build exit evidence

`npm run build` reached:

```txt
Creating an optimized production build ...
Compiled successfully
Linting and checking validity of types ...
Collecting page data ...
Generating static pages (10/10)
Finalizing page optimization ...
Collecting build traces ...
Route table printed
BUILD_EXIT_CODE:0
```

## Notes

- `next lint` prints a deprecation notice in Next.js 15, but it still runs and exits with code 0.
- The project remains backend-free and localStorage-first.
- The product keeps the student/player-first arcade direction.
