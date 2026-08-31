# Yuvan Shankar — Portfolio

Next.js 14 (App Router) + Tailwind CSS. Instrument-panel design system with
a canonical technology data model, a fully redesigned Recruiter View, an
interactive tech constellation, and a cursor-reactive ambient background.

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
  techStack.js        canonical technology model — single source of truth
                       for every tech mention on the site (Stack, Recruiter
                       Signals, Recruiter Experience/Projects, Terminal)
  portfolioData.js     profile, education, experience, projects, certs —
                       experience/projects reference tech by id (techRefs),
                       not by restating names
  ThemeContext.jsx     light/dark theme state (localStorage-persisted)
  ModeContext.jsx      Recruiter / Engineer view state (sessionStorage-persisted)
components/
  HomeClient.jsx       client root: theme + mode providers, background, view switch
  InteractiveBackground.jsx  cursor-reactive canvas field — push/glow, local
                       connection lines near the cursor, scroll-velocity ripple
  ThemeToggle.jsx      light-bulb switch (glows when light mode is on)
  ui.jsx               theme-aware color tokens + Reveal/Section/Eyebrow primitives
  Nav.jsx              nav with scroll-aware compact state + mode/theme toggles
  TechConstellation.jsx  categorized tech chips with a shared hover/focus/tap
                       context reveal (category, description, evidence level)
  Stack.jsx            thin wrapper: canonical categories → TechConstellation
  Hero.jsx / About.jsx / EngineeringDNA.jsx / Experience.jsx
  FlagshipProject.jsx  IR-futures case study (offline replay demo)
  Projects.jsx         TaskFlow + Resume Ranker + Good/Bad Doctor LLMs + Secure Embedded
                       Device Platform (full cards) + GPT-2 / Leukemia (smaller grid)
  Contact.jsx
  Certifications.jsx   certification cards with thumbnail + verify-link placeholders
  RecruiterView.jsx    composes the Recruiter-only components below
  RecruiterHeader.jsx  name/role/status + résumé CTA + contact rail
  RecruiterWhy.jsx     "What I Bring" — 3-point differentiator
  RecruiterSignals.jsx "Engineering Signals" — 5 domain groups from the tech model
  RecruiterExperience.jsx  vertical timeline, impact bullets, resolved stack
  RecruiterProjects.jsx    problem → result evidence cards, project-specific stack
  CommandPalette.jsx   ⌘K / Ctrl+K quick navigation
  Terminal.jsx         "$ ./yuvan" easter-egg terminal
