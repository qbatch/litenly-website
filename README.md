# Litenly website

Marketing site for **Litenly: Photo Compressor** (`com.qbatch.litenly`). Static [Astro](https://astro.build) site with three pages: `/`, `/support` and `/privacy-policy`.

## Develop

Requires Node.js 22.12 or later.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

The static output is written to `dist/`. Deploy that folder to any static host.

## Deploy

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site and publishes it to GitHub Pages on every push to `main`. It can also be run by hand from the Actions tab. The repository's Pages source must be **GitHub Actions**. The workflow reads the domain and subfolder from the Pages settings.

## Before publishing

- The domain defaults to `https://litenly.lixul.com`. On another domain, set it when building: `SITE_URL=https://your-domain npm run build`.
- The App Store link and app ID are set in `src/data/site.ts`.
- Have the owner and legal counsel review `src/pages/privacy-policy.astro`. Add the company's legal name and a contact method, then update the date.
- Re-check feature and privacy statements against the release build of the app.
- Retake the screenshots in `src/assets/screens/` from the release build.

## Guides (SEO pages)

`/guides/` and `/<lang>/guides/` hold one page per task people search for (compress a photo to 100 KB,
HEIC to JPG, compress a PDF, free up storage...), in English, Korean, Japanese, Spanish, German and French.

- Text lives in `src/guides/content/<lang>.json`; every language has the same keys as `en.json`. The order
  and groups are in `src/guides/guides.ts`.
- Every statement must be true of the released app. The fact sheet with code references is kept outside this
  repo (`aso/litenly/seo/FACTS.md` in the marketing workspace); the pixel sizes on the size pages come from a
  measured test described on each page.
- `npm run build` runs `scripts/qa.mjs`, which fails the build on duplicate or over-long titles and
  descriptions, wrong canonicals, broken links, missing trailing slashes, unfilled placeholders, invalid
  structured data, hreflang pairs that do not link back, and content files whose shape differs from English.
- `public/<key>.txt` is the IndexNow key (`src/guides/indexnow.ts`). After a deploy, new pages can be
  submitted to Bing, Yandex, Naver and Seznam with it.
- `scripts/make-og.mjs` redraws `public/og.png`, the 1200×630 share image.
