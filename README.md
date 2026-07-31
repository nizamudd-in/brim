# BRIM Burgers

BRIM Burgers marketing site — Next.js 15 (App Router) + React 19 + TypeScript, with GSAP/ScrollTrigger/MotionPathPlugin and Lenis for the scroll storytelling.

## Prerequisites

- Node.js 18.18+ (or 20+ recommended)
- One package manager — this repo currently has **both** `package-lock.json` and `pnpm-lock.yaml` present. Pick one and remove the other's lockfile to avoid the "multiple lockfiles" warning Next.js prints on every run.

## Setup

```bash
# npm
npm install

# or pnpm
pnpm install
```

## Run the dev server

```bash
npm run dev
# or
pnpm dev
```

Opens at [http://localhost:3000](http://localhost:3000) (Next.js will pick the next free port, e.g. 3001, if 3000 is already in use).

## Production build

```bash
npm run build     # builds into .next/
npm start          # serves the production build (defaults to :3000)
npm start -- -p 3005   # serve on a specific port
```

## Lint / type-check

```bash
npm run lint
npx tsc --noEmit
```

## Git — day-to-day commands

Check what's changed:

```bash
git status
git diff
```

Stage and commit:

```bash
git add <file>          # or: git add -A  (review status first!)
git commit -m "message"
```

Pull the latest changes (do this before you start working, and before you push):

```bash
git pull
```

Push your commits:

```bash
git push
```

### First-time push (no remote configured yet)

This repo has no remote set up yet. To connect it to GitHub (or another host) and push for the first time:

```bash
git remote add origin <repository-url>
git branch -M main            # optional: rename local "master" to "main"
git push -u origin main       # -u sets the upstream so plain `git push`/`git pull` work afterwards
```

After that, `git push` and `git pull` alone will work without extra flags.

### Branching

```bash
git checkout -b feature/my-change   # create + switch to a new branch
git push -u origin feature/my-change
```

## Learn more

- [Next.js Documentation](https://nextjs.org/docs)
- [GSAP Documentation](https://gsap.com/docs/v3/)
- [Lenis Documentation](https://lenis.darkroom.engineering/)
