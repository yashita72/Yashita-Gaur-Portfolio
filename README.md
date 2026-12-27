# Yashita Gaur — Portfolio

A responsive developer portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React. The site includes dual-track project marquees, a filterable project index, experience and stack sections, and a copy-email contact action.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run lint
npm run build
```

## Deploy to Vercel

Import this repository into [Vercel](https://vercel.com/new). Vercel detects the Next.js framework and uses the included `build` script; no additional deployment configuration or environment variables are required.

Portfolio content, project details, social links, and the contact email are maintained in `src/components/portfolio.tsx`. Global colors, responsive layouts, and motion preferences are in `src/app/globals.css`.

Add the portrait image at `public/images/yashita-hero.jpg` to replace the hero's CSS silhouette placeholder. Project screenshots are loaded from `public/projects/applyos.png`, `dev-sentinels.png`, `facevision.png`, `nifty100.png`, `spaceedge.png`, and `neetcode.png`; missing screenshots display a dark glass placeholder until the image is added. Project repository and demo links are configured alongside the project data in `src/components/portfolio.tsx`.
