# Saurabh Gupta — Personal Portfolio

Personal portfolio website for **Saurabh Gupta**, Senior AI/ML Engineer at Fractal Analytics, Delhi, India. Built with Astro, Tailwind CSS v4, and deployed on Cloudflare Workers with a serverless contact form backend.

**Live site:** https://personal-portfolio.saurabh-gupta18891.workers.dev

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Sections](#sections)
- [Local Development](#local-development)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Contact Form Backend](#contact-form-backend)
- [Design System](#design-system)

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Astro 7](https://astro.build) — static site generation |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) + inline styles |
| **Fonts** | Cabinet Grotesk (body), Clash Display (headings) via Fontshare |
| **Deployment** | [Cloudflare Workers](https://workers.cloudflare.com) with static assets |
| **Email API** | [Resend](https://resend.com) for contact form delivery |
| **Runtime** | Node.js ≥ 22, npm |

---

## Features

### UI / UX
- **Dark mesh gradient theme** — layered radial gradients with aurora blob animations across all sections
- **Yellow/Green color palette** — `#FACC15` (yellow), `#4ADE80` (green), `#A3E635` (lime)
- **Sticky glass navbar** — hidden on load, slides in with dark frosted-glass effect after scrolling 80px; active section highlighted
- **Text scramble effect** — hero name "SAURABH" glitches through random characters on page load
- **Scroll reveal animations** — `.reveal` class + IntersectionObserver for staggered fade+slide-in
- **Animated counter stats** — numbers count up when scrolled into view
- **3D card tilt** — project cards tilt on mouse move with glow shadow
- **Typewriter role** — cycling through AI/ML Engineer, GenAI Architect, etc.
- **Keyword marquee strips** — horizontally scrolling tech keyword banners between sections
- **Scroll progress bar** — fixed top bar showing page read progress
- **Terminal-style skills** — Skills section rendered as macOS terminal windows with monospace font

### Sections (9 total)
01 About → 02 Experience → 03 Skills → 04 Projects → 05 Achievements → 06 Education → 07 Certifications → 08 Consulting → 09 Contact

### Backend
- Serverless contact form via Cloudflare Worker (`/api/contact`)
- Email delivery via Resend API
- Input validation, XSS sanitisation, CORS headers

---

## Project Structure

```
personal-portfolio/
├── frontend/                    # Main Astro application
│   ├── src/
│   │   ├── components/          # One .astro file per section
│   │   │   ├── Nav.astro        # Sticky glass navbar
│   │   │   ├── Hero.astro       # Hero with scramble effect + typewriter
│   │   │   ├── Marquee.astro    # Scrolling keyword ticker strip
│   │   │   ├── About.astro      # About Me with stats counters
│   │   │   ├── Experience.astro # Work history timeline
│   │   │   ├── Skills.astro     # Terminal-style skill cards
│   │   │   ├── Projects.astro   # Featured projects with 3D tilt cards
│   │   │   ├── Achievements.astro # Impact metrics + achievement cards
│   │   │   ├── Education.astro  # Education cards
│   │   │   ├── Certifications.astro # Certifications grid
│   │   │   ├── Consulting.astro # Consulting & Mentorship services
│   │   │   └── Contact.astro    # Contact form (calls /api/contact)
│   │   ├── layouts/
│   │   │   └── Layout.astro     # Base HTML layout
│   │   ├── pages/
│   │   │   └── index.astro      # Root page — imports all sections
│   │   └── styles/
│   │       └── global.css       # Tailwind imports + custom CSS classes
│   ├── public/
│   │   ├── profile.jpg          # Profile photo
│   │   ├── cv.pdf               # Downloadable CV (add manually)
│   │   ├── favicon.svg
│   │   └── favicon.ico
│   ├── functions/
│   │   └── api/
│   │       └── contact.js       # Legacy Pages Functions handler (unused)
│   ├── worker.js                # Cloudflare Worker entry point
│   │                            # Routes /api/contact + serves static assets
│   ├── wrangler.toml            # Cloudflare Workers config
│   ├── astro.config.mjs         # Astro config (Tailwind vite plugin)
│   ├── package.json
│   └── .dev.vars                # Local secrets (gitignored)
├── .gitignore
└── README.md
```

---

## Sections

| # | Section | Description |
|---|---|---|
| 01 | **About Me** | Identity card, animated stat counters, bio, trait cards, current work |
| 02 | **Experience** | Work history at Fractal Analytics, Philips, previous roles |
| 03 | **Skills & Stack** | 4 terminal-window cards: GenAI, ML, Backend, Cloud/DevOps |
| 04 | **Featured Projects** | LiveKit Voice AI, Medicare Extraction, Requirements Agent, Agentic Framework |
| 05 | **Achievements** | Impact metrics strip + 6 achievement highlight cards |
| 06 | **Education** | B.Tech Computer Science |
| 07 | **Certifications** | Fractal GenAI, PG Programme, ML, LinkedIn certifications |
| 08 | **Consulting & Mentorship** | AI/ML Consulting, Career Guidance, Skills Training service cards |
| 09 | **Contact** | Contact form → email via Resend API |

---

## Local Development

### Prerequisites

- Node.js ≥ 22
- npm

### Setup

```bash
# Clone the repo
git clone https://github.com/saurabhgupta18891/personal-portfolio.git
cd personal-portfolio/frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

The site runs at **http://localhost:4321**.

### Build

```bash
npm run build        # Outputs to frontend/dist/
npm run preview      # Preview the built site locally
```

---

## Environment Variables

### Local development

Create `frontend/.dev.vars` (this file is gitignored — never commit it):

```
RESEND_API_KEY=your_resend_api_key_here
```

Get a free API key from [resend.com](https://resend.com).

### Production (Cloudflare)

Add the environment variable in your Cloudflare dashboard:

1. Cloudflare Dashboard → Workers & Pages → `personal-portfolio`
2. **Settings** → **Environment variables**
3. Add: `RESEND_API_KEY` = your Resend API key
4. Redeploy to apply

---

## Deployment

The site deploys automatically to **Cloudflare Workers** on every push to `master` via GitHub integration.

### Cloudflare build settings

| Field | Value |
|---|---|
| Root directory | `frontend` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Deploy command | `npx wrangler deploy` |

### How it works

1. GitHub push triggers Cloudflare build
2. `npm run build` compiles Astro → static files in `dist/`
3. `npx wrangler deploy` reads `wrangler.toml`:
   - Uploads all files in `dist/` as static assets
   - Deploys `worker.js` as the Worker entry point
4. Requests to `/api/contact` are handled by the Worker
5. All other requests are served from the static assets

### Manual deploy (CLI)

```bash
cd frontend
npx wrangler deploy
```

Requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` env vars, or `wrangler login`.

---

## Contact Form Backend

The contact form is handled by a **Cloudflare Worker** at `/api/contact`.

### File: `frontend/worker.js`

```
POST /api/contact
Content-Type: application/json

{ "name": "...", "email": "...", "message": "..." }
```

**Flow:**
1. Validates name, email (regex), message (min 10 chars)
2. Calls [Resend API](https://resend.com/docs) with an HTML email
3. Email is sent `from: onboarding@resend.dev` (Resend free tier sender)
4. `reply_to` is set to the sender's email so you can reply directly
5. Delivered to `saurabh.gupta18891@gmail.com`

**Error responses:** 400 (bad JSON), 422 (validation), 500 (no API key), 502 (Resend failure)

### Updating the recipient email

Edit `frontend/worker.js`, line with `to: ['saurabh.gupta18891@gmail.com']`.

### Using a custom sender domain

By default, Resend's free tier only allows sending `from: onboarding@resend.dev`. To send from your own domain (e.g. `noreply@saurabhgupta.com`), add and verify your domain in the [Resend dashboard](https://resend.com/domains).

---

## Design System

### Color palette

| Token | Hex | Usage |
|---|---|---|
| Yellow | `#FACC15` | Accents, highlights, alternate cards |
| Green | `#4ADE80` | Primary accent, CTAs, active states |
| Lime | `#A3E635` | Tertiary accent |
| Mint | `#86EFAC` | Quaternary accent |
| Body bg | `#07071a` | Page background |

### Key CSS classes (`global.css`)

| Class | Effect |
|---|---|
| `.gradient-text` | Yellow→Green gradient text fill |
| `.glass-dark` | Dark glassmorphism card (`rgba(255,255,255,0.07)` + blur) |
| `.mesh-dark` | Dark green mesh gradient background |
| `.mesh-purple` | Dark yellow/green mesh background (Skills section) |
| `.mesh-contact` | Contact section gradient |
| `.blob` | Animated aurora blob (blurred circle, `animation: aurora`) |
| `.grid-lines` | Subtle grid line overlay |
| `.noise` | SVG noise texture overlay via `::after` |
| `.section-num` | Large outline section number (green tinted) |
| `.reveal` | Scroll-reveal: `opacity:0` → `opacity:1` on intersection |
| `.btn-primary` | Yellow→Green gradient button |
| `.btn-outline` | Dark glass outline button |

### Typography

- **Headings:** Clash Display (700/600 weight), `letter-spacing: -0.03em`
- **Body:** Cabinet Grotesk (400/500/700/800)
- **Terminal:** `font-family: monospace` (Skills section)

---

## Adding a CV

Place your CV PDF at `frontend/public/cv.pdf`. The "Download CV" button in the Hero and navbar will automatically link to it.

---

## Customisation

### Updating personal info
All personal data is hardcoded in the respective `.astro` component files in `frontend/src/components/`. Each component is self-contained — edit the data arrays at the top of each file.

### Adding a new section
1. Create `frontend/src/components/NewSection.astro`
2. Import and add it in `frontend/src/pages/index.astro`
3. Optionally add a nav link in `frontend/src/components/Nav.astro`

---

## License

Personal portfolio — all rights reserved. Code structure and design may be referenced for learning, but content (name, experience, projects) belongs to Saurabh Gupta.
