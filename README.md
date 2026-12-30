# Northfield Academy — Reusable Independent School Website Template

A refined, mobile-first, multi-page React website template designed to be customized and deployed for independent schools in Kenya (supporting **CBC/CBE**, **Cambridge**, or custom/dual-track curricula).

> **Demo Notice:** *Northfield Academy* is a fictional demonstration school. All addresses, phone numbers, emails, dates, testimonials, and profiles are placeholders ready to be replaced before launching a real school site.

---

## Tech Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Framework** | React 19 | Component-driven UI architecture |
| **Language** | TypeScript | Strict typing across config, data, and components |
| **Build Tool** | Vite 8 | Fast HMR dev server and optimized production bundles |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) | Utility-first styling with CSS custom-property theme tokens |
| **Routing** | React Router v7 | Multi-page SPA navigation with deep-link support |
| **Icons** | Lucide React | Crisp, consistent UI iconography |
| **Typography** | Google Fonts (`Cormorant Garamond` + `DM Sans`) | Editorial serif headings paired with clean readable sans-serif body |
| **Linting** | Oxlint | Fast linting |
| **Hosting** | Vercel (`vercel.json` included) | SPA rewrites, security headers, and asset caching |

---

## Pages & Features

- **Home** (`/`) — Full-bleed editorial hero, split school introduction, interactive 3-pillar Educational Approach switcher, staggered Educational Levels showcase, dark forest Student Life collage, pull-quote Community testimonials, Admissions CTA banner, and asymmetrical News & Events feed.
- **About** (`/about`) — Headteacher welcome letter, Vision & Mission, Core Values, School History timeline, Leadership directory, and Campus Facilities.
- **Academics** (`/academics`) — Configurable curriculum switcher (CBC/CBE, Cambridge, Dual/Other), alternating stage deep-dives, Teaching/STEM support, and co-curricular links.
- **Admissions** (`/admissions`) — 5-step admissions journey, editable requirements checklist, validated visit enquiry form (demo validation mode — does not fake submissions), and FAQ accordions.
- **Student Life** (`/student-life`) — Sports, Arts, Clubs & Service, Student Leadership, and a filterable photo gallery with a keyboard- and swipe-enabled Lightbox.
- **News & Events** (`/news` & `/news/:slug`) — URL-synced category filtering and full editorial article layouts.
- **Contact & Privacy** (`/contact` & `/privacy`) — Direct phone/email links, WhatsApp enquiry button, validated contact form, Google Maps embed placeholder, and a draft privacy policy placeholder.

---

## Running Locally

### Prerequisites
- **Node.js** `>= 20` (tested on Node `v24.12.0`)
- **npm** `>= 10`

### Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server (HMR)
npm run dev

# 3. Type-check without emitting files
npm run typecheck

# 4. Run linter
npm run lint

# 5. Build for production (outputs to dist/)
npm run build

# 6. Preview the production build locally
npm run preview
```

---

## Project Structure

```text
northfield-academy/
├── public/
│   └── images/              # Replace with approved school photography
├── src/
│   ├── config/
│   │   └── schoolConfig.ts  # Single source of truth (brand, colors, contact, curricula, integrations)
│   ├── data/                # Editable copy separated from UI components
│   │   ├── homeData.ts
│   │   ├── aboutData.ts
│   │   ├── academicsData.ts
│   │   ├── admissionsData.ts
│   │   ├── studentLifeData.ts
│   │   └── newsData.ts
│   ├── components/
│   │   ├── forms/EnquiryForm.tsx
│   │   ├── layout/ (Navbar, Footer, SiteLayout)
│   │   └── ui/ (Accordion, Button, Lightbox, PageHero, Reveal, SchoolCrest, SectionHeading)
│   ├── pages/               # Home, About, Academics, Admissions, StudentLife, News, Article, Contact, Privacy, NotFound
│   ├── App.tsx              # Router & theme injection
│   ├── index.css            # Tailwind v4 setup & design tokens
│   └── main.tsx
├── CUSTOMIZATION.md         # Detailed client adaptation guide
├── vercel.json              # Vercel SPA rewrites, caching, and security headers
├── index.html
├── package.json
└── vite.config.ts
```

---

## Customizing for a New School Client

See **[CUSTOMIZATION.md](./CUSTOMIZATION.md)** for the complete guide. In short:

1. Edit **`src/config/schoolConfig.ts`** to update school name, crest (`logoImageUrl`), palette (`colors` including WCAG AA `accentText`), contact details, WhatsApp number, curricula, and educational levels.
2. Replace copy inside **`src/data/`**.
3. Replace sample photos in **`public/images/`** with compressed client photography (`WebP`/`JPEG`, `1400px–1800px` max width for fast Kenyan mobile loads).
4. Set **`integrations.formEndpoint`** (e.g., Formspree, Resend API route, Netlify Forms, or CRM webhook) and **`integrations.mapEmbedUrl`** before launch.
5. Update **`src/pages/PrivacyPage.tsx`** with a privacy notice compliant with the **Kenya Data Protection Act, 2019**.

---

## Deploying to Vercel

This project includes a preconfigured **`vercel.json`** with:
- SPA fallback rewrites so refreshing nested routes like `/admissions` or `/news/:slug` never returns a `404`.
- Long-term caching for `/assets/*` and `/images/*`.
- Baseline security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`).

### Option A: GitHub → Vercel Dashboard (Recommended)
1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Every future push to `main` redeploys automatically.

### Option B: Vercel CLI
```bash
npm install -g vercel
vercel            # Preview deployment
vercel --prod     # Production deployment
```

---

## Storing the Master Template & Distributing Client Versions

To keep this clean *Northfield Academy* version untouched while building customized sites for multiple schools:

### Recommended Approach: GitHub Template Repository
1. Push this clean master version to a **private** GitHub repo (e.g., `school-website-template`).
2. Tag your baseline release:
   ```bash
   git init
   git add .
   git commit -m "chore: baseline Northfield Academy school template v1.0.0"
   git tag -a v1.0.0 -m "Master school template v1.0.0"
   git branch -M main
   git remote add origin https://github.com/<your-username>/school-website-template.git
   git push -u origin main --tags
   ```
3. In GitHub: **Settings → General → Check "Template repository"**.
4. For each new school client, click **"Use this template" → Create a new repository** (e.g., `st-marys-academy-site`).
   - Each client gets a completely isolated repo, clean commit history, its own `schoolConfig.ts`, its own images, and its own Vercel project.
   - Your original `school-website-template` repo stays pristine forever.

### Keeping Client Sites Clean
- Never customize a client directly on `main` of your master template repo.
- Reserve `v1.0.0`, `v1.1.0`, etc. tags on the master repo for reusable bug fixes and design improvements.
- If you want to share a fix from the master repo to an existing client repo later, add it as a second remote (`git remote add template <url>`), fetch, and cherry-pick the specific commit.

---

## Pre-Launch Checklist for Real Schools

- [ ] Replace all fictional copy, dates, leadership profiles, and testimonials.
- [ ] Confirm documented parental/guardian consent for every learner photo and quote.
- [ ] Compress images under `public/images/` for low-data mobile visitors.
- [ ] Connect a real backend endpoint (`integrations.formEndpoint`) and test delivery.
- [ ] Add verified phone, email, WhatsApp number, and Google Maps embed URL.
- [ ] Publish an approved Privacy Policy aligned with the Kenya Data Protection Act, 2019.
- [ ] Remove the "Template Showcase" label in `Navbar.tsx` and the demo notice in `Footer.tsx`.
