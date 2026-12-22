# Personal Portfolio — Design, Development & Testing Plan

---

## Tech Stack

| Layer      | Technology                        | Hosting              |
|------------|-----------------------------------|----------------------|
| Frontend   | Astro + Tailwind CSS (Node.js)    | Cloudflare Pages (free) |
| Backend    | FastAPI (Python)                  | Cloudflare Workers (Python) or Railway free tier |
| Database   | Cloudflare D1 (SQLite at edge)    | Cloudflare free tier |
| Assets     | Cloudflare R2 / local             | Cloudflare free tier |

**Why Astro?**
- Outputs static HTML by default → blazing fast, Cloudflare Pages deploys it free
- Node.js-based, supports React/Vue/Svelte components inside
- Perfect for portfolio/content sites
- Zero JS shipped unless explicitly added

**Why FastAPI?**
- Modern Python async framework
- Auto-generates API docs (Swagger UI)
- Lightweight — fits Cloudflare Workers Python runtime

---

## Phase 1 — Design

### 1.1 Brand Identity
- [ ] Choose personal color palette (primary, accent, neutral, dark/light mode)
- [ ] Pick typography: 1 heading font + 1 body font (Google Fonts)
- [ ] Define design tokens (spacing, border-radius, shadow scale)
- [ ] Create logo / monogram (initials: SG)

### 1.2 Information Architecture
Sections to include:
- **Hero** — name, tagline, CTA (Download CV / Contact Me)
- **About** — bio, photo, skills overview
- **Experience** — timeline of work history
- **Skills** — tech stack with icons/progress indicators
- **Projects** — cards with title, description, stack, live/repo links
- **Certifications** — badges and credentials
- **Blog** (optional) — articles / notes
- **Contact** — form (name, email, message) + social links

### 1.3 Wireframes
- [ ] Mobile-first wireframe for each section
- [ ] Desktop layout wireframe
- [ ] Navigation: sticky top nav + mobile hamburger menu
- [ ] Dark mode / light mode toggle

### 1.4 Design Tools
- Figma (free) — for high-fidelity mockups
- Coolors.co — for color palette generation
- Fonts.google.com — typography selection

### 1.5 Design Deliverables
- [ ] Complete Figma design file (mobile + desktop)
- [ ] Component library (buttons, cards, badges, timeline items)
- [ ] Asset exports (icons, profile photo, project screenshots)

---

## Phase 2 — Development

### 2.1 Project Setup
```
personal-portfolio/
├── frontend/          ← Astro + Tailwind
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── layouts/
│   │   └── styles/
│   ├── public/
│   ├── astro.config.mjs
│   └── package.json
├── backend/           ← FastAPI (Python)
│   ├── app/
│   │   ├── main.py
│   │   ├── routes/
│   │   ├── models/
│   │   └── services/
│   ├── requirements.txt
│   └── wrangler.toml  ← Cloudflare Workers config
└── PLAN.md
```

### 2.2 Frontend Development (Astro + Tailwind)

#### Sprint 1 — Foundation (Week 1)
- [ ] `npm create astro@latest` — initialise project
- [ ] Install and configure Tailwind CSS
- [ ] Set up dark/light mode (Tailwind `darkMode: 'class'`)
- [ ] Create base layout with SEO meta tags
- [ ] Implement sticky navigation + mobile hamburger menu
- [ ] Deploy skeleton to Cloudflare Pages (CI from GitHub)

#### Sprint 2 — Core Sections (Week 2)
- [ ] Hero section — animated headline, CTA buttons, profile photo
- [ ] About section — bio paragraph, skills chips
- [ ] Experience section — vertical timeline component
- [ ] Skills section — icon grid with categories

#### Sprint 3 — Portfolio & Contact (Week 3)
- [ ] Projects section — filterable card grid (by tech stack)
- [ ] Certifications section — badge cards
- [ ] Contact section — form wired to backend API
- [ ] Footer — social links (GitHub, LinkedIn, Twitter/X)

