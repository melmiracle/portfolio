# Emil M. Betana — Portfolio

Personal portfolio website built with Next.js 16, Tailwind CSS v4, and Framer Motion.

## Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4**
- **Framer Motion** — page animations
- **Lucide React** — icons
- **TypeScript**

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx       # Root layout + SEO metadata
│   ├── page.tsx         # Main page (assembles all sections)
│   └── globals.css      # Global styles
├── components/
│   ├── Navbar.tsx       # Responsive nav + dark/light toggle
│   ├── Hero.tsx         # Landing section
│   ├── About.tsx        # Bio + animated skill bars
│   ├── Resume.tsx       # Timeline experience + education
│   ├── Projects.tsx     # Project cards
│   ├── Services.tsx     # Services grid
│   ├── Contact.tsx      # Contact form + social links
│   ├── Footer.tsx       # Footer
│   └── SocialIcons.tsx  # GitHub + LinkedIn SVG icons
├── data/
│   └── portfolio.json   # ← Edit this to update all content
└── public/
    └── EMIL RESUME 2026.pdf
```

## Customize

All content lives in `data/portfolio.json`. Edit that file to update your name, skills, projects, services, etc. — no need to touch component code.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

### Option 1 — Vercel CLI (fastest)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Next.js.

### Option 2 — GitHub + Vercel Dashboard

1. Push this folder to a GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "initial portfolio"
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Leave all settings default → click **Deploy**

Your site will be live at `https://your-project.vercel.app` in ~1 minute.
