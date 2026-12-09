# MosqueraSt3.github.io

Personal site of Steven Mosquera. Astro 7, bilingual (EN at `/`, ES at `/es/`), deployed to GitHub Pages from `main` by `.github/workflows/deploy.yml`.

## Run

Astro 7 needs Node >= 22.23.4 (`nvm use 24`). Port 4321 is often taken by another local project, so use another one:

```bash
npm run dev -- --port 4322
npm run build
```

## Where things live

- `src/i18n/content.ts`: every text in both languages, links and the tech stack. Section numbers (`01 / About` …) are computed in `Home.astro` from the sections shown; labels in `content.ts` hold only the name.
- `src/data/projects.ts`: portfolio projects (see below).
- `src/components/Home.astro`: page layout and most styles.
- `src/components/Portfolio.astro`: portfolio section. It is hidden (with its nav link) while `projects` is empty.
- `src/components/HeroScene.astro`: three.js particle wave behind the hero. It reads `--accent` and `--accent-2` at runtime.
- `src/styles/global.css`: theme colors (`--accent`, `--accent-2`) and global styles.

## Share image

`public/og.png` (1200×630) is the preview shown when the site is shared. Its source is `scripts/og-image.html`. After editing it, render it again:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=4000 \
  --screenshot=public/og.png "file://$PWD/scripts/og-image.html"
```

## Adding a portfolio project

Use the `/add-project` skill, or do it by hand:

1. Append an object to `projects` in `src/data/projects.ts`, following the `Project` interface. Every text field needs `en` and `es`.
2. `slug` is unique and kebab-case. `status` is `live`, `in-progress` or `archived`.
3. Images go in `public/projects/<slug>.png` (16:9) and are referenced as `/projects/<slug>.png`.
4. Mark at most one or two projects as `featured`.
5. Run `npm run build`; it fails on type errors in the data file.

## Conventions

- Keep EN and ES in sync: never add a text in one language only.
- Write Spanish for Colombia (neutral "tú"), English in plain US English.
- Don't invent metrics, dates or links: ask the owner when something is missing.
