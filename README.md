# Contract Predictor Web Scaffold

This starter mirrors the **Upcoming Contracts** sheet as the public home page and keeps everything else behind the code for now.

## What is included

- Next.js App Router scaffold
- a single public route at `/`
- static contract data generated from the cleaned spreadsheet
- typed selector functions for:
  - next non-PE contract
  - next PE contract
  - next ultra PE contract
  - collectible contract highlights
  - seasonal PE highlights
- Netlify configuration for deployment

## Local setup

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Deploying to Netlify

1. Push this folder to GitHub.
2. Create a new Netlify site from that repo.
3. Netlify should detect Next.js automatically.
4. Build command: `npm run build`

## Recommended next steps

1. Replace the static `contracts-data.ts` file with a sync job or real API source.
2. Add egg image assets and wire `eggImg` to actual URLs.
3. Move prediction logic into server-side utilities or database jobs.
4. Add a hidden admin route later for testing without exposing unfinished pages.

## Important project note

The current home page is intentionally limited so players only see the spreadsheet-style front page. That makes it easy to ship early while you keep the larger app private during development.
