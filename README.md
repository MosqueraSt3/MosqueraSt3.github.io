# MosqueraSt3.github.io

Personal site of Steven Mosquera, built with [Astro](https://astro.build), bilingual (EN at `/`, ES at `/es/`) and deployed on GitHub Pages.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Edit content

All texts (both languages), links and the tech stack live in `src/i18n/content.ts`.
The page layout and styles are in `src/components/Home.astro`.

## Deploy

1. Create a public repo named **MosqueraSt3.github.io** on GitHub and push this project to `main`.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes to https://mosquerast3.github.io
