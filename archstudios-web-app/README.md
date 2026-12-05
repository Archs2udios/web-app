## Current implementation — December 2026

The portfolio is now implemented in this directory. The source archive mentioned in the original brief was not included, so this version was built from the README and 15 projects recovered from the studio’s public portfolio. All 61 project images and the fonts are bundled locally.

Use Node 24 (`nvm use`), then:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Media setup is already complete; you do not need to run `setup` to start the site.

```bash
npm run data       # validate content and responsive images
npm run lint
npm run typecheck
npm run build
npm start
```

Edit studio details, projects, services and journal entries in `content/seed.json`. Set `NEXT_PUBLIC_SITE_URL` using `.env.example` before deployment. See [implementation notes](docs/implementation.md) for provenance, behaviour, media maintenance and known differences from the missing source archive. The two journal articles are newly drafted sample copy for studio review.

The original brief is preserved below for reference.

---

# Arch Studios website

A Next.js portfolio for Arch Studios, an architecture, interiors, and landscape practice in Kolkata with studios in Newtown and Gariahat. The visitor journey starts with **Drawn. Rendered. Built.**, continues through project exploration and a shortlist, and ends with a project brief handed off to WhatsApp or email.

Use this README with the accompanying `archstudios-next.tar.gz`. The archive contains the original source recovered from the recordings, including the app, portfolio content, media tooling, and package lockfile. Start from that source to preserve the routes, interactions, and content described below.

## 1. Recover and install

Requirements: Node.js 20.9 or newer, npm, and internet access for dependencies. Media setup also needs access to the studio's image URLs or local copies of the original images.

From the folder containing the archive:

```bash
mkdir archstudios-next
tar -xzf archstudios-next.tar.gz -C archstudios-next
cd archstudios-next
npm ci
```

**Registry issue found during verification.** The recovered lockfile points to a private package mirror, which returned HTTP 401 in this environment. If your team has access, use its existing npm configuration. Otherwise, replace that mirror's package tarball prefix in a working copy and try the pinned dependencies against the public registry. This preserves versions and integrity hashes. The rewritten lockfile installed successfully during verification.

```bash
node -e '
const fs = require("node:fs");
const path = "package-lock.json";
const lock = JSON.parse(fs.readFileSync(path, "utf8"));
const mirror = /^https:\/\/artifacts-west\.pwc\.com(?::443)?\/artifactory\/api\/npm\/w00008-pwc-us-halo-npm\//;
for (const entry of Object.values(lock.packages)) {
  if (typeof entry.resolved === "string") {
    entry.resolved = entry.resolved.replace(mirror, "https://registry.npmjs.org/");
  }
}
fs.writeFileSync(path, JSON.stringify(lock, null, 2) + "\n");
'
npm ci --registry=https://registry.npmjs.org
```

An `E404` or `ETARGET` after the rewrite indicates a pinned version needs checking against the selected registry. Use a mirror with the exact artifact, or select a compatible published version, regenerate the lockfile, and run the checks below. Keep React and React DOM on matching versions, and retest route transitions if changing Next.js or React.

## 2. Prepare media and run

