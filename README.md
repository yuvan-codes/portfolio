# Yuvan Shankar — Portfolio

Next.js 14 (App Router) + Tailwind CSS. Dark instrument-panel design system,
one flagship project case study, interactive "Engineering DNA" module.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
app/
  layout.js       fonts, metadata, no-flash theme script
  page.js         renders the client root
  globals.css     Tailwind layers + dual-theme CSS variables
lib/
  ThemeContext.jsx    light/dark theme state (localStorage-persisted)
  ModeContext.jsx     Recruiter / Engineer view state (sessionStorage-persisted)
  portfolioData.js    shared content — profile, education, experience, projects, skills
components/
  HomeClient.jsx      client root: theme + mode providers, background, view switch
  InteractiveBackground.jsx  mouse-reactive canvas light effect (theme + motion aware)
  ThemeToggle.jsx      light-bulb switch (glows when light mode is on)
  ui.jsx               theme-aware color tokens + Reveal/Section/Eyebrow primitives
  Nav.jsx             nav + Recruiter/Engineer toggle + theme toggle
  Hero.jsx / About.jsx / EngineeringDNA.jsx / Experience.jsx
  FlagshipProject.jsx  IR-futures case study (offline replay demo)
  Projects.jsx         TaskFlow + Resume Ranker + NIMHANS Doctor/Patient LLM + smaller grid
  Stack.jsx            categorized tech stack — languages / frameworks / tools / models / concepts, with logos
  Contact.jsx
  Certifications.jsx   certification cards with thumbnail + verify-link placeholders
  RecruiterView.jsx    compact, scannable alternate view
  CommandPalette.jsx   ⌘K / Ctrl+K quick navigation
  Terminal.jsx         "$ ./yuvan" easter-egg terminal
```

## Features

- **Light / dark mode** — the bulb icon in the nav (and mobile menu) toggles
  theme. It glows warm when light mode is on. Saved to `localStorage` and
  applied before first paint (no flash).
- **Interactive background** — a full-page canvas dot-field that reacts to
  the cursor: nearby dots push outward and light up in a vibrant amber →
  magenta → cyan sweep, like a moving light source disturbing the grid.
  Respects `prefers-reduced-motion`, pauses when the tab is hidden, and
  thins out on mobile.
- **Categorized tech stack** — Languages, Frameworks & Tech Stacks, Tools &
  Infrastructure, Models & Platforms, and Concepts — each item shown with
  its logo (Simple Icons CDN) and a monogram fallback if an icon 404s.
- **Command palette** — press `⌘K` (or `Ctrl+K`) anywhere to jump to a
  section, switch views, or open GitHub/LinkedIn. Arrow keys + Enter to
  navigate, Esc to close.
- **Terminal easter egg** — the `$ ./yuvan` button (bottom-right, desktop)
  opens a small interactive terminal. Try `help`, `about`, `projects`,
  `experience`, `skills`, `contact`, `resume`, `clear`.
- **Recruiter / Engineer toggle** — top-right nav pill. Engineer mode is the
  full cinematic site; Recruiter view collapses everything into one flat,
  fast-scanning page (education, experience, projects, skills, résumé link)
  with no animation.

## Before you deploy

- `components/Projects.jsx` — set `TASKFLOW_LIVE_URL` at the top of the file
  to your deployed Vercel URL once TaskFlow is live (button auto-appears;
  until then it shows "Live Demo — Coming Soon"). Also update
  `TASKFLOW_GITHUB_URL`.
- `lib/portfolioData.js` — set `PROFILE.resumeUrl` to a hosted PDF link, and
  update `PROFILE.linkedin` (used by the hero, recruiter view, command
  palette and terminal).
- `components/Contact.jsx` — replace the placeholder LinkedIn URL (email and
  GitHub are already filled in).
- **Certifications** — drop your thumbnail PNGs into `public/certs/` using
  these exact filenames (or rename the `image` paths in
  `lib/portfolioData.js` to match yours):
  - `public/certs/ml-supervised.png`
  - `public/certs/ml-advanced-algorithms.png`
  - `public/certs/ml-unsupervised.png`
  - `public/certs/azure-ai-900.png`
  - `public/certs/oracle-ai-foundations.png`
  The three Stanford/DeepLearning.AI ML Specialization courses already have
  their real verify links filled in. Set `verifyUrl` for Azure and Oracle in
  `lib/portfolioData.js` (`CERTIFICATIONS` array) once you have them. Until
  an image exists, its card shows a "THUMBNAIL PENDING" placeholder instead
  of a broken image.
- `app/layout.js` — update `metadataBase` to your real domain once you have one.
- Add a real `public/favicon.ico` (a placeholder is not included).
- `components/Experience.jsx` / `FlagshipProject.jsx` — edit copy as your projects evolve.

## Deploy to Vercel

**Option A — GitHub (recommended)**
1. Create a new GitHub repo and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new, import the repo, keep the default
   Next.js build settings, and click **Deploy**.

**Option B — Vercel CLI**
```bash
npm install -g vercel
vercel
```
Follow the prompts; it will detect Next.js automatically.

## Next iterations (not yet built)

- Research section styled separately from the project grid
- Live GitHub activity feed
- 3D hero object / scroll-driven architecture diagrams
