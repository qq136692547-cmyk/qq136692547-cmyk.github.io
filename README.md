# qq136692547-cmyk.github.io

[![GeoScore](https://geoscore.help/badge/dengli.cyou.svg)](https://geoscore.help/)

Zero-dependency static **Open-Source Hub** showcasing all 12 source-available projects by **L.D. Studio** ([qq136692547-cmyk](https://github.com/qq136692547-cmyk))—featuring **[antigravity-aistudio](https://github.com/qq136692547-cmyk/antigravity-aistudio) v0.2.3** (Apache 2.0), **[antigravity-flow](https://github.com/qq136692547-cmyk/antigravity-flow) v0.3.4** (Nano Banana 3), **[geo-score](https://github.com/qq136692547-cmyk/geo-score) v1.9**, **[QuickNote](https://anan.lat/)** (`https://anan.lat/`), and **[bookmark-health-master](https://bhm.geoscore.help/) v2.2.0** (`https://bhm.geoscore.help/`)—plus the zero-backend **[Nano Banana 3 Workbench](https://dengli.cyou/nano-banana-3)**, the **[Engineering Blog](https://dengli.cyou/blog/)** (`/feed.xml`), and the 6 closed-source commercial Agent Skills at **[L.D. Studio｜AI Skill 工坊](https://skillpay.alipay.com/public/ldstudio)** on Alipay SkillPay.

Live URL: [https://dengli.cyou/](https://dengli.cyou/) (Cloudflare Pages primary; GitHub Pages mirror at [https://qq136692547-cmyk.github.io/](https://qq136692547-cmyk.github.io/))

## Architecture Highlights

- **Zero Runtime Dependencies**: Pure semantic HTML5 (9 canonical pages + custom root `404.html`: `index.html`, `nano-banana-3.html`, `blog/*.html`, `about.html`, `privacy.html`, `terms.html`, `404.html` with contextual cross-page linking and verified Google for Education certification), modern CSS (`styles.css`), and vanilla ES2022 JavaScript (`app.js`, `nb3-workbench.js`).
- **Nano Banana 3 Workbench & Engineering Blog**: Client-side `gemini-nano-banana-3` prompt/code generator (`svg_layering`, 3–6 layer split, RGBA cutout, Brand HEX), 1K–8K Standard/Batch token calculator, DOMParser-sanitized live SVG layer inspector (`/nano-banana-3`), plus bilingual technical benchmarks (`/blog/`, including the Cloud-to-Local AI Coding Workflow Benchmarks, Nano Banana 3 Guide, and GeoScore 53 → 100 Case Study) and RSS 2.0 syndication (`/feed.xml`).
- **Swiss Precision Light + Flat Charcoal Dark UI**: Uses `<meta name="color-scheme" content="light dark">` with an inline anti-flash script, CSS `light-dark(...)` tokens (`#F8F9FA` / `#FFFFFF` / `#1D4ED8` light; `#0F1115` / `#16191F` / `#60A5FA` dark), `2px/4px/8px` radius scale, `tabular-nums`, system-preference tracking, and cross-tab `storage` synchronization.
- **Self-Hosted Variable Fonts & Localized WebP Assets**: Serves 3 deduplicated Latin variable `.woff2` fonts (`Plus Jakarta Sans`, `Geist`, `JetBrains Mono`, ~86 KB total) and localized `.webp` hero and SkillPay visuals directly from `assets/`, keeping all UI renders 100% same-origin.
- **Restrained GPU Micro-Motion**: Cross-document `@view-transition`, pure CSS `2px` scroll progress bar (`animation-timeline: scroll(root block)`), `opacity: 0.35 -> 1` section reveals, hardware-accelerated sliding `.filter-indicator` (`transform: translateX() scaleX()`), `:active` press scale, and full `@media (prefers-reduced-motion: reduce)` overrides.
- **Automatic & Manual Bilingual UI (`中文 / EN`)**: Detects visitor language via `?lang=zh|en` query parameter, `localStorage("site-lang")`, and `navigator.language` before first paint, includes a header toggle button, cross-tab `storage` sync, and full EN/ZH coverage across all 12 project cards, 6 SkillPay cards, comparison matrix, case study, quickstart, FAQ, and trust pages.
- **GEO & AI Discovery Endpoints**: Ships **28 explicit** AI crawler allow rules in `robots.txt` (covering 18 international + 10 Chinese AI crawlers, including `Bytespider` and `PetalBot`), `sitemap.xml`, `/llms.txt`, `/.well-known/ai.txt`, `/ai/summary.json`, `/ai/faq.json`, dedicated trust pages (`about.html`, `privacy.html`, `terms.html`), and 6 standalone top-level JSON-LD blocks (`Organization`, `WebSite`, `Person`, `Article`, `FAQPage`, `HowTo`).
- **Hardened CSP**: Enforces hash-based `<meta http-equiv="Content-Security-Policy">` allowing only same-origin assets (`img-src 'self' data:;`, `font-src 'self'`), the deterministic head anti-flash script SHA-256 hash, and `connect-src 'self' https://api.github.com`.
- **Modern CSS Layout & Accessible Filtering**: CSS `subgrid` row alignment across project cards, `@container` inline-size queries on cards and responsive comparison table, stretched-link hit targets, horizontal category strip (`aria-pressed`), and `aria-live="polite"` result announcements.
- **Silent GitHub Star Sync**: Client-side `GET` fetch against the GitHub Users Repos API (`https://api.github.com`) with a 10-minute `sessionStorage` cache and silent fallback to verified static counts.

## Local Preview

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/` (or `?lang=zh` / `?lang=en`) in your browser.