```

## Architecture notes

**One canonical tech model.** Every technology chip anywhere — Stack,
Recruiter Signals, Recruiter Experience/Projects, the terminal's `skills`
command — resolves from `lib/techStack.js` by id. Nothing else stores a
flat list of tech name strings. Each entry has a `category` and a
`description` written as "what did I actually do with this" evidence, not
a generic definition.

**Technologies vs. Capabilities — deliberately separate.** `TECH` in
`lib/techStack.js` holds only named technologies, tools, frameworks,
platforms, languages, databases, and infrastructure — rendered as
interactive chips with logos. `CAPABILITIES` in the same file holds
concepts and engineering practices (RAG, microservices, fine-tuning, SOFR,
etc.) — rendered as plain grouped text in `Capabilities.jsx`, never as a
chip with a logo. This split is intentional and approved; don't merge them
back together.

**Recruiter View is a distinct information architecture**, not Engineer
View with animations stripped. It's a 30-second-summary → engineering
signals → timeline experience → project evidence → tech constellation →
education/certs → contact flow, built from its own components.

## Features

- **Light / dark mode** — bulb icon in the nav toggles theme, glows warm
  when light mode is on. Saved to `localStorage`, applied before first
  paint (no flash).
- **Interactive background** — cursor-reactive canvas dot field: nearby
  dots push outward and light up in an amber → magenta → cyan sweep, with
  sparse connection lines drawn only between dots currently lit by the
  cursor (keeps the "network" feel local instead of a permanent web across
  the page). Scroll velocity briefly amplifies the push. Respects
  `prefers-reduced-motion`, pauses when the tab is hidden, thins out on
  mobile.
- **Tech constellation** — categorized chips (Languages, Frameworks &
  Libraries, Databases, Cloud & DevOps, AI & LLM Platforms, AI Engineering,
  Software Engineering). Hover, focus, or tap any chip to reveal its
  category, description, and evidence level in a shared panel below that
  category — works with keyboard nav, not just mouse hover.
- **Scroll-aware nav** — compresses padding and strengthens the blur once
  you scroll past the hero.
- **Command palette** — `⌘K` / `Ctrl+K` to jump to a section, switch views,
  or open GitHub/LinkedIn.
- **Terminal easter egg** — `$ ./yuvan` button (bottom-right, desktop).
  Try `help`, `about`, `experience`, `projects`, `skills`, `certs`,
  `contact`, `resume`, `recruiter`, `engineer`, `clear`.
- **Recruiter / Engineer toggle** — top-right nav pill.

## Before you deploy

- `components/Projects.jsx` — set `TASKFLOW_LIVE_URL` / `TASKFLOW_GITHUB_FRONTEND`
  / `TASKFLOW_GITHUB_BACKEND` / `RESUME_RANKER_LIVE_URL` /
  `RESUME_RANKER_GITHUB_URL` at the top of the file for any that change.
- `lib/portfolioData.js` — `PROFILE` already has your real LinkedIn, GitHub,
  and résumé link filled in; update if any of these change.
- **Certifications** — drop your thumbnail PNGs into `public/certs/`:
  `ml-supervised.png`, `ml-advanced-algorithms.png`, `ml-unsupervised.png`,
  `azure-ai-900.png`, `oracle-ai-foundations.png`. Set `verifyUrl` for Azure
  and Oracle in `CERTIFICATIONS` (`lib/portfolioData.js`) once you have them.
  Until an image exists, its card shows "THUMBNAIL PENDING" instead of a
  broken image.
- `app/layout.js` — update `metadataBase` to your real domain once you have one.
- Add a real `public/favicon.ico` (a placeholder is not included).

## Deploy to Vercel

**Important — repo root:** `package.json` must sit at the top level of
your GitHub repo. Run `git init` from *inside* this `yuvan-portfolio`
folder, not from its parent — otherwise Vercel will report "No Next.js
version detected."

**Option A — GitHub (recommended)**
```bash
cd yuvan-portfolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```
Then go to https://vercel.com/new, import the repo, keep the default
Next.js build settings, and click **Deploy**.

**Option B — Vercel CLI**
```bash
npm install -g vercel
vercel
```

## Known scoped-out ideas (deliberately not built)

- A literal multi-layer (5+) background system, or connection lines drawn
  across the entire page rather than locally near the cursor — would add
  real animation/perf cost for little added clarity.
- A full engineering-system-graph hero visual (AI/Software/Data/Quant as an
  animated node graph) — EngineeringDNA already covers this idea
  interactively; a second version in the hero would be redundant.
- Mechanically rewriting every existing component's border-radius from
  `rounded-md` to the newer `rounded-[4px]` used in the redesigned
  components — a real but minor inconsistency, low priority vs. the rest
  of this pass.

## Two-layer technology model

There are deliberately **two separate layers**, and they don't fully overlap:

- **Global inventory** (`lib/techStack.js` → `TECH`) — the approved chip
  set shown in the Stack section's constellation. Fixed; don't add to it
  without an explicit go-ahead.
- **Project stacks** (`lib/portfolioData.js` → each `PROJECTS` entry's
  `techStack` array) — the *complete*, real technology list for that
  specific project, as plain strings. This intentionally includes
  technologies that aren't in the global inventory — e.g. TaskFlow's
  `techStack` includes **Socket.IO**, and the NIMHANS project's includes
  **Gemini, Mistral, DeepSeek, and Med-LLaMA** — none of which are global
  chips. That's correct, not a bug: a project can use more than the
  approved global set, and its card should say so.

`RecruiterProjects.jsx` renders `p.techStack` directly (no lookup against
the global model). `RecruiterExperience.jsx` still resolves `techRefs`
against the global `TECH` model via `resolveTech()`, since Experience
entries intentionally only surface globally-approved chips.

## Next iterations (not yet built)

- Research section styled separately from the project grid
- Live GitHub activity feed
- Command palette categories (Navigation / Mode / Connect groupings)
