# WriteBetter – Landing Page

Marketing website for [WriteBetter](https://github.com/Shubham0202/polite-writing-chrome-extension), the Chrome extension that fixes grammar and helps messages sound polite and professional.

It is fully static: a home page (hero, problem and solution, features, how it works, before and after, privacy, screenshots, FAQ and a final call to action) and the extension's privacy policy at `/privacy-policy`.

- Website: https://writebetter-landing-page.vercel.app/
- Privacy policy: https://writebetter-landing-page.vercel.app/privacy-policy

## Tech stack

| Part | Built with |
|------|------------|
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4, theme tokens in `src/app/globals.css` |
| Components | shadcn/ui (`base-nova` preset on Base UI) |
| Icons | lucide-react |
| Animation | Motion (formerly Framer Motion), loaded with `LazyMotion` and reduced-motion support |

## Getting started

Requirements: Node.js 20.9 or later, and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Script | What it does |
|--------|--------------|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build. Every route is prerendered as static content |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |

## Configuration

Everything that changes between deployments is in **`src/config/site.ts`**:

| Setting | Where | Notes |
|---------|-------|-------|
| Site URL | `NEXT_PUBLIC_SITE_URL` environment variable | Used for the canonical URL, Open Graph URLs, `sitemap.xml` and `robots.txt`. Copy `.env.example` to `.env.local` and set it. On Vercel it falls back to the production domain automatically |
| Chrome Web Store link | `CHROME_WEB_STORE_URL` | `null` until the extension is published. While `null`, every install button opens the GitHub install guide and the page says the extension is not on the store yet. Set it to the listing URL and the buttons, the How It Works step and the install FAQ all switch over |
| Repository URL | `REPOSITORY_URL` | The GitHub, install guide, contact (issues) and license links are built from it |
| Name, title, descriptions, keywords, version, author | `SITE_CONFIG` | Used in metadata, structured data and the page |
| Pages | `ROUTES` | Paths of the home page and the privacy policy |
| Navigation | `NAV_ITEMS` and `SECTION_IDS` | Section anchors used by the header, footer and sections. They start at the home page, so they also work from the privacy policy |

### Privacy policy address

The privacy policy's full URL is used outside this repository, so changing the domain or the `/privacy-policy` path breaks these links:

| Where | What to update |
|-------|----------------|
| Chrome Web Store developer dashboard | **Privacy practices → Privacy policy URL** |
| Extension Settings page | The link in `src/options/components/PrivacySummary.tsx` in the extension repository |
| Extension README | The link in its "Privacy and security" section |

If the address has to change, update all three. Then publish a new version of the extension, so its Settings page links to the new address.

## Editing content

Page copy lives in `src/content/`, one file per section, separate from the components:

| File | Section |
|------|---------|
| `features.ts` | Feature cards, each with a status: `available`, `optional` or `planned` |
| `tones.ts` | Built-in tones and AI rewrite styles, shown inside Features |
| `problems.ts` | Problem and solution rows |
| `steps.ts` | How it works |
| `examples.ts` | Hero example and the before and after examples |
| `privacy.ts` | Local processing, data flows and permissions. Shared by the home page and the privacy policy |
| `privacy-policy.ts` | The privacy policy page: summary, sections, the online services it names and its last-updated date |
| `gallery.ts` | Screenshots |
| `faq.ts` | FAQ. Also used for the FAQ structured data |

### Accuracy rules

The content was written from the extension's own README and source code. Keep it that way:

- **Planned features stay labelled.** Format Email and Improve Email do not exist in the extension yet, so they use `status: "planned"`. Change the status only once a feature ships.
- **Before and after examples.** The `builtIn` examples are the documented output of the extension's offline engines. The `ai` example and the hero example are illustrative, and the page says so.
- **Privacy statements** mirror the extension README's "Privacy and security" and "Permissions" sections. Update both together.
- **The privacy policy** is the page the Chrome Web Store listing links to. When the extension changes what it sends, stores or asks permission for, update `privacy.ts` and `privacy-policy.ts`, and set `POLICY_LAST_UPDATED` to that day.
- **No invented social proof.** There are no ratings, user counts or testimonials, and the structured data leaves them out too.

### Replacing screenshots

1. Put the image in `src/assets/screenshots/`.
2. In `src/content/gallery.ts`, import it and set the item's `image` to `{ src, alt }`, replacing `null`.

Width and height come from the static import, and Next.js serves optimized sizes. The email formatting item stays a placeholder until that feature exists.

### Logo and icons

The logo is the extension's icon, drawn from `docs/writebetter-icon-dark.svg` in the extension repository.

| File | What it is |
|------|------------|
| `src/components/shared/logo-artwork.tsx` | The logo as SVG. The header, footer, mockups and the social image all draw it from here |
| `src/app/icon.png` | Favicon, 192×192. The tile fills the image and the corners are transparent |
| `src/app/apple-icon.png` | Apple touch icon, 180×180, on a solid navy square, because iOS turns transparent corners black |

When the extension's logo changes, update the shapes in `logo-artwork.tsx` and export both PNGs again from the SVG. Do not copy the extension's `public/icons/icon-128.png`: it carries the 16px padding the Chrome Web Store asks for, which makes a favicon look small in a browser tab.

## Project structure

```
src/
  app/
    layout.tsx             Fonts, metadata, Open Graph, Twitter card, skip link
    page.tsx               Composes the sections and the structured data
    privacy-policy/        The privacy policy page, its metadata and its social image
    globals.css            Tailwind import and theme tokens (brand indigo, navy text)
    opengraph-image.tsx    Generated 1200×630 social image
    sitemap.ts, robots.ts  sitemap.xml and robots.txt
    icon.png, apple-icon.png
  assets/screenshots/      Screenshots from the extension repository
  components/
    layout/                Sticky header, mobile menu, footer
    sections/              One component per page section
    mockups/               Static replicas of the extension popup and inline UI
    shared/                Section wrapper, button link, logo, status badge, scroll reveal
    seo/                   JSON-LD structured data
    providers/             Motion provider
    ui/                    shadcn/ui components
  config/site.ts           URLs, names and install settings
  content/                 Page copy
  lib/word-diff.ts         Word-level diff used to highlight changes in Before and After
  lib/page-metadata.ts     Title, description, canonical URL and share card for a page
```

### Adding a page

1. Add its path to `ROUTES` in `src/config/site.ts`, and its URL to `src/app/sitemap.ts`.
2. Export `metadata` from `createPageMetadata({ title, description, path })`. Next.js replaces the whole Open Graph block when a page sets one, so this builds the complete share card every time.
3. Copy `src/app/privacy-policy/opengraph-image.tsx` into the page's folder. Without it the page has no social image, because the image at the app root only attaches to pages that leave Open Graph unset.

## SEO

- Title, description, canonical URL, Open Graph and Twitter card metadata for each page, built by `createPageMetadata` in `src/lib/page-metadata.ts`. Site-wide fields such as keywords are in `src/app/layout.tsx`
- A generated Open Graph image (`/opengraph-image`), also used for X/Twitter
- `sitemap.xml` and `robots.txt`
- JSON-LD with `SoftwareApplication` and `FAQPage`
- One `h1` per page, a heading for every section, and descriptive `alt` text for every screenshot
- The privacy policy has its own title, description, canonical URL and share card, and is listed in `sitemap.xml`

## Accessibility and performance

- Skip link, landmark navigation, visible focus rings and keyboard-operable menu, tabs and FAQ
- Scroll reveals and hover effects are reduced or turned off with `prefers-reduced-motion`
- Interactive parts (mobile menu, before and after tabs, FAQ) and the logo are the only client components. The rest is server-rendered. The logo is one so that every copy on a page gets its own gradient id
- The word diff for Before and After runs on the server, so the browser only receives the tabs
- Fonts load through `next/font`, and images through `next/image`
- Links inside the site use `next/link`, so moving between the home page and the privacy policy does not reload the page. `data-scroll-behavior="smooth"` on `<html>` keeps in-page links smooth while a new page opens at the top straight away

## Deployment

### Vercel

1. Import the repository in Vercel. The framework preset is detected automatically.
2. Optionally set `NEXT_PUBLIC_SITE_URL` to your custom domain. Without it, the production `*.vercel.app` domain is used.
3. Deploy.

### Any Node.js host

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build
npm run start   # listens on port 3000; use -p to change it
```

`NEXT_PUBLIC_SITE_URL` must be set at **build** time, because the pages are prerendered.

## Troubleshooting

**Style changes do not appear in a production build.** Turbopack keeps a build cache in `.next/cache`, and it has been seen to reuse stale Tailwind output after `globals.css` changed. Delete the build folder and build again:

```bash
rm -rf .next && npm run build
```

## License

MIT, like the extension. © 2026 Shubham Chandgude.
