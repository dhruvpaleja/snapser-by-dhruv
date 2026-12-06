# Snapser, server-rendered (concept)
Unsolicited concept by Dhruv Paleja, not affiliated with Snapser.

Live: https://snapser-by-dhruv.chindhru.workers.dev

snapser.com is a Next.js static export whose exported HTML has an empty `#__next`. GPTBot, ClaudeBot and PerplexityBot get about 6.7 KB of script tags with no title and no words on every route checked (/, /brand-facts, /product, /pricing, /compare/snapser-vs-playfab, /guides/best-game-backend-platforms-2026; 6 Dec 2026).

This page is Snapser's homepage content in their design system (Roboto, #06080c, #00d1ff), built with Vite, React, Tailwind 4, framer-motion and lenis, and **prerendered at build time** (`prerender.mjs` renders the React tree to HTML, then the client hydrates it). Fetch it with any crawler user agent and you get the full text.

- Hero: a loop of Snapser's five steps (cluster, Snaps, BYOSnap, deploy, SDK).
- Crawler view: pick a bot and a route to see what snapser.com returns, next to this page's own HTML counted live in the browser.
- The likely fix in `_app`, a CI check, and two sitemap issues (31 of 38 URLs with a double slash; the llms.txt pages missing).

```
cd site && npm install && npm run build
```

Copy, logos, game images and the globe come from snapser.com and belong to Snapser and their customers.