```bash
npm run setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Setup processes 59 source images from `content/seed.json`. The archive contains the URLs and filenames. If the studio site is inaccessible, put the original photos in one directory using the exact `file` names from the seed, then run:

```bash
npm run setup -- --from /absolute/path/to/original-photos
```

Setup uses local files first and tries the recorded URLs for any missing originals. It caches downloads in `.cache/web/`, writes responsive AVIF and WebP files and generated SVGs to `public/media/`, and writes `content/media.json`. The project uses those artifacts to generate `content/data.json` before `dev` and `build`. A missing media manifest or referenced image is a setup issue. Fix the missing inputs and rerun setup.

## 3. Page and feature requirements

| Route | What to build or preserve |
| --- | --- |
| `/` | First-visit Drawn → Rendered → Built intro, full-height project hero, selected-work mosaic, typology spotlight, comparison slider, Kolkata project atlas, process, stats, testimonials, clients, and recent journal posts. Use `featured_rank` to select work and a built photo for the hero. |
| `/work` | Portfolio index for 15 projects, with typology and status filters and grid, list, and map views. Read `?type=`, `?status=`, and `?view=list\|map` from the URL. Include an empty state and a path to clear the filters. |
| `/work/[slug]` | Project stage switch for available drawings, renders, and built photos, followed by facts, overview, story chapters, comparisons, drawings, gallery and archive, credits, and previous, next, or related projects. Render optional sections when their content exists. |
| `/services`, `/services/[slug]` | Seven services with a service index, related project links, process, FAQs, and pricing guide where present. Carry the service context into the contact form. |
| `/studio` | Studio story, design approach and sustainability, team, process, testimonials, clients, and the two studio addresses. |
| `/journal`, `/journal/[slug]` | Two seeded posts. The detail template renders typed paragraph, heading, quote, and list blocks. |
| `/shortlist` | Save projects locally, show the saved count in the header, remove items, open a shared `?p=slug,slug` list, save a shared list, and send it to the studio. |
| `/contact` | Brief builder with `?project=`, `?type=`, or `?service=` prefill, studio contact details, and WhatsApp/email handoff. |
| `/sitemap.xml`, `/robots.txt`, 404 | Generate discoverability files and per-route metadata. Mark the shortlist `noindex`. Unknown content slugs return 404. |

### Interaction details

- **Intro and motion.** Play the intro once per session. Keep it skippable on interaction and honor both the system reduced-motion preference and the saved footer setting. Show the hero and content immediately when motion is disabled. Preserve keyboard and touch controls in the typology spotlight.
- **Portfolio.** Use a keyboard-operable range control for the before/after comparisons. On touch, a project map pin previews on first tap and opens the project on second tap. Keep list and grid views available for projects without published coordinates.
- **Project media.** Show drawing, render, or built tabs only for available stages. Provide drawing replay and full-size view, plus captions and keyboard dismissal for the gallery lightbox. Retain the illustrative label on demo drawings and line studies.
- **Shortlist.** Store up to 30 project slugs in `localStorage` under `arch:shortlist`, with shared URLs carrying slugs only. Make bookmark state and count agree across the header, cards, and shortlist.
- **Contact.** Require name, phone, and project type. Email, site, budget, and message are optional. Include relevant project and shortlist links in the brief. Open WhatsApp or the visitor's email app, with options to reopen, copy, or edit the brief. The website hands the brief off to those apps, where the visitor sends it. On mobile, show the WhatsApp, Call, and Enquire bar on portfolio pages and hide it on `/contact`.

## 4. Implementation map

The recovered stack uses Next.js 16 App Router, React 19, strict TypeScript, and Tailwind CSS 4. Pages are pre-rendered from repository content. Project, service, and journal detail pages use `generateStaticParams` with `dynamicParams = false`. Add browser state in client components and keep `useSearchParams()` consumers inside `Suspense` so the routes can pre-render.

| Area | Files and responsibilities |
| --- | --- |
| App shell | `app/layout.tsx` composes header, footer, skip link, page transitions, and mobile contact bar. `app/globals.css` contains the design tokens, responsive layout, and motion styles. |
| Portfolio | `app/page.tsx`, `app/work/`, `WorkIndex`, `ProjectCard`, `ProjectAtlas`, `WorkMap`, `StageSwitch`, `CompareSlider`, `DrawingViewer`, `Gallery` |
| Content and media | Edit `content/seed.json`. `scripts/setup.mjs` and `scripts/drawings.mjs` generate image variants, line studies, and SVGs. `scripts/build-data.mjs` joins the seed and manifest. `lib/data.ts` serves typed lookups from the generated data. |
| Enquiry and sharing | `EnquiryForm` uses React Hook Form and Zod. `ShortlistView`, `ShortlistButton`, and `lib/shortlist.ts` handle saving and sharing. `lib/query.ts` handles query updates. |
| Media and animation | `Picture` supplies responsive sources, focal positioning, and blur placeholders. Motion handles filter and spotlight animation, GSAP animates the drawings, and the lightbox loads on demand. |
| Search and sharing | `lib/seo.ts`, `app/sitemap.ts`, and `app/robots.ts` derive metadata from the configured site URL and content. |

Use the existing design tokens: warm paper `#f4f1ec`, ink `#151515`, navy accent `#1b2b3c`, and fine hairline borders. The app self-hosts Instrument Sans Variable for body and display text and IBM Plex Mono for labels. Preserve the image-first hierarchy, readable focus states, and mobile layouts. See the recovered `docs/architecture.md` for the original component and animation details.

