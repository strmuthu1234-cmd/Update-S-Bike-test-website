# Content Architecture

This site's editable content lives entirely in JSON files under `src/content/` and `src/data/`. Components read from these files through small helper functions — no page or component should ever contain hardcoded English/German copy, product data, or image URLs. This document explains the layout, the ID conventions, and how to update content (by hand or via automation such as n8n).

## 1. Folder structure

```
src/
  content/
    en/
      home.json       homepage sections (hero, testing process teaser, expert opinion, featured products, customer reviews)
      about.json       about page (hero, how-we-review, review standards, who-we-are, team)
      guides.json      buying guide page
      blog.json        blog list page copy + the 3 post summaries shown in the grid
      brands.json      shared UI chrome for brand/review detail pages (labels, eyebrows, buttons)
      reviews.json      comparison-table page hero/labels
      testing.json      /testing page's static UI chrome (hero copy, section labels)
      legal.json        privacy policy + terms of service body copy
      seo.json          per-page <title>/description/keywords/canonical/OG metadata
      common.json       navigation labels + tiny shared strings (loading, error, rating...)
    de/
      (same file names, same keys, German values)
  data/
    products.json      one entry per physical product: comparison-table specs + full lab-test write-up ("testing")
    brands.json         one entry per product's full review-page content (description, pros/cons, FAQ, verdict, user feedback, SEO overrides)
    comparisons.json    the two comparison tables (amateur/"X Bikes", advanced/"Speed Bikes") - which products, which spec rows, in what order
    trainers.json        expert/reviewer identity (name, role, credentials) - referenced by id, not duplicated
    blog-posts.json      full long-form blog post content, keyed by slug
    image-map.json       stable image ID -> current URL, for every image used sitewide
```

`src/utils/*.js` are the only files allowed to import directly from `src/content` or `src/data`; everything else calls a helper (`getContent`/`t()`, `getImage`, `getProduct`, `getBrand`, `getTrainer`, `getBlogPost`, `getSEO`).

## 2. How IDs work

Every editable string, image, or record has a **stable, human-readable ID** — never a random hash. IDs are the JSON key path itself, so there is nothing extra to keep in sync:

- Content string: `home.json` → `expertOpinion.testedCount` → referenced in code as `t('testedCount')` inside the `homepage.expertOpinion` namespace.
- Image: `image-map.json` key, e.g. `home.hero.banner`, `product.sportstechSX175.thumbnail`, `trainer.main`.
- Product: the top-level key in `products.json` / `brands.json`, e.g. `sportstechSX175`, `sportstechX150`. This is the same value used in the URL (`/brand/sportstechSX175`), so it must never change once published (changing it breaks the live URL and any external links).

## 3. How English/German content is stored

Two parallel patterns exist, both keyed identically between `en` and `de`:

1. **Whole-file pairs** (`src/content/en/*.json` vs `src/content/de/*.json`): the file for each language has the exact same key structure; only the values differ. Loaded by `src/utils/content.js`, merged into the shape `LanguageContext`'s `t()` hook expects.
2. **Inline `{ "en": "...", "de": "..." }` pairs** inside `src/data/*.json`: used wherever a single record (a product, a blog post) needs both languages side by side, e.g.
   ```json
   "verdict": { "en": "English verdict text", "de": "Deutscher Fazit-Text" }
   ```
   Components read the right one via the current locale: `product.verdict[locale]`.

Run `npm run validate-content` after any edit — it checks that every EN key has a matching DE key (and vice versa) across all `content/*.json` files, and that every `imageId` and product reference actually resolves. It will not catch typos in the text itself, only structural mismatches.

## 4. How products are stored

`src/data/products.json` — one entry per product, keyed by its stable slug:

```json
"sportstechSX175": {
  "id": "sportstechSX175",
  "brand": "Sportstech",
  "model": "SX175",
  "rating": 4.7,
  "category": "advanced",
  "imageId": "product.sportstechSX175.thumbnail",
  "price": "599.00",
  "badge": { "en": "Test Winner 2026", "de": "Testsieger 2026" },
  "comparisonFeatures": { "display": { "en": "...", "de": "..." }, ... },
  "testing": { "overallScore": 4.7, "features": [...], "tests": {...}, "individualReview": {...}, "buyingGuide": [...] }
}
```

