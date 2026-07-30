# Virtue & Grace — Launch Guide

This is a ready-to-run Vite + React project containing the full Virtue & Grace site.

## 1. Run it locally

You'll need [Node.js](https://nodejs.org) (v18 or newer) installed.

```bash
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`) to preview the site in your browser. Any edits you make to `src/App.jsx` will hot-reload instantly.

## 2. Build for production

```bash
npm run build
```

This creates a `dist/` folder with the optimized, production-ready static site (HTML, CSS, JS bundled and minified).

## 3. Deploy it

The easiest paths, roughly in order of simplicity:

### Vercel (recommended, free tier available)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click "New Project," and import the repo.
3. Vercel auto-detects Vite — just click Deploy. You'll get a live URL in about a minute.

### Netlify (also free tier available)
1. Push this folder to GitHub, or drag-and-drop the `dist/` folder (after running `npm run build`) directly onto [app.netlify.com/drop](https://app.netlify.com/drop).
2. If connecting via GitHub: build command `npm run build`, publish directory `dist`.

### Any static host (GitHub Pages, Cloudflare Pages, S3, your own server)
Run `npm run build`, then upload the contents of the `dist/` folder anywhere that serves static files.

## 4. Before you go live — things to know

This build is a **front-end foundation**, not a full ecommerce backend. Before launching for real customers, you'll want to:

- **Connect a real backend or platform** for checkout, payments, and inventory (e.g. Shopify, or a custom cart/payment API — the code was built with a clean structure to make this straightforward to wire in later).
- **Replace the placeholder "linen" photography blocks** with real product and lifestyle photography.
- **Persist cart/wishlist state.** Right now it resets on page refresh (in-memory React state only) — you'll want to add `localStorage` or a backend-synced cart once this is running as a real website outside of this chat.
- **Buy and connect a custom domain** (e.g. virtueandgrace.com) through your host of choice — Vercel and Netlify both make this simple.
- **Set up analytics and SEO basics** — the pages already have descriptive `<title>` and meta description tags to build on.

## File structure

```
virtue-and-grace/
├── index.html          ← HTML shell, loads the app
├── package.json         ← dependencies + scripts
├── vite.config.js       ← build tool config
├── src/
│   ├── main.jsx          ← mounts App into the page
│   └── App.jsx            ← the entire site (all pages, styles, logic)
└── README.md            ← this file
```
