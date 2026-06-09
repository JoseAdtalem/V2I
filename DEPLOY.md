# Deploy to Vercel (CDN)

This project is a Next.js app and deploys to [Vercel](https://vercel.com) with a global CDN included.

## Prerequisites

- A [Vercel account](https://vercel.com/signup) (free tier works for POC demos)
- Optional: a [GitHub](https://github.com) account for automatic deploys on push

## Option A — Deploy from GitHub (recommended)

1. Create a new GitHub repository (e.g. `walden-companion-poc`).
2. From the `repo` folder, push this project:

   ```bash
   git init
   git add .
   git commit -m "Initial commit — Walden companion POC"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

3. Go to [vercel.com/new](https://vercel.com/new).
4. Import your GitHub repository.
5. Vercel auto-detects Next.js — leave settings as default.
6. Click **Deploy**.

Every push to `main` will redeploy automatically.

## Option B — Deploy from your machine (CLI)

1. Install the Vercel CLI:

   ```bash
   npm i -g vercel
   ```

2. From the `repo` folder:

   ```bash
   vercel login
   vercel
   ```

3. Follow the prompts (link to your Vercel account, confirm project name).
4. For production URL:

   ```bash
   vercel --prod
   ```

## After deploy

- Vercel gives you a URL like `https://your-project.vercel.app`
- Add a custom domain under **Project → Settings → Domains**
- Media files (~462 MB in `public/`) are served from Vercel’s CDN

## Build verified locally

```bash
npm run build
```

Production build completes successfully with routes: `/`, `/avatar`, `/voice`, `/api/chat`.

## Notes

- No environment variables are required for the current scripted POC.
- The `/api/chat` route is a Phase 2 placeholder and is not used by the demos.
- Free tier includes generous bandwidth; heavy traffic may require a paid plan.
