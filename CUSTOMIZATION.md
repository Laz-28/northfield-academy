# Customizing the School Website Template

This project is a reusable independent school website template demonstrated using the fictional brand **Northfield Academy**.

## 1. Change School Identity, Brand Colors, Contact & Curriculum

Edit **`src/config/schoolConfig.ts`** — it is the single source of truth for:

- `name`, `shortName`, `tagline`, `foundedLabel`
- `logoImageUrl` — set to e.g. `"/images/school-logo.png"` to replace the built-in SVG shield crest
- `colors` — injected onto `:root` automatically by `applySchoolTheme()` so changing `primary`, `accent`, `accentText` (darker WCAG AA shade for small text on light backgrounds), or `surface` re-themes the entire website including the built-in crest
- `contact` — address, phone number, emails, `whatsappNumber` (digits only, e.g. `"254712345678"`), office hours
- `social` — social media handles & URLs
- `curricula` — keep only the frameworks the school actually offers (Kenyan CBC/CBE, Cambridge, IB, dual-track, etc.)
- `educationalLevels` — adjust grade ranges, age ranges, photos, highlights, and links
- `admissions` — intake label, CTA headline, fee schedule policy note
- `integrations` — backend form endpoint, analytics ID, and Google Maps embed URL

## 2. Replace Content Modules

All copy is separated from layout components under `src/data/`:

- `src/data/homeData.ts` — Educational pillars, school life editorial mosaic, placeholder testimonials, and snapshot placeholders
- `src/data/aboutData.ts` — School history, core values, headteacher message, leadership directory, and facilities
- `src/data/academicsData.ts` — Learning approach details and co-curricular links
- `src/data/admissionsData.ts` — Admissions journey steps, requirements checklist, and FAQs
- `src/data/studentLifeData.ts` — Sports, arts, clubs, student leadership, and photo gallery items
- `src/data/newsData.ts` — News categories and articles

## 3. Replace Photography

Swap the sample images inside `public/images/` with approved, compressed client photography (recommended max width `1400px–1800px` and WebP/JPEG compression so pages load swiftly on Kenyan mobile networks). Always obtain parental/guardian consent before publishing real learner photos or testimonials.

## 4. Connecting Backend Integrations

### Enquiry & Contact Forms (`src/components/forms/EnquiryForm.tsx`)
Currently running in **demo validation mode** (`integrations.formEndpoint: null`): forms validate inputs thoroughly on the client and show a transparent preview instead of claiming an email was sent.

To enable live submissions:
1. Set up a form backend (e.g., Formspree, Netlify Forms, a serverless Resend/Postmark endpoint, or your school CRM API) that accepts a JSON `POST` payload:
   `{ formType: "visit" | "contact", parentName, email, phone, childStage, preferredDate, subject, message }`
2. Set `integrations.formEndpoint` in `src/config/schoolConfig.ts` to that URL.

### Google Maps Embed
Paste the school's Google Maps iframe `src` URL into `integrations.mapEmbedUrl` in `src/config/schoolConfig.ts`.

### Privacy & Compliance
Update `src/pages/PrivacyPage.tsx` with the school's approved Privacy Notice aligned with the Kenya Data Protection Act, 2019.

## 5. Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```
