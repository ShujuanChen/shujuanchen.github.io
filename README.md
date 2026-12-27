# Shujuan Chen

Personal academic website of Shujuan Chen, University of Cambridge.

Built with [Astro](https://astro.build/) from the [Academic Portfolio Astro](https://github.com/rubzip/academic-portfolio-astro) template (MIT) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Editing

All content is Markdown with YAML front matter under `src/content/`:

| File or folder | Page |
| :--- | :--- |
| `bio.md` | About (home page) and sidebar |
| `publications/` | Publications |

Front-matter fields are defined in `src/content.config.ts`. Every publication requires `status: "published"` or `status: "preprint"`. Site metadata, navigation, links and page subtitles are in `src/config/`.

## Local preview

Requires Node.js 22.12 or later.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```
