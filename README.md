# Kim Oliver Malicdem — BI & Data Analytics Portfolio

A responsive, single-page portfolio for a Business Intelligence and Data Analytics
professional, built with React, Vite, TypeScript, and Tailwind CSS. Deploys as a static
site on GitHub Pages — no backend required.

Site structure: Hero (with key figures) → About → Dashboards → Independent project →
Experience → Capabilities → Contact.

## Design

The site is styled like an analyst's report rather than a SaaS template: warm paper
background, ink-black type, hairline rules, and a single petrol-blue accent (`#0B7FA8`)
reserved for data marks, active states, and links. Type roles are fixed:

- **Newsreader** (serif): the name, section titles, and exhibit/role titles
- **IBM Plex Sans**: body copy, UI, and key figures
- **IBM Plex Mono**: metadata only (dates, exhibit numbers, sources)

Design tokens live in `tailwind.config.js` (`paper`, `ink`, `rule`, `accent`) and the
shared component classes in `src/index.css`. There are no gradients, glows, glass cards,
or icon tiles, and every number on the page comes from the resume or a screenshot.

### Motion

Motion is kept quiet and lives in one file, `src/motion.css`, with no animation library:

- The hero settles in once on load; section rules draw in and exhibits rise on first view
- Measured results play one after another: the number rolls up, then its before/after bars (or
  100 squares) move to the result. Hovering one replays it and quiets the others
- Dashboards pin on larger screens and change one exhibit per scroll step
  (`src/lib/usePinnedSteps.ts`); on phones and short windows they stack as a normal list.
  Adjust `--step` in `.showcase` to change how much scrolling each exhibit takes
- The project walkthrough is a slideshow (`src/components/Slideshow.tsx`): it plays through once
  while on screen, pauses on hover or focus, and stops as soon as the visitor takes over
- The Comp Score bars grow to their value, and the Experience rail fills as you read
- Hover and focus: dashboards lift slightly, icons lean the way the link goes

Scrolling is never hijacked. With reduced motion, in print, or if the script fails, all
content is shown in its final state.

## Features

- Sticky navigation with active-section underline, a mobile menu, and a resume download
- "Measured results" row of resume figures, each headed by the strength it shows, with a small
  to-scale chart and the role it came from (`keyFigures` in `src/data/portfolio.ts`)
- Dashboards presented as numbered exhibits, one per scroll step with a clickable index,
  each with period, context, and what it tracks, plus a keyboard-accessible lightbox (Esc closes, ←/→ navigate, focus is
  trapped and returned to the opener)
- Independent-project case study (Problem → Data → Approach → Result) with a chart of
  how the Comp Score is built; the chart is a real HTML table, so it doubles as its own
  accessible table view
- Experience entries with result figures set in bold for scanning
- Capabilities table, toolkit, education, and certifications in one section
- Contact band with direct links and a form (`mailto:` fallback, Formspree-ready)
- Semantic HTML, visible focus states, alt text, skip link, reduced-motion support,
  reserved image dimensions (no layout shift)
- SEO: meta description, Open Graph/Twitter tags, canonical URL, `Person` structured
  data, `robots.txt`, `sitemap.xml`
- GitHub Actions workflow that builds and deploys to GitHub Pages on every push to `main`

## Technology stack

React · Vite · TypeScript · Tailwind CSS · lucide-react

## Project structure

```text
webportfolio/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD
├── public/
│   ├── resume.pdf                 # downloadable resume (replace to update)
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   ├── dashboards/            # dashboard-1.png ... dashboard-4.png
│   │   └── project/                # app screenshots, 1920×1200 WebP
│   ├── components/                # Navbar, Footer, Lightbox, SectionHeader, ScoreChart
│   ├── lib/                       # emphasizeFigures (bolds result figures)
│   ├── sections/                  # Hero, About, Dashboards, PersonalProject, ...
│   ├── data/portfolio.ts          # ALL editable content lives here
│   ├── types/index.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── motion.css                # all animation and hover motion
├── index.html
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

## Local installation

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build to dist/
npm run preview   # preview the production build locally
```

## Editing content

Almost everything on the site is driven by **`src/data/portfolio.ts`**. You should not
need to touch component code for routine updates.

- **Personal info, summary, contact links** → `personalInfo`
- **Key figures under the hero** → `keyFigures` (keep each `source` accurate)
- **About copy** → `aboutParagraphs` (the first paragraph is set as the serif lead)
- **Capabilities table** → `services`
- **Dashboard exhibits** → `dashboardProjects` (update `width`/`height` if you replace an
  image, so the page reserves the right space)
