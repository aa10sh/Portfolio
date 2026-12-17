# Adarsh Singh — Personal Portfolio & Consultancy Website

A 3-page, responsive, animated personal portfolio and technology-services website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Pages

1. **Home (`/`)** — Hero positioning with profile photo, animated systems blueprint visual, featured GitHub case studies (with inline detail modal), core capabilities, early-stage venture vision, and call to action.
2. **About (`/about`)** — Personal background, verified internship & campus leadership timeline, categorized technical skills, interactive 6-step engineering workflow, and resume download.
3. **Services & Contact (`/services`)** — Startup-focused technology services landing page covering Personal Brand Websites, Business & Marketing Websites, Business Management Web & Mobile Applications, industry concepts, 6-step process, validated Project Enquiry Form, and Tea Talk section.

---

## Local Development

### Prerequisites
- Node.js 18+
- npm 9+

### Setup & Run

```bash
cd portfolio
npm install
npm run dev
```

Open `http://localhost:5173`.

### Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Customization

All personal details, social links, timeline items, skills, projects, services, and venture copy live in one central file:

- `src/data/portfolioConfig.ts`

### Updating Your Avatar & Resume
1. **Profile Photo:** Place your image in `public/` (e.g., `public/avatar.jpg`) and set `personal.avatarImage = '/avatar.jpg'` in `src/data/portfolioConfig.ts`.
2. **Resume PDF:** Replace `public/Adarsh_Singh_Resume.pdf` with your latest PDF keeping the same filename (or update `personal.resumePath` in `src/data/portfolioConfig.ts`).

### Enabling Google Sheets + Email Lead Capture (Recommended)
Every Project Enquiry and Tea Talk note can be appended to a Google Sheet (offline-safe in Google Drive) **and** emailed to you automatically.

Follow the 4-step guide in `google-apps-script/SETUP.md`:
1. Create a Google Sheet and paste `google-apps-script/Code.gs` into **Extensions → Apps Script**.
2. Deploy as a **Web app** (`Execute as: Me`, `Who has access: Anyone`).
3. Set `VITE_CONTACT_ENDPOINT` to that Web App URL (or set `VITE_CONTACT_ENDPOINT=/api/contact` + `GOOGLE_SCRIPT_WEBHOOK_URL` on Vercel).
4. If `VITE_CONTACT_ENDPOINT` is left empty, the form validates input and transparently prepares a pre-filled `mailto:` email plus a one-click copyable structured brief.

---

## Deployment

`vercel.json` (Vercel) and `public/_redirects` (Netlify / Render Static Site) are included so multi-page routes (`/about`, `/services`) resolve cleanly on refresh.

- **Build command:** `npm run build`
- **Output directory:** `dist`