`src/data/brands.json` holds the same slug's **full review-page content** (long-form description, target audience, comparison context, pros/cons, FAQ, final verdict, user feedback, and a `seo` override for that page's title/description). Two files, one shared slug — `products.json` is "what shows in a table/card", `brands.json` is "the full article".

## 5. How image IDs work

Never hardcode an image URL in a component. Add the URL to `src/data/image-map.json` under a descriptive ID, then call:

```js
import { getImage } from '@/utils/images';
<img src={getImage('product.sportstechSX175.thumbnail')} />
```

`getImage` never throws — if the ID is missing it returns an empty string (or your `fallback` argument) and logs a warning in development. Updating a product photo later means editing exactly one line in `image-map.json`; every place that references that ID updates automatically.

## 6. How brands are stored

There is no separate "brand" entity beyond the product records — a brand's page content lives in `brands.json` keyed by the product slug (this codebase sells specific bike models, not brand-level pages with multiple products underneath). `PopularBrands.js` (homepage brand-logo strip) uses its own small `brandLogo.*` image IDs for the seven manufacturer logos.

## 7. How n8n (or any automation) should update content

Every update is a **read-modify-write of one JSON file**, addressed by `pageId` + `sectionId`/`fieldId` + `language`. There is no database and no API — n8n should:

1. Fetch the target file's current content (from the deployed repo, or via a Git API call).
2. Apply the field update at the given path.
3. Commit/PR the change (or overwrite the file directly if your deploy pipeline watches the repo).

The mapping from a payload to a file is mechanical:

| `pageId` | file(s) |
|---|---|
| `home` | `src/content/{en,de}/home.json` |
| `about` | `src/content/{en,de}/about.json` |
| `guide` | `src/content/{en,de}/guides.json` |
| `blog` | `src/content/{en,de}/blog.json` (list) or `src/data/blog-posts.json` (post body, by slug) |
| `testing` | `src/content/{en,de}/testing.json` (UI chrome) or `src/data/products.json[slug].testing` (per-product results) |
| `reviews` | `src/content/{en,de}/reviews.json` + `src/data/comparisons.json` |
| `brand:<slug>` | `src/data/brands.json[slug]` |
| `product:<slug>` | `src/data/products.json[slug]` |
| `legal` | `src/content/{en,de}/legal.json` |
| `seo:<page>` | `src/content/{en,de}/seo.json[page]` |

See `examples/n8n-content-update.json` for two concrete payload shapes (a page-section text update, and a product field update) and how each maps onto the file/path above.

## 8. How to add a new product

1. Pick a slug (e.g. `newBrandModelX`) — it becomes the URL segment at `/brand/<slug>` and `/reviews/<slug>`.
2. Add an entry to `src/data/products.json` (comparison-table fields + `testing` block) following an existing entry's shape.
3. Add a matching entry to `src/data/brands.json` (full review content) with the same slug.
4. Add its images to `src/data/image-map.json` and reference them by `imageId`.
5. If it should appear in a comparison table, add its slug to the right list in `src/data/comparisons.json` and add a `comparisonFeatures` row for every `featureRows[].key` that comparison expects.
6. Run `npm run validate-content` and `npm run build` to confirm nothing is missing.

## 9. How to add a new image

1. Add `"my.new.imageId": "https://..."` to `src/data/image-map.json`.
2. Call `getImage('my.new.imageId')` wherever it's needed.

## 10. How to add a new page section

1. Add the new keys to **both** `src/content/en/<page>.json` and `src/content/de/<page>.json`, at the same path.
2. In the component, call `t('yourNewKey')` (inside the right namespace passed to `useTranslations(...)`).
3. Run `npm run validate-content` to confirm EN/DE stayed in sync.

## Known content issues (not fixed by this refactor - flagged instead of guessed at)

- `src/content/de/legal.json` → `terms.sections` (`intellectual-property`, `user-generated-content`) preserves two defects that existed in the original German Terms & Conditions copy (a missing paragraph and a truncated sentence). See the `_contentIssue` notes inline in that file — these need a real legal-team rewrite, not an AI guess.
- `terms.json`/`legal.json` still reference placeholder contact addresses (`legal@example.com`, `privacy@example.com`, `www.example.com`) inherited from the original source — replace with real contact details.
- Blog post author names are inconsistent across the site (`Dr. James Hartwell` on most pages, `Steve Austin` and `Michael Schmidt` on two blog posts) — pick one canonical expert identity in `src/data/trainers.json` and update `src/data/blog-posts.json` accordingly.