- **Personal project case study** → `personalProject` (`scoreBreakdown` feeds the chart)
- **Work experience** → `experience`
- **Skills** → `skillCategories`
- **Education / certifications** → `education`, `certifications`
- **Contact form endpoint** → `contactConfig.formspreeEndpoint`

### Replacing the resume

Replace `public/resume.pdf` with your updated file (keep the filename, or update
`personalInfo.resumeUrl` in `portfolio.ts` if you rename it).

### Replacing images

- Dashboards: replace the files in `src/assets/dashboards/` (keep the same filenames, or
  update the imports at the top of `src/data/portfolio.ts`)
- Personal project: replace the files in `src/assets/project/` (16:10 works best), then update
  the captions and descriptions in `personalProject.images`

Images are imported as ES modules so Vite fingerprints and optimizes them automatically
for production — do not reference them as raw string paths.

### Contact form (no backend)

By default, the form opens the visitor's email client via a `mailto:` link containing
their message. To accept submissions directly:

1. Create a free form at [Formspree](https://formspree.io) and copy your endpoint URL.
2. Paste it into `contactConfig.formspreeEndpoint` in `src/data/portfolio.ts`.

No secret keys are required or stored in this repository.

## GitHub repository setup

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY_NAME.git
git push -u origin main
```

This project is already configured for:

- GitHub username: `kimmalicdem`
- Repository: `kimmalicdem.github.io`
- Repository URL: `https://github.com/kimmalicdem/kimmalicdem.github.io`

## GitHub Pages activation

1. Push the repository to GitHub (see commands above).
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main` (or re-run the workflow from the **Actions** tab). The included
   `.github/workflows/deploy.yml` will build the site and deploy it automatically.
5. Your site will be live at:
   `https://kimmalicdem.github.io/`

## Changing the base path

This project is configured to deploy to a **user root site** (`https://username.github.io/`,
using a repo literally named `username.github.io`). The base path is set in `vite.config.ts`:

```ts
base: '/',
```

- If you rename the repository to anything else, the site moves to
  `https://username.github.io/REPOSITORY_NAME/`, so change the base to `'/REPOSITORY_NAME/'`.

## Custom domain

1. In **Settings → Pages**, add your custom domain. No `CNAME` file is needed, because
   GitHub ignores it when deploying from a GitHub Actions workflow.
2. At your DNS provider, point the domain at GitHub Pages (an `A`/`ALIAS` record to
   GitHub's IPs, or a `CNAME` record to `kimmalicdem.github.io` for a subdomain).
3. Once the DNS check passes, enable **Enforce HTTPS**.
4. Keep `base: '/'` in `vite.config.ts`, and update the site URL in `index.html`,
   `public/robots.txt`, and `public/sitemap.xml`.

## Deployment troubleshooting

- **Blank page after deploy / assets 404**: the `base` in `vite.config.ts` doesn't match
  the address the site is served from. Update it and push again.
- **Workflow fails on `npm ci`**: make sure `package-lock.json` is committed.
- **Pages shows an old version**: check the **Actions** tab — the latest run must finish
  successfully before Pages updates.
- **Resume link 404s**: confirm `public/resume.pdf` exists and was committed (it's a
  binary file — make sure it wasn't excluded).

## Validation checklist

- [x] `npm run build` succeeds with no TypeScript errors
- [x] GitHub Pages asset paths resolve under `/`
- [x] Resume downloads from `public/resume.pdf`
- [x] All four dashboard images and eight project slides load
- [x] Image lightbox opens, zooms via full-resolution view, closes on Escape/outside
      click, and supports previous/next navigation
- [x] Mobile navigation menu opens/closes and links scroll to sections
- [x] External links (GitHub, LinkedIn, live project) use `target="_blank"` with
      `rel="noopener noreferrer"`
- [x] No invented resume information — all experience, skills, and certifications are
      sourced directly from the supplied resume

## Content note

Dashboard portfolio examples may use anonymized, aggregated, or demonstration data to
protect confidential business information (see the note under the Dashboards section on
the site).

## About the featured personal project

The "Gyd's VLR Comp Builder" case study uses screenshots captured from the live app
(<https://vlrcompbuilder.vercel.app>) on 18 Dec 2026. It is a data-driven web tool (Valorant
team-composition scoring against ranked and pro match data), not a traditional BI dashboard;
it's included to show applied data and automation skill outside of employer work. The score
breakdown in the chart (90/100) is FNATIC's Bind lineup as shown on the first slide. The app
refreshes its stats daily, so the live score can differ from the screenshot.
