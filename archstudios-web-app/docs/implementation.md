# Portfolio implementation

This project was built from the README and the Next.js starter in this directory. The README's `archstudios-next.tar.gz` was not present. This is a new implementation, not a recovery of that archive's source.

## Running

Use Node 24 (`nvm use`) and the repository lockfile:

```sh
npm ci
npm run dev
```

The checked-in media and fonts make development and production builds independent of the original website and Google Fonts. `npm run build`, `npm run typecheck`, `npm run lint`, and `npm run data` are the verification commands. `npm start` serves the production build.

## Content and provenance

- `content/seed.json`: 15 actual projects, original project links, published years, client names, media stages, studio contact details, seven service descriptions and two draft journal entries. Project information was recovered from https://archstudios.co.in/portfolio-archive/ and its project pages on 4 December 2026. Project descriptions are newly written summaries. Published year is not asserted to be the completion year.
- `content/sources.json`: all 61 original project image URLs, grouped by project. `content/media.json` records dimensions and local variants. Photography and visualisations remain credited to their original studio sources; no stock images or invented projects are used.
- `lib/data.ts`: typed content access. The two journal articles in the seed are sample editorial content for studio review, not recovered posts from the missing archive. No publication dates or author identities have been invented.
- Studio contact information and the Arpan Banerjee testimonial come from the public studio homepage. The README placeholder phone number is not used.
- The team section describes the collaborative practice without inventing individual names, portraits, roles, or credentials. The original archive is needed to recover its exact team and journal content.
- Project media is labelled by what is available: rendered design views, Ozark's landscape plan, and Ozark's built photographs. Renders are not presented as built photography. The comparison is explicitly two design studies of Villa Verve, not a claimed before/after construction comparison.
- The project atlas is an intentionally schematic neighbourhood overview. Marker positions are not actual site coordinates, and the interface states this. Unknown locations remain available through the grid and list.
- Pricing is requested through a tailored proposal; no unverified rates, areas, awards or completion statistics are published.

## Media maintenance

Media is already provisioned. For replacement originals, use the exact filenames in `content/sources.json`, then run:

```sh
npm run setup -- --from /absolute/path/to/originals
npm run data
```

The setup script uses Sharp (bundled with this Next.js installation) to generate WebP files at 640, 1280 and 1920 pixels without enlarging the originals. It does not fetch from the network. Local originals downloaded during setup are in the ignored `.cache/web` folder.

## Behaviour

- Project filters and grid/list/map view are URL-driven and preserve browser history.
- Shortlist saves up to 30 valid project slugs under `arch:shortlist`, synchronises across components and tabs, handles malformed saved data, and shares only slugs in `?p=`.
- Shared lists are previewed independently; visitors explicitly save them to their own list.
- The contact form validates required name, phone and project type, accepts optional fields, carries project/service/shared-list context, and lets visitors review a composed brief. WhatsApp/email links hand it off to the visitor's app; the site never sends a message itself.
- Native modal dialogs handle focus trapping and Escape; galleries support arrow keys, captions and focus restoration. Stage tabs only appear for available media. The comparison is a keyboard-accessible range input.
- The first-session heading animation is brief and skippable by any pointer or keyboard input. System reduced motion and the saved footer setting both disable animation.
- Static project, service and journal routes use `generateStaticParams` and `dynamicParams = false`. Search-param components have Suspense boundaries. The shortlist is `noindex` and excluded from the sitemap.

## Launch configuration

Set `NEXT_PUBLIC_SITE_URL` to the final origin before building. Confirm the studio's current contact destinations, copy, attribution and asset permissions before publishing. No deployment was performed as part of the local implementation.

The initial local `node_modules` was owned by root and could not accept new dependencies. No ownership or permissions were changed. Verification uses the installed native Node 24 runtime; the shell's default Node 20 binary has a different architecture and is older than the installed lint toolchain supports.
