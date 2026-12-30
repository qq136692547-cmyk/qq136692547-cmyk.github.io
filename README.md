# L.D. Studio Open-Source Hub (`dengli.cyou`)

Zero-dependency static hub and cross-platform portfolio maintained by **L.D. Studio** (`qq136692547-cmyk`), built with native CSS `light-dark()`, self-hosted variable `.woff2` fonts, strict SHA-256 CSP (`img-src 'self' data:`), and zero tracking telemetry.

## Live Site Structure

- `/` — **15 open-source repositories** (MIT / Apache-2.0) and **14 live Alipay SkillPay commercial Agent Skills** (balanced `3 + 8 + 3` grid)
- `/apps` — **9 live web tools**, **6 HarmonyOS products (7 AGC releases)**, **QuickNote v0.2.5 Windows desktop**, **3 Chrome MV3 extensions** (`v1.9.1`, `v2.2.1`, `v1.0.1`), **1 WeChat mini-program** (`v1.0.3` live; `v1.0.6` approved awaiting release), **5 Xiaohongshu mini-tools (6 live V1.0.0 releases)**, **15 WorkBuddy live assets (9 skills + 6 experts)**, and **2 standalone Gumroad kits**
- `/works` — **2 npm / MCP packages**, **2 Zenodo DataCite DOIs**, **3 open dataset/prompt MIT repos**, and **5 official YouTube MVs & Shorts** (`TsubasaNeko Music`)
- `/nano-banana-3` — Zero-backend Nano Banana 3 layered SVG prompt builder, 1K-8K token calculator & sanitized inspector
- `/blog/` — Engineering blog and benchmarks (RSS 2.0 at `/feed.xml`, 6 items)
- `/about`, `/privacy`, `/terms`, `404.html` — Trust profile (with Google for Education Gemini Certified University Student credential), zero-telemetry policies, and root 404 handler

## AI Discovery & Crawler Policy

- `robots.txt`: **28 explicit crawler directives** (international + Chinese AI bots)
- Machine-readable endpoints: `/llms.txt` (`<200` lines), `/.well-known/ai.txt`, `/ai/summary.json`, `/ai/faq.json`, `/sitemap.xml`, `/feed.xml`
- Clean extensionless internal URLs across all pages (zero `.html` internal links)
- Page-scoped bilingual dictionaries (`app.js`, `apps-i18n.js`, `works-i18n.js`) loaded before `app.js` with strict EN/ZH symmetry and zero Han characters in static EN HTML
