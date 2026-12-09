---
name: add-project
description: Add a new project to the portfolio section of this site (src/data/projects.ts), in English and Spanish. Use when the user wants to add, publish or showcase a project, or passes a GitHub repo link to add to the portfolio.
---

# Add a portfolio project

Projects live in `src/data/projects.ts` as entries of the `projects` array, typed by the `Project` interface in the same file. Read that file first.

## 1. Gather the facts

Start from what the user gave you (a description, a repo URL, a folder). If they passed a GitHub repo, read its README, languages and topics to draft the fields. Then make sure you have:

- **Title** and a **1–2 sentence summary**: the problem and what the project does.
- **Tags**: 3–6 main technologies.
- **Year** and **status** (`live`, `in-progress`, `archived`).
- **Links** (optional): `repo`, `demo`, `post`.
- **Impact** (optional): a measurable result. Only use numbers the user confirms; never invent them.
- **Image** (optional): a local file path or a screenshot.
- **Featured?** (optional): only if the user wants it highlighted.

Ask in one short message for whatever is missing and can't be found. Don't ask about optional fields one by one.

## 2. Write the entry

- Write `title`, `summary` and `impact` in both `en` and `es`. Spanish for Colombia, plain and direct; English in plain US English. Keep the summary under ~180 characters per language.
- `slug`: kebab-case from the title, unique in the array.
- If there's an image, copy it to `public/projects/<slug>.<ext>` and set `image: '/projects/<slug>.<ext>'`.
- If the user marks it as `featured` and two others are already featured, ask which one to unfeature.
- Append the entry to the `projects` array (order doesn't matter; the section sorts by featured, then year).

## 3. Check it

1. Run `npm run build` with Node 24 (`PATH=~/.nvm/versions/node/v24.21.0/bin:$PATH` if `node -v` is below 22.23.4). Fix any type error.
2. If the dev server is running, open `/#portfolio` and `/es/#portfolio` to check the card in both languages.
3. Show the user the EN and ES texts you wrote, and ask before committing or pushing.