### Updating studio content

- Update projects, rankings, services, pricing, journals, contact details, and asset references in `content/seed.json`. Keep slugs unique and update cross-references when renaming them.
- Run `npm run data` for text-only edits when a media manifest already exists. Rerun `npm run setup` for image, drawing, or line-study edits.
- Confirm the studio phone, addresses, emails, WhatsApp destination, asset rights, and credits before launch. The recorded call number `+91 98765 43210` is a placeholder. Keep generated plans, sections, elevations, and pencil studies labeled as illustrative.
- The site runs from bundled content and assets and uses browser handoff for enquiries. There is no database, login, or form API required for the recorded scope.

## 5. Verify and deploy

```bash
npm run build
npm run typecheck
npm start
```

Check at a narrow mobile viewport and on desktop:

- The production site loads the complete portfolio. Every seeded project, service, and journal URL works, and an unknown slug returns 404.
- All published photos, line studies, and drawings display. Stage tabs, compare handles, and lightboxes work with keyboard and touch.
- Filters and view choice survive reload through the URL, a no-match result is clear, and the mobile map and list remain usable.
- Saving, removing, and opening a shared shortlist produce the expected counts and projects, including after reload.
- Test the required-field errors and the brief composed from a project or service link. Verify WhatsApp, email, and call destinations with confirmed studio details.
- Intro, page transitions, and drawings respect reduced motion. Tab through navigation, filters, dialogs, and the form with visible focus.
- Check canonical and social preview URLs, sitemap, and robots on the deployment domain.

For Vercel or another Next.js host, provision the media locally first. Ship `public/media/` and `content/media.json` with the source so the build needs no studio photo downloads. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin before building. Use a Next.js build and runtime configuration for the recovered project. Commit the working lockfile, and validate a preview deployment before publishing.

### Verification completed for this handoff

The pinned dependencies installed after the registry URL rewrite. With local test images, media setup, the production build, and TypeScript checks passed. A production-server smoke test returned HTTP 200 for 35 URLs and HTTP 404 for an unknown project slug. The studio image server returned intermittent HTTP 503 responses during the download attempt. Complete the real-photo setup using the recorded URLs or studio-provided originals, then verify the visual and interactive checklist before release.

## Recording evidence and verification

| Recording | What it contains |
| --- | --- |
| `WhatsApp Video 2026-12-03 at 9.13.50 PM.mp4` (8:53) | Rebuild instructions, all 111 archive QR pages, file and image manifests, and the beginning of the numbered source listings. The source archive was decoded from this recording. |
| `WhatsApp Video 2026-12-03 at 9.15.08 PM.mp4` (2:11) | Continuation of the numbered source and seed listings, through the handoff document's closing pages. |

The decoded archive contains **69 files** and **144,249 bytes**. Its SHA-256 starts with the recorded archive ID `E992BD7F8E638401`. The complete computed digest for the accompanying download is:

```text
e992bd7f8e638401762d0b15d648e58277effaa6b06df1d4e841e8a02649e6e6
```
v1.0