#### Sprint 4 — Polish (Week 4)
- [ ] Page transitions and scroll animations (Intersection Observer)
- [ ] Optimize images (Astro's built-in image optimization)
- [ ] Add Open Graph / Twitter Card meta tags
- [ ] Implement CV download button (PDF asset)
- [ ] Accessibility audit (ARIA labels, keyboard navigation, contrast)

### 2.3 Backend Development (FastAPI / Python)

#### Endpoints
| Method | Route            | Description                    |
|--------|------------------|--------------------------------|
| POST   | /api/contact     | Contact form submission        |
| GET    | /api/projects    | Fetch projects data (JSON)     |
| GET    | /api/skills      | Fetch skills data              |
| GET    | /health          | Health check                   |

#### Tasks
- [ ] Set up FastAPI project with virtual environment
- [ ] `POST /api/contact` — validate form, send email via SendGrid/Resend free tier
- [ ] Add CORS middleware (allow Cloudflare Pages domain)
- [ ] Add rate limiting on contact endpoint (prevent spam)
- [ ] Environment variables management (`.env` + Cloudflare secrets)
- [ ] Deploy to Cloudflare Workers (Python) or Railway free tier

### 2.4 Cloudflare Deployment Setup
- [ ] Connect GitHub repo to Cloudflare Pages (auto-deploy on push)
- [ ] Set build command: `npm run build` (output: `dist/`)
- [ ] Configure custom domain (if available)
- [ ] Set environment variables in Cloudflare dashboard
- [ ] Enable Cloudflare Analytics (free)

---

## Phase 3 — Testing

### 3.1 Unit Tests

**Frontend (Vitest)**
- [ ] Component rendering tests (Hero, ProjectCard, ContactForm)
- [ ] Dark mode toggle logic
- [ ] Form validation logic

**Backend (Pytest)**
- [ ] Contact form endpoint — valid/invalid inputs
- [ ] Email service mock tests
- [ ] Rate limiting tests

### 3.2 Integration Tests
- [ ] Contact form → API → email delivery (staging environment)
- [ ] Projects data API → frontend rendering
- [ ] Environment variables loading correctly on Cloudflare

### 3.3 End-to-End Tests (Playwright)
- [ ] Full page load — all sections visible
- [ ] Navigation links scroll to correct section
- [ ] Contact form submission — success and error states
- [ ] Dark/light mode toggle persists on reload
- [ ] Mobile menu opens/closes correctly

### 3.4 Performance Testing
- [ ] Lighthouse score targets: Performance ≥ 95, Accessibility ≥ 95, SEO ≥ 95
- [ ] Core Web Vitals: LCP < 2.5s, CLS < 0.1, FID < 100ms
- [ ] Test on slow 3G (Chrome DevTools throttling)
- [ ] Image optimization verification

### 3.5 Cross-Browser & Responsive Testing
| Browser       | Desktop | Tablet | Mobile |
|---------------|---------|--------|--------|
| Chrome        | ✓       | ✓      | ✓      |
| Firefox       | ✓       | ✓      | ✓      |
| Safari        | ✓       | ✓      | ✓      |
| Edge          | ✓       | -      | -      |

Breakpoints: 320px, 768px, 1024px, 1440px

### 3.6 Security Testing
- [ ] Contact form — XSS and injection prevention
- [ ] API rate limiting verified
- [ ] No secrets exposed in frontend bundle
- [ ] HTTPS enforced (Cloudflare handles this automatically)

---

## Timeline Overview

| Week | Phase          | Milestone                                   |
|------|----------------|---------------------------------------------|
| 1    | Design         | Figma mockups complete, Astro scaffold live |
| 2    | Dev — Frontend | Hero, About, Experience, Skills done        |
| 3    | Dev — Full     | Projects, Contact, Backend API live         |
| 4    | Polish + Tests | Animations, accessibility, all tests pass  |
| 5    | Launch         | Custom domain, analytics, CV upload         |

---

## Tools & Services (All Free Tier)

| Purpose          | Tool                        |
|------------------|-----------------------------|
| Design           | Figma                       |
| Frontend build   | Astro + Tailwind CSS        |
| Backend          | FastAPI (Python)            |
| Hosting          | Cloudflare Pages + Workers  |
| Email service    | Resend (3,000 emails/month free) |
| Analytics        | Cloudflare Web Analytics    |
| CI/CD            | GitHub Actions + Cloudflare Pages auto-deploy |
| Testing E2E      | Playwright                  |
| Testing unit     | Vitest (frontend) + Pytest (backend) |
