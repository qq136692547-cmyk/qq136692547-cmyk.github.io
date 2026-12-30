(() => {
  "use strict";

  const STORAGE_KEY = "color-scheme";
  const LANG_STORAGE_KEY = "site-lang";
  const GH_CACHE_KEY = "gh_repos_stars_v1";
  const GH_CACHE_TTL_MS = 10 * 60 * 1000;
  const GH_API_URL = "https://api.github.com/users/qq136692547-cmyk/repos?per_page=100";

  const I18N = {
    en: {
      page_title_home: "L.D. Studio | Independent Web Products, Apps & Open Tools",
      meta_desc_home:
        "L.D. Studio: 9 live web products, 6 HarmonyOS apps, QuickNote v0.2.5, 3 Chrome MV3 extensions, 15 open-source repos, 5 XHS tools, and 5 YouTube MVs.",
      page_title_about: "About & Author Profile | L.D. Studio Open-Source Hub",
      meta_desc_about:
        "About L.D. Studio Open-Source Lab: maintainer credentials, engineering principles, test verification standards, and public GitHub contact channels.",
      page_title_privacy: "Privacy Policy | L.D. Studio Open-Source Hub",
      meta_desc_privacy:
        "Privacy Policy for dengli.cyou (L.D. Studio): zero third-party analytics, local-only theme/language preferences, and read-only GitHub star caching.",
      page_title_terms: "Terms of Use | L.D. Studio Open-Source Hub",
      meta_desc_terms:
        "Terms of Use for dengli.cyou (L.D. Studio): open-source MIT/Apache 2.0 scope, commercial SkillPay licensing, crawl rate limits, and vendor disclaimers.",
      page_title_nb3: "Nano Banana 3 SVG & Cost Workbench | L.D. Studio",
      meta_desc_nb3:
        "Free zero-backend Nano Banana 3 workbench: layered SVG & 3-6 layer split prompt builder, 1K-8K Gemini API token calculator, and live SVG layer editor.",
      page_title_blog: "Engineering Blog & Technical Benchmarks | L.D. Studio",
      meta_desc_blog:
        "Engineering blog by L.D. Studio: practical Nano Banana 3 layered SVG guides, Google Flow fail-closed automation, and GeoScore 100/100 case studies.",
      page_title_post_nb3: "Nano Banana 3 Developer & Flow Guide | L.D. Studio",
      meta_desc_post_nb3:
        "Hands-on Nano Banana 3 guide: gemini-nano-banana-3 layered SVGs, 3-6 PNG layer decomposition, 1K-8K token pricing, and Google Flow credit guards.",
      page_title_post_geo: "GeoScore 53 to 100 Hub Case Study | L.D. Studio",
      meta_desc_post_geo:
        "Empirical GeoScore 53 to 100 case study: 28 AI crawler rules, llms.txt indexing, top-level JSON-LD entities, and zero-dependency static hub CSP.",
      page_title_post_c2l: "Cloud-to-Local AI Coding Workflow Benchmarks | L.D. Studio",
      meta_desc_post_c2l:
        "Empirical cloud-to-local AI coding workflow benchmarks: Gemini 4 1M offload, Google Flow credit guards, local SQLite vaults, and GeoScore 100/100 hubs.",
      page_title_not_found: "Page Not Found (404) | L.D. Studio Open-Source Hub",
      meta_desc_not_found:
        "The requested page could not be found on dengli.cyou. Browse L.D. Studio's 15 open-source repos, /apps directory, /works, or engineering blog.",
      lang_toggle_text: "中文",
      lang_toggle_aria: "切换为中文",
      skip_link: "Skip to live sites",
      skip_to_content: "Skip to main content",
      brand_aria: "L.D. Studio Open-Source Hub home",
      brand_subtitle: "Independent Software & Web Studio",
      nav_aria: "Primary navigation",
      nav_sites: "Sites (9)",
      nav_projects: "Open Source",
      nav_apps: "Apps",
      nav_works: "Works",
      apps_crumb: "Apps & Platforms",
      works_crumb: "Research & MVs",
      nav_skillpay: "SkillPay (14)",
      nav_nb3: "NB3",
      nav_blog: "Blog",
      nav_comparison: "Matrix",
      nav_case_study: "Case Study",
      nav_faq: "FAQ",
      nav_support: "Support",
      nav_github: "GitHub",
      nav_home: "Hub Home",
      nav_about: "About",
      nav_privacy: "Privacy",
      nav_terms: "Terms",
      theme_to_dark: "Switch to dark theme",
      theme_to_light: "Switch to light theme",
      hero_status_tag: "INDEPENDENT PRODUCT STUDIO · ZERO TELEMETRY",
      hero_title: 'Independent <span class="hl-pill">Web Products</span>, Native Apps &amp; Open Tools.',
      hero_lead:
        "9 live web products, 6 HarmonyOS apps, QuickNote v0.2.5 desktop, 3 Chrome MV3 extensions, 1 WeChat mini-program, 5 XHS mini-tools, 15 open-source repos, and 5 YouTube MVs.",
      hero_stats_aria: "Studio product summary",
      stat_sites: "Live Web Sites",
      stat_harmony: "HarmonyOS Apps",
      stat_repos: "Open-Source Repos",
      stat_skills: "SkillPay Live Skills",
      stat_tests: "Flagship Unit Tests",
      stat_telemetry: "Tracking Telemetry",
      hero_cta_primary: "Explore 9 Live Sites ↓",
      hero_cta_apps: "Apps & Platforms →",
      hero_cta_works: "Research & MVs",
      hero_cta_skillpay: "L.D. Studio SkillPay (14)",
      hero_cta_secondary: "GitHub Profile →",
      deck_aria: "Featured live web products preview deck",
      deck_switch_aria: "Switch featured website preview",
      deck_tab_geo: "GeoScore",
      deck_tab_qn: "QuickNote",
      deck_tab_ttc: "TTCalc",
      deck_open_geo: "Open GeoScore live site",
      deck_open_qn: "Open QuickNote live site",
      deck_open_ttc: "Open TTCalc live site",
      sites_eyebrow: "FLAGSHIP INDEPENDENT WEBSITES",
      sites_title: "9 Live Web Products in Production",
      sites_lead: "Every domain below returned HTTP 200 on December 30, 2026 with zero login walls required to inspect or test core calculators and docs.",
      sites_all_cta: "Full Web & Privacy Table →",
      sites_live_badge: "Live · 200",
      sites_free_tag: "Free",
      sites_visit: "Visit Live Site →",
      sites_geo_tag: "AI Search · GEO",
      sites_geo_price: "Free + Pro",
      sites_geo_title: "GeoScore — AI Search & Citation Audit Platform",
      sites_geo_desc: "11-dimension, 85-check Generative Engine Optimization scanner auditing AI crawlability, llms.txt, schema, and E-E-A-T. Ships with Chrome MV3 extension v1.9.1, npm CLI & MCP server v1.8.0, and a CC BY 4.0 Zenodo dataset.",
      sites_geo_open: "Open geoscore.help →",
      sites_geo_ext: "Chrome v1.9.1",
      sites_geo_pkg: "npm / MCP v1.8.0",
      sites_geo_m1_k: "Audit Checks",
      sites_geo_m1_v: "11 / 85",
      sites_geo_m2_k: "Chrome MV3",
      sites_geo_m2_v: "v1.9.1",
      sites_geo_m3_k: "npm & MCP",
      sites_geo_m3_v: "v1.8.0",
      sites_geo_alt: "GeoScore live web app showing 11-dimension AI search readiness audit results",
      sites_qn_tag: "Windows Desktop",
      sites_qn_price: "Free / $29 Pro",
      sites_qn_title: "QuickNote — Offline AI Scratchpad",
      sites_qn_desc: "Rust + Tauri v2 local-first encrypted SQLite vault. Latest GitHub release is v0.2.5 (note: anan.lat landing page currently displays v0.2.4).",
      sites_qn_open: "Open anan.lat →",
      sites_qn_rel: "GH v0.2.5",
      sites_qn_alt: "QuickNote landing site showing offline Windows AI scratchpad and encrypted SQLite vault",
      sites_bhm_tag: "Chrome MV3",
      sites_bhm_price: "Free + Pro",
      sites_bhm_title: "Bookmark Health Master",
      sites_bhm_desc: "100% local-first dead-link auditor using Range-GET + Cloudflare DoH. Store ships v2.2.1 (landing page & Zenodo paper cite v2.2.0).",
      sites_bhm_open: "Open Site →",
      sites_bhm_ext: "CWS v2.2.1",
      sites_bhm_alt: "Bookmark Health Master web page showing local dead-link verification sandbox",
      sites_ttc_tag: "E-Commerce",
      sites_ttc_title: "TTCalc",
      sites_ttc_desc: "2026 TikTok Shop fee, FBT fulfillment, and ROAS calculators paired with Chrome extension v1.0.1 and an open MIT dataset.",
      sites_ttc_ext: "CWS v1.0.1",
      sites_ttc_alt: "TTCalc live TikTok Shop fee, FBT fulfillment, and margin calculator",
      sites_akp_tag: "Market Analytics",
      sites_akp_title: "AiKanPan",
      sites_akp_desc: "AI-assisted A-share, HK, and US market daily review web workbench (distinct from the native HarmonyOS AiFuPan app).",
      sites_akp_alt: "AiKanPan market analytics web workbench with index pulse cards and daily review panels",
      sites_fba_tag: "Amazon FBA",
      sites_fba_title: "FBATools",
      sites_fba_desc: "Zero-signup Amazon FBA referral, fulfillment, storage, and FBA-vs-FBM profit comparison calculator suite.",
      sites_fba_alt: "FBATools Amazon FBA fee and profit calculator web app",
      sites_sen_tag: "Studio Ops",
      sites_sen_price: "Free / $19 Pack",
      sites_sen_title: "Footage Retention Sentinel",
      sites_sen_desc: "Track raw-footage retention deadlines, renewal alerts, and client contract clauses (free 3-project tier + $19 clause pack).",
      sites_sen_gen: "Generator",
      sites_sen_alt: "Footage Retention Sentinel web app for video production raw-footage deadlines",
      sites_dev_tag: "Dev Utilities",
      sites_dev_title: "AnAn DevTools",
      sites_dev_desc: "21 zero-login, client-side browser utilities for JSON, JWT, UUID, Base64, regex, and cryptographic hashing.",
      sites_dev_alt: "AnAn DevTools browser-side developer utilities dashboard",
      sites_nb3_tag: "Interactive Tool",
      sites_nb3_title: "Nano Banana 3 Workbench",
      sites_nb3_desc: "Zero-backend layered SVG builder, 3–6 layer split prompt engine, 1K–8K API cost calculator, and DOMParser inspector.",
      sites_nb3_open: "Open Workbench →",
      sites_nb3_alt: "Nano Banana 3 SVG layering prompt builder and API token cost calculator workbench",
      plat_eyebrow: "NATIVE APPS & MINI-PROGRAMS",
      plat_title: "Shipping Beyond the Browser",
      plat_lead: "6 native HarmonyOS apps (7 AppGallery releases), Windows desktop, Chrome MV3 extensions, WeChat, and Xiaohongshu mini-tools.",
      plat_all_cta: "Open /apps Directory (42) →",
      plat_hm_badge: "Huawei AppGallery",
      plat_hm_title: "6 On-Shelf HarmonyOS Apps (7 Store Releases)",
      plat_hm_desc: "Verified releaseState = 0: AiFuPan, Pure2FA (13 markets), DongTaYa (Atomic Service v1.6.1 + App v1.0.0), ShouNaEr Inventory, Daka Self-Discipline, and CiYan Flashcards.",
      plat_desk_t: "Desktop & Chrome MV3",
      plat_desk_d: "QuickNote v0.2.5 (Windows x64) plus GeoScore v1.9.1, BHM v2.2.1 & TTCalc v1.0.1 extensions.",
      plat_xhs_t: "Xiaohongshu Mini-Tools (6 Published)",
      plat_xhs_d: "Bouquet dual pack (Free + ¥5.90 Pro), Coffee Lab, Retro Receipt, AI Citation Checkup & 6998 Crystal Quiz.",
      plat_wx_t: "WeChat Mini-Program",
      plat_wx_d: "Watermark ID Photo Compressor: v1.0.3 currently live (v1.0.6 approved, awaiting manual publish).",
      works_prev_eyebrow: "OPEN DATA · PACKAGES · AI MUSIC",
      works_prev_title: "Research DOIs, npm/MCP & Official YouTube MVs",
      works_prev_desc: "geoscore & geoscore-mcp-server v1.8.0 (Official MCP Registry), 2 DataCite-indexed Zenodo DOIs (CC BY 4.0), 3 MIT dataset/prompt repos, plus 5 official MVs & 5 Shorts by TsubasaNeko Music.",
      works_prev_cta: "Explore /works Directory →",
      works_prev_alt1: "Snow Falls Half a Beat Late official AI music video thumbnail",
      works_prev_alt2: "Evening Breeze Across the Coastline official AI music video thumbnail",
      wb_strip_title: "WorkBuddy Open Platform (15 Published: 9 Skills + 6 Experts)",
      wb_strip_note: "Outfit Flatlay & MoFei Type are cross-listed with Alipay SkillPay (cross-channel distribution, not duplicate software).",
      wb_strip_cta: "View 15 WorkBuddy Assets →",
      gw_apps_kicker: "Live Software Directory",
      gw_apps_title: "Apps & Cross-Platform Releases →",
      gw_apps_meta: "9 Web · 6 HarmonyOS · 1 WeChat · 5 XHS · 15 WorkBuddy · 1 Desktop · 3 Chrome MV3",
      gw_works_kicker: "Open Data & Media",
      gw_works_title: "Packages, DOIs & Music MVs →",
      gw_works_meta: "2 npm / MCP · 2 Zenodo DOIs · 3 Dataset Repos · 5 YouTube MVs + Shorts",
      sp_title: "L.D. Studio — Alipay SkillPay Storefront (14 Live)",
      sp_lead:
        "14 production commercial Agent Skills verified ON_SHELF via Alipay AI Pay public catalog — zero Bun dependency, zero hidden telemetry, compatible with WorkBuddy, Doubao Work, Qwen Office, Cursor, Codex, and Claude Code.",
      sp_store_cta: "Visit SkillPay Storefront (14 Live) →",
      sp_ip_badge: "Commercial IP Notice",
      sp_ip_note:
        "Unlike the 15 open-source repositories above (primarily MIT, with antigravity-aistudio under Apache 2.0), these commercial skills showcase public previews only and are exclusively licensed via Alipay SkillPay.",
      sp_badge_new: "NEW",
      sp_badge_live: "Live on Shelf",
      sp_cta_buy: "Get on SkillPay →",
      sp_cta_trial: "Try Free →",
      sp_c1_alt: "WeChat Article Formatter commercial Agent Skill showcase banner with 12 inline themes",
      sp_c1_price: "Buyout · ¥6.90",
      sp_c1_title: "WeChat Article Formatter · Zero-Tweak Export",
      sp_c1_desc:
        "Turn Markdown or notes into WeChat-ready inline HTML in 30 seconds with 12 original themes, smart CJK spacing guardrails, one-click browser copy shell, and pure Node.js ESM (zero Bun/npm).",
      sp_c2_alt: "Visual Storyboard Director commercial Agent Skill banner for Xiaohongshu and WeChat covers",
      sp_c2_price: "Buyout · ¥39.90",
      sp_c2_title: "Visual Storyboard Director · XHS & WeChat",
      sp_c2_desc:
        "Backend-agnostic storyboard & prompt director tuned for Nano Banana 3 CJK typography, Xiaohongshu 3:4 carousels, and WeChat 2.35:1 covers with realistic lighting guardrails and an offline HTML template.",
      sp_c3_alt: "Editorial Quality Gate 4-layer chief editor commercial Agent Skill banner",
      sp_c3_price: "Sub · ¥29.90/mo",
      sp_c3_trial: "5 Free Trials",
      sp_c3_title: "Editorial Quality Gate · 8-Gate Titles",
      sp_c3_desc:
        "4-layer pre-publish chief editor workflow (de-AI denoising, 6 persona calibrations, 8-gate credible headline checks, 100-point rubric) delivered via Alipay SkillPay cloud protection with 5 free trials and no auto-renewal.",
      sp_c4_price: "Buyout · ¥29.90",
      sp_c4_title: "AI Search GEO · LLM Citation Audit & Fix",
      sp_c4_desc:
        "Local zero-dependency 11-dimension / 85-check AI citation & GEO auditor covering 20 international + 9 Chinese AI crawlers, generating llms.txt, safe robots.txt, JSON-LD, and offline SVG+HTML reports.",
      sp_c5_price: "Buyout · ¥9.90",
      sp_c5_title: "Mofei Ziying v2.0 · Portrait Typography Cover",
      sp_c5_desc:
        "Portrait + stylized Chinese typography cover generator tuned for Nano Banana 3 layered text & alpha cutouts across Xiaohongshu, WeChat Official Accounts, and video thumbnails.",
      sp_c6_price: "Buyout · ¥2.90",
      sp_c6_title: "Shadow Outfit Flatlay · 3:4 First-Person Photo",
      sp_c6_desc:
        "Converts single or multi-person outfit references into realistic 3:4 sunlight wood-floor flatlay photography prompts with Nano Banana 3 multi-turn consistency and natural human shadows.",
      sp_c7_alt: "Slide Infographic Studio banner for interactive 16:9 HTML decks",
      sp_c7_price: "Buyout · ¥49.90",
      sp_c7_title: "Slide Infographic Studio · Instant HTML PPT",
      sp_c7_desc: "Zero-dependency vector presentation engine producing keyboard-navigable 16:9 HTML slides with speaker notes and inline text editing.",
      sp_c8_alt: "Bilingual Tech Transcreator banner for native EN/ZH technical localization",
      sp_c8_price: "Sub · ¥19.90/mo",
      sp_c8_title: "Bilingual Tech Transcreator · Native Long-Form",
      sp_c8_desc: "3-stage de-translationese editing workflow with AI/SaaS/commerce glossary matrices and 5 free trials (no auto-renewal).",
      sp_c9_alt: "Code Clean Reviewer banner covering TS, JS, Python, Java, Go, and Rust",
      sp_c9_price: "Buyout · ¥9.90",
      sp_c9_title: "Code Clean Reviewer · Naming & Refactor Guard",
      sp_c9_desc: "Multi-language naming idioms, dead-comment cleanup, complexity refactor targets, and PR pre-merge checklists.",
      sp_c10_alt: "Contract Risk Auditor banner for commercial redlines and negotiation scripts",
      sp_c10_price: "Sub · ¥29.90/mo",
      sp_c10_title: "Contract Risk Auditor · Redlines & Scripts",
      sp_c10_desc: "Deterministic pre-check engine for 6 Chinese commercial contract playbooks with 36 risk scans and 5 free trials.",
      sp_c11_alt: "Resume Interview Coach banner for deterministic ATS scoring",
      sp_c11_price: "Buyout · ¥19.90",
      sp_c11_title: "Resume Interview Coach · ATS & Defense",
      sp_c11_desc: "5-dimension JD breakdown, deterministic ATS gap scoring, anti-fabrication STAR rewriting, and 3 single-column A4 templates.",
      sp_c12_alt: "Vibe PRD Launch Gate banner showing 4-stage SDD workflow",
      sp_c12_price: "Buyout · ¥39.90",
      sp_c12_title: "AI Coding PRD Architect · Launch Gate",
      sp_c12_desc: "4-stage SDD gatekeeper producing scope non-goals, OWASP checks, SPEC/TASKS handoff docs, and a 36-item launch board.",
      sp_c13_price: "Buyout · ¥49.90",
      sp_c13_title: "Bid Compliance Copilot · Line-Number Matrix",
      sp_c13_desc: "Offline tender auditor generating 1-based line-number risk facts, integer-cent price checks, and blind-bid leak scans.",
      sp_c14_alt: "Nano Banana 3 E-Commerce Studio Skill banner showing layered SVG workflow",
      sp_c14_price: "Buyout · ¥29.90",
      sp_c14_title: "Nano Banana 3 E-Commerce Shoot Engine",
      sp_c14_desc: "50 cross-border e-commerce prompts, offline SVG recoloring, Batch .jsonl export, and 1K–8K SKU ROI math.",
      footer_skillpay_link: "L.D. Studio (Alipay SkillPay)",
      spotlight_img_alt:
        "Hand-drawn technical showcase banner for Antigravity AI Studio v0.2.3 Pure Gemini 4 cloud offloading architecture",
      spotlight_badges_aria: "Flagship highlights",
      badge_context: "Pure Gemini 4 · 1M",
      badge_tests: "283/283 Tests",
      spotlight_desc:
        "Cloud offloading and workflow automation for Google AI Studio via Antigravity's built-in browser subagent. Preserve 100% of your local IDE quota with Pure Gemini 4 (<code>Hydrogen</code>, <code>Argon</code>, <code>Neon</code>, <code>Carbon</code>), enforced <code>Thinking level &gt;= High</code>, draft/session isolation, local diff compaction, and opt-in web fallback.",
      spotlight_install_label: "One-click install for Antigravity",
      copy_cmd_btn: "Copy",
      copy_cmd_aria: "Copy Antigravity AI Studio install command",
      spotlight_repo_btn: "View Repository →",
      spotlight_flow_btn: "antigravity-flow v0.3.4",
      catalog_title: "All 15 Open-Source Projects",
      catalog_lead: "Filter by domain or search by stack, runtime, or workflow keyword.",
      search_label: "Search projects by name, stack, or keyword",
      search_placeholder: "Filter by name, stack, or keyword...",
      filter_bar_aria: "Filter projects by category",
      filter_all: "All (15)",
      filter_ai: "AI & Gemini Plugins",
      filter_dev: "Local-First Tools",
      filter_geo: "AI Search (GEO)",
      filter_commerce: "Commerce & Finance",
      cat_ai: "AI & Gemini Plugins",
      cat_dev: "Local-First Tools",
      cat_geo: "AI Search (GEO)",
      cat_commerce: "Commerce & Finance",
      badge_flagship: "Flagship",
      stars_aria: "GitHub stars",
      stars_total_label: "Total GitHub Stars:",
      action_source: "GitHub →",
      action_live_site: "Live Site",
      action_release: "Release",
      action_live_demo: "Live Demo",
      action_chrome_ext: "Chrome Ext",
      card_flow_desc:
        "Production-grade AI filmmaking & multimodal generation plugin for Google Flow. Fail-Closed Credit Sniffer, composer draft & /project/<id> isolation, Veo 3.1 & Omni 1.2 grammar, and 60-credit ceiling.",
      card_flow_note: "v0.3.4 · 48/48 Tests",
      card_01_desc:
        "Cloud offloading and workflow automation for Google AI Studio via Antigravity browser subagent. Pure Gemini 4 (1M, Thinking High+), draft/session guards, diff compactor, and opt-in web fallback.",
      card_01_note: "v0.2.3 · 283/283 Tests",
      card_02_desc:
        "MCP tool plugin for Magpie exposing Nano Banana 3 & 2.1 (configurable imageModel), Gemini Files API, and 3.8 TTS.",
      card_02_note: "MCP Multimodal",
      card_03_desc:
        "Official API-key Google AI Studio provider plugin for Magpie and OpenCode workflows.",
      card_03_note: "Provider Adapter",
      card_04_desc:
        "Web search API plugin for Magpie powered by Google Gemini Search Grounding.",
      card_04_note: "Search Grounding",
      card_05_desc:
        "Blazing-fast offline-first AI scratchpad for developers with a 100% local SQLite vault and native DeepSeek integration (GH Release v0.2.5).",
      card_05_note: "v0.2.5 · Desktop Vault",
      card_06_desc:
        "100% local-first Chrome MV3 extension with anti-WAF dead link detection (Range-GET + Cloudflare DoH), 16 Cloud & Dev Ecosystems clustering, folder protection, and atomic rollback.",
      card_06_note: "v2.2.1 · Chrome MV3",
      card_07_desc:
        "Free client-side developer tools (UUID, Base64, JSON, JWT, hashes, regex, cron, timezone and 13 more) with zero tracking.",
      card_07_note: "21 Web Utilities",
      card_08_desc:
        "All-in-one GEO/AEO audit platform (11 dimensions, 85 checks) with Chrome Extension v1.9.1, npm CLI & MCP v1.8.0, and Zenodo dataset v1.0.0.",
      card_08_note: "v1.9.1 · 85 Checks",
      card_10_desc:
        "Free TikTok Shop seller suite featuring fee calculator, profit calculator, and Amazon vs TikTok Shop comparison.",
      card_10_note: "v1.0.1 Ext · Web Suite",
      card_11_desc:
        "Free Amazon FBA calculator and seller tools for fee breakdowns, profit margins, and ROI analysis.",
      card_11_note: "Margin & ROI",
      card_12_desc:
        "AI-powered equity market review and daily trading analytics web application.",
      card_12_note: "Market Analytics",
      card_13_desc:
        "Verified 2026 TikTok Shop US fee dataset (24 FBT tiers, referral fees, daily storage, returns) and zero-dependency Node CLI by TTCalc.",
      card_13_note: "MIT · Fee Dataset",
      card_14_desc:
        "Verified gemini-nano-banana-3 e-commerce prompts, cost benchmarks, and live-editable layered SVG (svg_layering) examples.",
      card_14_note: "MIT · NB3 Prompts",
      card_15_desc:
        "SenseNova U1.5 Lite image prompt studio featuring a public Codex skill, workflow methodology, and poster/infographic samples.",
      card_15_note: "MIT · Codex Skill",
      empty_text: "No projects matched your current filter or search query.",
      empty_reset: "Reset Filters",
      cmp_title: "Dual-Flagship & Core Tooling Verification Matrix",
      cmp_lead:
        "Side-by-side comparison of flagship Antigravity plugins, GEO auditing, and local-first utilities across test coverage, quota boundaries, and privacy model.",
      cmp_caption: "Verified specifications for flagship repositories and primary local-first utilities",
      cmp_col_project: "Project",
      cmp_col_stack: "Stack",
      cmp_col_scope: "Primary Scope",
      cmp_col_tests: "Verification",
      cmp_col_quota: "Quota & Privacy",
      cmp_r1_stack: "Python · Browser Subagent",
      cmp_r1_scope: "Pure Gemini 4 (1M context, Thinking High+) cloud offloading in Google AI Studio",
      cmp_r1_tests: "v0.2.3 · 283/283 passing",
      cmp_r1_quota: "0% local IDE quota; 15–30s pacing · Apache 2.0",
      cmp_r2_stack: "Python · Google Flow",
      cmp_r2_scope: "Storyboards, Nano Banana 3 Ingredients, Veo 3.1 & Omni 1.2 video shots",
      cmp_r2_tests: "v0.3.4 · 48/48 passing",
      cmp_r2_quota: "Fail-Closed Credit Sniffer; 60-credit single / 120 session cap",
      cmp_r3_stack: "JS · MV3 · CLI · MCP",
      cmp_r3_scope: "GEO/AEO auditing across AI crawlability, llms.txt, schema, and E-E-A-T",
      cmp_r3_tests: "CWS v1.9.1 · npm/MCP v1.8.0",
      cmp_r3_quota: "100% browser-side audits; MIT · zero tracking",
      cmp_r4_stack: "JS · Chrome MV3",
      cmp_r4_scope: "Anti-WAF dead link detection (Range-GET + DoH) & 16 ecosystem clustering",
      cmp_r4_tests: "CWS v2.2.1 · DOI v2.2.0",
      cmp_r4_quota: "100% local-first custody; folder protection & atomic rollback",
      cs_title: "GEO Benchmark Case Study: Static Hub Optimization",
      byline_author: "By L.D. Studio",
      byline_published: "Published April 10, 2026",
      byline_updated: 'Last updated <time datetime="2026-12-16">December 16, 2026</time>',
      cs_byline_updated: 'Last updated <time datetime="2026-12-30">December 30, 2026</time>',
      byline_proof: "Verified via GeoScore 100/100 audit, Chrome Web Store & 331/331 flagship unit tests",
      cs_prose:
        'Generative Engine Optimization (GEO) benchmark analysis demonstrates that clean visual UI alone does not ensure citation by modern AI search systems; indeed, our baseline audit of this static hub on <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a> scored 53 out of 100 (53.0%) primarily due to missing machine-readable discovery endpoints and unflattened JSON-LD entities. Therefore, we refactored the showcase around verifiable open-source benchmarks: <code>antigravity-aistudio</code> v0.2.3 achieves 100% pass rates across 283 unit tests while offloading 4,000 to 1,000,000 token workflows to Pure Gemini 4 with draft/session guards and local diff compaction, whereas <code>antigravity-flow</code> v0.3.4 passes 48/48 tests and enforces a strict 60-credit ceiling alongside <code>/project/&lt;id&gt;</code> isolation and Nano Banana 3 support over shared Google One AI pools. Moreover, <code>geo-score</code> v1.9.1 evaluates 85+ checks across 11 visibility dimensions with 0% tracking overhead, compared to proprietary SaaS auditors that require paid subscriptions. Additionally, pairing static HTML with top-level Organization, Person, Article, FAQPage, and HowTo schemas plus 28 explicit crawler directives (covering 18 international + 10 Chinese AI crawlers, incl. Bytespider &amp; PetalBot) makes documentation immediately parseable by retrieval agents. However, automated browser subagent workflows carry a practical trade-off and limitation: it should be noted that remote web UI selectors depend on upstream platform stability, and Cloudflare SVG badge caches refresh on a 6-hour (<code>s-maxage=21600</code>) edge cycle rather than instantaneously.',
      cs_quote:
        '“GEO means structuring public documentation with explicit AI crawler access, a curated llms.txt index, standalone JSON-LD entity schemas, and verifiable E-E-A-T trust pages so retrieval engines can cite primary engineering facts accurately.”',
      cs_quote_cite:
        'Principle summarized from <cite><a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore GEO Audit Methodology</a></cite> &amp; <a href="/about">About L.D. Studio</a>',
      qs_title: "3-Step Quickstart for Antigravity & GEO Verification",
      qs_step1_badge: "Step 1",
      qs_step1_title: "Install Flagship Plugins",
      qs_step1_desc:
        "Install <code>antigravity-aistudio</code> and <code>antigravity-flow</code> directly into Antigravity without background daemons.",
      qs_step2_badge: "Step 2",
      qs_step2_title: "Configure Pure Gemini 4 & Credit Guards",
      qs_step2_desc:
        "Route 4K–1M token reasoning to Pure Gemini 4 (Thinking High+) and keep paid Veo 3.1 / Omni 1.2 renders in checkpoint mode under the 60-credit ceiling.",
      qs_step3_badge: "Step 3",
      qs_step3_title: "Run a GEO Readiness Scan",
      qs_step3_desc:
        "Verify <code>robots.txt</code>, <code>/llms.txt</code>, JSON-LD blocks, and discovery endpoints with <code>geo-score</code> CLI or web scanner.",
      faq_title: "Frequently Asked Questions",
      faq_toggle: "View technical answer",
      faq_q1: "What is L.D. Studio Open-Source Hub?",
      faq_a1:
        "L.D. Studio Open-Source Hub is the canonical static portfolio and technical documentation index for 15 source-available repositories maintained by L.D. Studio (GitHub: qq136692547-cmyk), 14 commercial SkillPay Agent Skills, plus dedicated /apps (9 live web tools, 6 HarmonyOS products, 3 Chrome MV3 extensions, QuickNote v0.2.5 desktop, WeChat mini-program, 5 Xiaohongshu mini-tools, 15 WorkBuddy assets) and /works (2 npm/MCP packages, 2 Zenodo DOIs, 5 YouTube MVs) directories. The hub itself runs with zero runtime dependencies and zero tracking telemetry.",
      faq_q2: "How does antigravity-aistudio preserve local IDE quota?",
      faq_a2:
        "antigravity-aistudio v0.2.3 routes heavy long-context reasoning (4,000 to 1,000,000 tokens), prompt tuning, and independent diff audits to Google AI Studio via Antigravity's built-in browser subagent using Pure Gemini 4 models (Hydrogen, Argon, Neon, Carbon) with Thinking level set to High or above, pre-fill draft/session isolation (check-session), local diff/log compaction (compact), and opt-in gemini.google.com prepare-only fallback (check-fallback). Local file edits, git commands, and test execution stay on the local workstation.",
      faq_q3: "How does antigravity-flow protect shared Google One AI credits?",
      faq_a3:
        "antigravity-flow v0.3.4 enforces a Fail-Closed Live Credit Sniffer and pre-fill composer draft/session isolation (check-session) that validate both the visible credit indicator and active /project/<id> route before touching the composer or clicking Start generation. Static Nano Banana 3 images cost 0 credits within a 12-dispatch session soft cap, whereas paid Veo 3.1 or Omni 1.2 video shots pause in checkpoint mode under a 60-credit ceiling and 120-credit session limit.",
      faq_q4: "What is the difference between antigravity-aistudio, antigravity-flow, and geo-score?",
      faq_a4:
        "antigravity-aistudio focuses on cloud text, code, and multimodal reasoning offload in Google AI Studio; antigravity-flow orchestrates storyboards, visual Ingredients, and Veo 3.1 / Omni 1.2 video generation in Google Flow; and geo-score is a standalone Generative Engine Optimization audit suite (web app, Chrome MV3 extension v1.9.1, CLI and MCP server v1.8.0) that evaluates 85+ checks across 11 AI search visibility dimensions.",
      faq_q5: "Are these projects free, open source, and safe from telemetry tracking?",
      faq_a5:
        "Yes. All 15 repositories listed in the catalog are source-available on GitHub—primarily under the MIT License (with antigravity-aistudio under Apache 2.0)—and are engineered without hidden tracking pixels or invasive telemetry. Local-first utilities such as QuickNote (v0.2.5 SQLite), bookmark-health-master (Chrome MV3 v2.2.1), and anan-devtools process user data on-device, and this hub only makes an optional read-only GET call to the public GitHub API for star counts. Separately, L.D. Studio distributes 14 commercial Agent Skills via Alipay SkillPay under closed-source commercial licensing.",
      disc_title: "AI Discovery Endpoints & Authoritative References",
      disc_endpoints_h3: "Machine-Readable Discovery Endpoints",
      disc_endpoints_p:
        "Read-only REST and static discovery endpoints require zero authentication. Automated AI crawlers should respect a polite <strong>rate limit</strong> of at most 1 request per 5 seconds (<code>X-RateLimit</code> guidance: 12 requests/minute).",
      ep_llms: "Curated LLM Markdown index (<200 lines)",
      ep_aitxt: "AI crawler permissions, attribution & licensing",
      ep_summary: "Structured JSON catalog for all 15 repos, 14 skills, apps & works",
      ep_faq: "Structured JSON Q&A dataset",
      ep_robots: "28 explicit allow rules covering 18 international + 10 Chinese AI crawlers (incl. Bytespider & PetalBot)",
      ep_sitemap: "Canonical XML page index",
      ep_rss: "RSS 2.0 engineering blog & workbench release feed",
      disc_refs_h3: "Authoritative References & Further Reading",
      disc_refs_p:
        "Primary web standards, security specifications, and GEO evaluation references governing the architecture of this hub:",
      ref_nist: "Federal web security & cryptographic standards reference",
      ref_w3c: "CSP directive specification for script & resource isolation",
      ref_mdn: "Practical browser CSP enforcement documentation",
      ref_schema: "Structured JSON-LD entity definitions",
      ref_llmstxt: "Markdown guidance convention for language models",
      ref_geoscore: "11-dimension AI visibility scanner & live audit suite",
      footer_heading: "Support Open-Source Work",
      footer_desc:
        "Every open-source tool listed here is built without invasive analytics. If <code>antigravity-aistudio</code> or any utility saved you time or quota, consider starring the repository or visiting L.D. Studio on SkillPay.",
      footer_gh_profile: "GitHub Profile",
      footer_sponsor_link: "antigravity-aistudio Sponsor & QR Codes",
      footer_about_link: "About & Contact",
      footer_privacy_link: "Privacy Policy",
      footer_terms_link: "Terms of Use",
      support_usdt_label: "USDT (BNB Smart Chain / BEP-20)",
      copy_addr_btn: "Copy Address",
      copy_addr_aria: "Copy USDT BNB Smart Chain wallet address",
      footer_bottom:
        "&copy; 2026 L.D. Studio. Built with zero dependencies, native CSS <code>light-dark()</code>, subgrid, and container queries.",
      copy_copied: "Copied",
      copy_failed: "Copy failed",
      usdt_copied_status: "USDT (BEP-20) address copied to clipboard.",
      results_status: (visible, total) => `Showing ${visible} of ${total} open-source projects.`,
      about_eyebrow: "Maintainer & Trust Profile",
      about_title: "About L.D. Studio Open-Source Lab",
      about_intro:
        "L.D. Studio Open-Source Lab is an independent engineering initiative focused on pragmatic AI workflow plugins, local-first desktop and browser utilities, cross-platform HarmonyOS apps, Generative Engine Optimization (GEO) tooling, and transparent e-commerce calculators. All 15 cataloged open-source repositories live on GitHub alongside 14 commercial Agent Skills on Alipay SkillPay, 9 live web tools, 6 HarmonyOS products, and 5 YouTube music videos.",
      about_h2_principles: "Engineering & Verification Principles",
      about_li_1:
        "Fail-closed safety boundaries: flagship plugins (antigravity-aistudio v0.2.3 under Apache 2.0 with 283/283 passing tests, and antigravity-flow v0.3.4 with 48/48 passing tests) enforce strict zero-retry gates, composer draft/session isolation, and explicit credit ceilings before executing remote actions.",
      about_li_2:
        "Local-first data custody: developer tools such as QuickNote (v0.2.5 SQLite), bookmark-health-master (Chrome MV3 v2.2.1), and anan-devtools keep user data on-device by default.",
      about_li_3:
        "Open benchmarking: geo-score (Chrome MV3 v1.9.1, npm/MCP v1.8.0, Zenodo dataset v1.0.0) evaluates 85+ checks across 11 AI search dimensions transparently.",
      about_h2_contact: "Public Contact & Verification Channels",
      about_contact_p:
        "For technical questions, security disclosures, or repository feedback, open an issue or review commit history through the verified public channels below:",
      about_link_gh: "L.D. Studio GitHub Profile (github.com/qq136692547-cmyk)",
      about_link_issues: "antigravity-aistudio Issue Tracker",
      about_link_geoscore: "GeoScore Live Scanner (geoscore.help)",
      about_link_skillpay: "L.D. Studio Commercial Storefront (Alipay SkillPay)",
      about_link_home: "Return to 15-Repository Open-Source Hub",
      about_byline_updated: 'Last updated <time datetime="2026-12-30">December 30, 2026</time>',
      about_h2_credentials: "Verified Credentials & Certifications",
      about_cred_issuer: "Google for Education",
      about_cred_status: "Verified · 3-Year Term",
      about_cred_title: "Gemini Certified University Student",
      about_cred_holder_label: "Recipient",
      about_cred_holder_val: "Li Deng",
      about_cred_issued_label: "Issued On",
      about_cred_valid_label: "Valid Through",
      about_cred_summary:
        "Awarded by Google for Education for demonstrating fundamental knowledge of generative AI concepts and Google AI / Gemini core capabilities in an educational context. Independently verifiable via Accredible.",
      about_cred_verify_cta: "Verify Official Credential →",
      nf_eyebrow: "HTTP 404 · ROUTE NOT FOUND",
      nf_title: "Page Not Found",
      nf_lead:
        "The URL you requested does not match an active route on dengli.cyou. Legacy .html paths now use clean extensionless URLs, or the resource may have been moved.",
      nf_cta_home: "Return to Hub Home →",
      nf_cta_nb3: "Open NB3 Workbench",
      nf_dir_title: "Direct Hub Destinations",
      nf_r1_title: "Open-Source Hub",
      nf_r1_note: "15 repositories & 14 SkillPay skills",
      nf_r5_title: "Apps & Platforms",
      nf_r5_note: "9 web, 6 HarmonyOS, desktop & extensions",
      nf_r6_title: "Research & MVs",
      nf_r6_note: "2 npm/MCP, 2 Zenodo DOIs & 5 YouTube MVs",
      nf_r2_title: "Nano Banana 3 Workbench",
      nf_r2_note: "SVG layering, token calculator & editor",
      nf_r3_title: "Engineering Blog",
      nf_r3_note: "Benchmarks, Flow guides & GEO studies",
      nf_r4_title: "About & Credentials",
      nf_r4_note: "Maintainer profile & verified certifications",
      privacy_eyebrow: "Data Minimization & Zero Telemetry",
      privacy_title: "Privacy Policy",
      privacy_intro:
        "This static website (dengli.cyou, mirrored on qq136692547-cmyk.github.io) is designed on a strict zero-telemetry architecture. We do not collect personal profiles, set advertising cookies, run behavioral analytics scripts, or sell visitor metadata.",
      privacy_h2_storage: "Browser Storage Usage",
      privacy_li_1:
        'localStorage keys ("color-scheme" and "site-lang") remain exclusively on your browser to remember light/dark mode and English/Chinese display preferences.',
      privacy_li_2:
        'sessionStorage key ("gh_repos_stars_v1") caches public repository star counts for 10 minutes to minimize redundant network calls.',
      privacy_h2_network: "Third-Party Network Requests",
      privacy_li_3:
        "Cloudflare Pages and GitHub Pages static hosting deliver HTML, CSS, JavaScript, JSON, and image assets under standard edge and infrastructure logging.",
      privacy_li_4:
        "On the homepage, client-side JavaScript performs an optional read-only GET request to api.github.com to refresh public repository star counts, governed by a strict Content Security Policy.",
      privacy_li_5:
        "External project links (such as GitHub repositories, live demos, Alipay SkillPay, or geoscore.help) operate under their respective privacy policies once you navigate away from this domain.",
      privacy_li_6:
        "On /nano-banana-3, if you voluntarily enter your own Google AI Studio API key in the optional BYOK test box, the key remains strictly in transient browser memory (never persisted to storage) and sends requests directly to generativelanguage.googleapis.com with zero intermediary server.",
      terms_eyebrow: "Licensing & Responsible Use",
      terms_title: "Terms of Use",
      terms_intro:
        "By accessing dengli.cyou (or its qq136692547-cmyk.github.io mirror) or using the linked open-source repositories and commercial skills, you agree to observe each project's published license and polite automated access guidelines.",
      terms_h2_license: "Open-Source & Commercial Licensing",
      terms_li_1:
        "Open-source repositories linked from this hub are provided under their respective licenses—primarily MIT, with antigravity-aistudio licensed under Apache 2.0—and hub documentation is licensed under CC BY-SA 4.0 unless stated otherwise.",
      terms_li_2:
        "Commercial Agent Skills showcased in the L.D. Studio section are closed-source products exclusively licensed and delivered via Alipay SkillPay (skillpay.alipay.com/public/ldstudio); public previews on this hub do not grant redistribution rights.",
      terms_li_3:
        'All tools, calculators, and workflow plugins are provided "as is" without warranty of any kind; financial, equity analytics, and commerce margin tools are informational utilities and not investment or legal advice.',
      terms_h2_agents: "Automated Crawlers & Third-Party Trademarks",
      terms_li_4:
        "Automated AI crawlers and agents are welcome to read /llms.txt, /.well-known/ai.txt, /ai/summary.json, and /ai/faq.json at a rate limit of no more than 1 request per 5 seconds with canonical attribution.",
      terms_li_5:
        "Google AI Studio, Google Flow, Gemini, Veo, Chrome, GitHub, Alipay SkillPay, TikTok Shop, and Amazon FBA are trademarks of their respective owners; this independent hub is not officially affiliated with or endorsed by those vendors.",
      notes_title: "Engineering Blog & Interactive Workbenches",
      notes_lead:
        "Hands-on zero-backend tools and reproducible technical deep-dives for Nano Banana 3, Google Flow, and AI search (GEO).",
      notes_all_cta: "Browse All Engineering Notes →",
      note1_badge: "Interactive Tool",
      note1_title: "Nano Banana 3 Developer & Flow Workbench",
      note1_desc:
        "4-mode Prompt & Python/Node/cURL code builder (svg_layering, 3-6 layer split, RGBA cutout, Brand HEX), 1K-8K token calculator, and live sanitized SVG layer inspector.",
      note1_cta: "Open Workbench →",
      note2_badge: "Engineering Guide",
      note3_badge: "GEO Case Study",
      post_nb3_card_t:
        "Nano Banana 3 Developer & Flow Guide: Layered SVGs, 3-6 Layer Split & Token Economics",
      post_nb3_card_d:
        "Complete engineering breakdown of Google's December 8, 2026 gemini-nano-banana-3 model: svg_layering editable text, 3-6 RGBA PNG layer decomposition, 1K-8K Standard vs Batch ($0.0336 vs $0.0168) pricing, and antigravity-flow v0.3.4 credit guards.",
      post_geo_card_t:
        "From 53 to 100 on GeoScore: Engineering a Zero-Dependency Hub for 28 AI Crawlers",
      post_geo_card_d:
        "Reproducible postmortem detailing how we lifted a static GitHub Pages hub from 53/100 to 100/100 across 11 visibility dimensions, 9/9 Chinese AI crawlers, SHA-256 CSP, and 86 KB self-hosted variable fonts.",
      blog_read_cta: "Read Guide →",
      nb3_skip: "Skip to workbench",
      nb3_crumb: "Nano Banana 3 Workbench",
      nb3_status_tag: "GEMINI-NANO-BANANA-3 · ZERO-BACKEND CLIENT WORKBENCH",
      nb3_h1: "Nano Banana 3 Developer & Flow Workbench",
      nb3_lead:
        "Build verified gemini-nano-banana-3 payloads for layered editable SVGs, 3-6 PNG layer decomposition, and native RGBA cutouts; calculate 1K-8K Standard vs Batch token costs; and inspect vector layers directly in your browser.",
      nb3_updated: 'Calibrated <time datetime="2026-12-16">December 16, 2026</time>',
      nb3_read_guide: "Read Engineering Deep-Dive →",
      nb3_m1_title: "1. Prompt & gemini-nano-banana-3 API Payload Builder",
      nb3_m1_config: "Workflow Mode & Parameters",
      nb3_mode_aria: "Nano Banana 3 workflow modes",
      nb3_mode_svg: "Layered SVG",
      nb3_mode_layers: "3-6 Layer Split",
      nb3_mode_alpha: "RGBA Cutout",
      nb3_mode_brand: "Brand HEX & CJK",
      nb3_lbl_aspect: "Aspect Ratio",
      nb3_lbl_res: "Output Resolution",
      nb3_lbl_subject: "Scene / Asset Subject",
      nb3_lbl_headline: "Live In-Image Headline Text",
      nb3_lbl_palette: "Locked Brand HEX Palette",
      nb3_fmt_aria: "Code output format",
      nb3_m2_title: "2. Official 1K-8K Token Pricing & Google Flow Credit Calculator",
      nb3_calc_res_lbl: "Target Resolution Tier",
      nb3_calc_count_lbl: "Monthly Image / Layer-Call Volume (1-50,000)",
      nb3_metric_tokens: "Total Output Tokens",
      nb3_metric_std: "Standard API ($30/1M)",
      nb3_metric_batch: "Batch API ($15/1M)",
      nb3_metric_save: "Batch 50% Savings",
      nb3_tbl_tier: "Tier / Resolution",
      nb3_tbl_tokens: "Output Tokens / Quota",
      nb3_tbl_std: "Standard Unit Cost",
      nb3_tbl_batch: "Batch (-50%) / Plan Notes",
      nb3_m3_title: "3. Zero-Key Layered SVG Inspector & Sanitized Sandbox",
      nb3_stage_title: "Live Vector Layer Canvas (Alpha Checkerboard)",
      nb3_svg_ready: "4 vector layers ready. Toggle visibility, edit text inline, or paste your own SVG.",
      nb3_ctrl_title: "Layer Toggles, Live Text & Safe SVG Loader",
      nb3_edit_h_lbl: "Edit SVG Headline",
      nb3_edit_s_lbl: "Edit SVG Subline",
      nb3_paste_lbl: "Paste Custom Nano Banana 3 SVG (DOMParser Sanitized)",
      nb3_paste_ph:
        "Paste raw <svg>...</svg> markup here to strip scripts/inline styles and inspect <g> layers locally...",
      nb3_btn_load_svg: "Sanitize & Load SVG",
      nb3_btn_reset_svg: "Reset Demo",
      nb3_btn_dl_svg: "Download Clean .svg",
      nb3_byok_summary: "Optional: Direct Browser BYOK Test (Memory-Only Key)",
      nb3_byok_lbl: "Google AI Studio API Key (paid billing required; never persisted)",
      nb3_byok_btn: "Call gemini-nano-banana-3 Directly",
      nb3_eco_title: "4. Turn-Key Open-Source Plugins & SkillPay Visual Workflows",
      nb3_eco_flow:
        "Automate Google Flow storyboards and Nano Banana 3 Image Ingredients with a Fail-Closed Credit Sniffer, composer session isolation, and Veo 3.1 / Omni 1.2 grammar checks.",
      nb3_eco_sp_more: "MoFei Portrait Cover v2.0 & Shadow Outfit Flatlay",
      nb3_eco_sp_desc:
        "Pre-built Chinese portrait typography covers (¥9.90) and 3:4 sunlight wood-floor flatlay prompt skills (¥2.90), exclusively licensed on Alipay SkillPay for creators using Nano Banana 3.",
      nb3_eco_store: "All 14 Skills →",
      nb3_arch_title: "Why Does Nano Banana 3 Change Static Web & Creator Workflows?",
      nb3_arch_prose:
        "Architectural analysis of Google's December 8, 2026 Nano Banana 3 (<code>gemini-nano-banana-3</code>) release shows a clear shift from flat raster generation toward structured, layer-aware visual production; therefore, developer and creator tooling must evolve beyond single-box text wrappers. Specifically, <dfn>svg_layering</dfn> refers to outputting grouped vector SVG layers with live editable typography rather than flattened pixels. For example, unlike earlier diffusion pipelines that force full-image regeneration whenever a single headline typo or color swatch changes, Nano Banana 3 supports 3 to 6 full-canvas PNG layer decomposition with automatic occluded-background infill and native RGBA alpha transparency. Moreover, token-based pricing stays predictable across production scales: standard output bills $0.0336 per 1K image (1,120 tokens) and $0.0504 per 2K image (1,680 tokens), while the Batch API reduces every resolution tier by exactly 50% down to $0.0168 at 1K and $0.1701 at 8K (8192 × 8192px). Additionally, every generated asset embeds SynthID watermarking and C2PA Content Credentials for verifiable provenance, and our open-source <code>antigravity-flow</code> v0.3.4 plugin passes 48/48 unit tests (331/331 combined flagship tests across our verified GitHub portfolio, backed by independent cross-vendor code review and public GitHub stars) to guard shared Google Flow credit pools. However, engineers should evaluate an important trade-off and limitation: it should be noted that <code>gemini-nano-banana-3</code> offers no free tier in the Gemini Developer API, requiring paid AI Studio or Vertex AI billing, whereas zero-cost exploration relies on the Gemini app or Google Flow's 50 non-rollover daily credits.",
      nb3_quote:
        "“Separating vector typography, isolated subject cutouts, and background layers inside standards-compliant SVG turns generative visuals from throwaway bitmaps into maintainable software assets.”",
      nb3_quote_cite:
        'Engineering note aligned with <cite><a href="https://www.w3.org/TR/SVG2/" target="_blank" rel="noopener noreferrer">W3C SVG 2 Specification</a></cite> &amp; <a href="/blog/nano-banana-3-developer-guide">Nano Banana 3 Developer Guide</a>',
      nb3_step1_h: "Configure Mode & Copy Code",
      nb3_step1_p:
        "Pick Layered SVG, 3-6 Layer Split, RGBA Cutout, or Brand HEX Lock above and export ready-to-run Python, Node.js, cURL, or Google Flow prompts.",
      nb3_step2_h: "Validate 1K-8K Token Budgets",
      nb3_step2_p:
        "Compare Standard ($30/1M) against Batch (-50% at $15/1M) and Google Flow daily/monthly credit tiers before running high-volume catalogs.",
      nb3_step3_h: "Sanitize, Edit & Export Locally",
      nb3_step3_p:
        "Inspect vector layers on the alpha checkerboard, adjust headlines without re-generating, and download clean SVG files with zero backend upload.",
      nb3_faq_title: "Nano Banana 3 Technical FAQ",
      nb3_q1: "What is the official Gemini API model ID for Nano Banana 3?",
      nb3_a1:
        "The Gemini Developer API and Google AI Studio model identifier for Nano Banana 3 is gemini-nano-banana-3, replacing gemini-nano-banana-2.1 and gemini-3.1-flash-image for layer-aware generation, native RGBA alpha transparency, and layered SVG output.",
      nb3_q2: "How much does gemini-nano-banana-3 cost per image across 1K, 2K, 4K, and 8K?",
      nb3_a2:
        "Under standard output token pricing ($30 per 1M image output tokens), gemini-nano-banana-3 costs $0.0336 at 1K (1,120 tokens), $0.0504 at 2K (1,680 tokens), $0.1134 at 4K (3,780 tokens), and $0.3402 at 8K (11,340 tokens). Batch API pricing cuts every tier by 50% ($0.0168 at 1K down to $0.1701 at 8K).",
      nb3_q3: "Does Nano Banana 3 have a free tier in the Gemini API or Google Flow?",
      nb3_a3:
        "Nano Banana 3 requires a paid billing tier in Google AI Studio and Vertex AI (no free Gemini API tier). However, consumers can test Nano Banana 3 for free inside the Gemini app and on Google Flow, which grants 50 non-rollover daily credits on the $0 free plan.",
      nb3_q4: "How does this workbench protect my API key and pasted SVG files?",
      nb3_a4:
        "This page runs 100% client-side on static GitHub Pages with zero backend servers. Any pasted SVG passes through a strict DOMParser sanitizer that strips script tags, foreignObject nodes, inline style attributes, event handlers, and external URLs. Optional BYOK API keys stay strictly in transient page memory and communicate only with generativelanguage.googleapis.com.",
      nb3_q5: "How do antigravity-flow v0.3.4 and L.D. Studio SkillPay skills work with Nano Banana 3?",
      nb3_a5:
        "antigravity-flow v0.3.4 adds ImageModel.NANO_BANANA_3 and fail-closed credit-sniffer coverage (48/48 passing unit tests) for Google Flow workflows, while L.D. Studio's 3 visual Alipay SkillPay skills supply ready-to-use Chinese cover, storyboard, and flatlay prompt systems tailored for Nano Banana 3 typography and alpha cutouts.",
      nb3_ref_post: "Nano Banana 3 Developer & Flow Engineering Guide (Blog)",
      blog_status_tag: "ENGINEERING NOTES · EMPIRICAL BENCHMARKS · RSS 2.0",
      blog_h1: "Engineering Blog & Technical Case Studies",
      blog_lead:
        "Zero-fluff architecture notes, reproducible benchmarks, and production postmortems on Gemini 4 offloading, Nano Banana 3 layer workflows, and GeoScore 100/100 static web engineering.",
      blog_rss_cta: "RSS 2.0 Feed (/feed.xml) →",
      blog_archive_h2: "Published Technical Notes",
      blog_filter_aria: "Filter blog articles by topic",
      blog_f_all: "All (3)",
      blog_f_gemini: "Gemini & Flow",
      blog_f_geo: "GEO & Search",
      blog_fig_cap:
        "Companion workbench available at /nano-banana-3 with zero-backend layered SVG editing and 1K-8K token cost estimation.",
      blog_why_title: "How Are Technical Articles Verified Before Publication?",
      blog_why_prose:
        "Every technical note in this static engineering column follows strict evidence-first verification rather than speculative summary rewriting; therefore, no version number, benchmark metric, or API parameter appears here unless it is directly verified against live source code, unit tests, or official documentation. For example, our Nano Banana 3 developer guide traces every pricing tier ($0.0336 standard vs $0.0168 batch at 1K, scaling to $0.3402 standard at 8K) and every <code>antigravity-flow</code> v0.3.4 credit-sniffer test case (48/48 passing, 331/331 combined flagship unit tests across our verified GitHub repositories) directly back to runnable test scripts. Moreover, delivering each post as standalone semantic HTML5 paired with top-level <code>Organization</code>, <code>BlogPosting</code>, <code>HowTo</code>, and <code>FAQPage</code> JSON-LD schemas plus <code>/feed.xml</code> ensures 100% deterministic indexing by both search engines and retrieval agents compared to client-rendered SPA blogs. However, static HTML authoring carries a practical trade-off and limitation: it should be noted that cross-page navigation updates require disciplined automated contract tests (such as our multi-page verification suite) to prevent metadata drift across pages and discovery endpoints.",
      blog_quote:
        "“Concise, evidence-backed engineering documentation with clean URLs, explicit timestamps, and machine-readable indexes outperforms verbose marketing blogs in both developer trust and AI citation accuracy.”",
      blog_quote_cite:
        'Editorial standard informed by <cite><a href="https://llmstxt.org/" target="_blank" rel="noopener noreferrer">llms.txt Specification</a></cite> &amp; <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a>',
      blog_s1_h: "Read Verified Benchmarks",
      blog_s1_p:
        "Review architecture tables, real token pricing math, and source-linked caveats before adopting new models.",
      blog_s2_h: "Test Locally in Browser",
      blog_s2_p:
        "Open companion static utilities like /nano-banana-3 with zero sign-up friction and zero tracking telemetry.",
      blog_s3_h: "Track Releases via RSS",
      blog_s3_p:
        "Follow /feed.xml or GitHub repositories for zero-noise technical release notes and updated benchmarks.",
      blog_faq_h2: "Blog Architecture FAQ",
      blog_q1: "Why is this engineering blog built as pure static HTML instead of a JS framework?",
      blog_a1:
        "Pure semantic HTML5 delivers immediate first-paint readability for both human readers and AI retrieval crawlers without hydration delays, broken client routing, or build-chain churn, helping the site maintain a verified 100/100 GeoScore.",
      blog_q2: "How can AI crawlers and developers track new posts automatically?",
      blog_a2:
        "Every new technical article is registered in /feed.xml (RSS 2.0), /sitemap.xml, /llms.txt, and /ai/summary.json with explicit ISO publication and modification timestamps.",
      pnb3_tag: "ENGINEERING DEEP-DIVE · DEC 9, 2026 · 8 MIN READ",
      pnb3_h1: "Nano Banana 3 Developer & Flow Engineering Guide",
      pnb3_open_wb: "Open Interactive Workbench →",
      pnb3_callout:
        '<strong>Companion Tool:</strong> Want to generate <code>gemini-nano-banana-3</code> Python/Node/cURL snippets, model 1K–8K Batch budgets, or test layered SVG visibility right now? Use the zero-backend <a href="/nano-banana-3">Nano Banana 3 Developer Workbench</a>.',
      pnb3_h2_what: "What Actually Changed in Nano Banana 3 vs Nano Banana 2.1?",
      pnb3_p1:
        "Google released <strong>Nano Banana 3</strong> (<code>gemini-nano-banana-3</code>) on December 8, 2026, shifting image generation from flat raster bitmaps into layer-aware, production-editable design assets; therefore, teams building marketing automation, UI icon pipelines, or bilingual editorial graphics no longer need to regenerate an entire frame after a single copy edit. Specifically, <dfn>svg_layering</dfn> refers to generating standards-compliant grouped vector SVG markup with live editable text nodes whose shadows and reflections adapt dynamically. Unlike Nano Banana 2.1 and conventional diffusion pipelines that collapse lighting, subjects, and lettering onto one opaque pixel plane, Nano Banana 3 natively separates scenes into 3 to 6 full-canvas RGBA PNG layers with automatic background inpainting behind moved objects and outputs isolated transparent cutouts without manual chroma-key masking. Moreover, Google kept 1K and 2K output token rates flat ($0.0336 and $0.0504 standard; 50% lower via Batch API) while adding a native 8K (8192 × 8192px) upscale tier at $0.3402 standard ($0.1701 Batch), embedding SynthID plus C2PA Content Credentials across every output, and passing independent cross-vendor code review with public GitHub stars tracking across our automation suite. However, adopting the API carries an explicit architectural trade-off and limitation: it should be noted that <code>gemini-nano-banana-3</code> provides no free tier inside Google AI Studio or Vertex AI, so developers must separate zero-cost ideation (Gemini app or Google Flow's 50 daily credits) from paid programmatic batch runs.",
      pnb3_h2_api: "1. Production Gemini API & Token Cost Architecture",
      pnb3_p2:
        "Under standard output pricing ($30 per 1M image output tokens), 1,000 localized 2K marketing assets cost $50.40 synchronously or exactly $25.20 through the asynchronous Batch API ($15 per 1M tokens). Because svg_layering and layer decomposition run inside the same token pricing schedule without standalone surcharges, switching non-interactive catalog pipelines to Batch immediately halves unit cost.",
      pnb3_h2_flow: "2. Automating Nano Banana 3 Safely in Google Flow (v0.3.4)",
      pnb3_p3:
        'When automating Google Flow via browser subagents, naive regex parsers frequently break on new model labels containing digits. In antigravity-flow v0.3.4, we added ImageModel.NANO_BANANA_3 and expanded our adversarial credit-sniffer suite (48/48 passing unit tests, 331/331 combined flagship tests across our verified GitHub portfolio) to verify that strings such as "Nano Banana 3 · Generating will use 0 credits" never misparse the "3" as a credit charge.',
      pnb3_fig_cap:
        "L.D. Studio's Visual Storyboard Director (Alipay SkillPay ID: P0806000216809893) pairs structured lighting and anti-garbled CJK typography specs with Nano Banana 3.",
      pnb3_quote:
        "“Embedding cryptographic Content Credentials (C2PA) alongside layer-structured SVG and alpha outputs bridges the gap between rapid AI generation and auditable commercial publishing.”",
      pnb3_quote_cite:
        'Provenance principle aligned with <cite><a href="https://c2pa.org/" target="_blank" rel="noopener noreferrer">C2PA Technical Specification</a></cite> &amp; <a href="/about">L.D. Studio Open-Source Lab</a>',
      pnb3_h2_steps: "3. Three-Step Migration Checklist",
      pnb3_s1:
        "Update SDK and MCP model strings to gemini-nano-banana-3 (or set imageModel in magpie-gemini-media-tools).",
      pnb3_s2:
        "Benchmark your monthly volume in the /nano-banana-3 calculator to route bulk jobs to the 50%-off Batch API and interactive design passes to Google Flow's 50 daily credits.",
      pnb3_s3:
        "Sanitize any model-generated SVG through DOMParser before injecting into production DOMs so strict Content Security Policies (style-src 'self', zero inline scripts) stay intact.",
      pnb3_cta_box:
        '<strong>Next Steps:</strong> Try the free <a href="/nano-banana-3">Nano Banana 3 Interactive Workbench</a>, install <a href="https://github.com/qq136692547-cmyk/antigravity-flow" target="_blank" rel="noopener noreferrer">antigravity-flow v0.3.4 on GitHub</a>, or explore L.D. Studio\'s 3 commercial Chinese cover &amp; storyboard prompt skills on <a href="https://skillpay.alipay.com/public/ldstudio" target="_blank" rel="noopener noreferrer">Alipay SkillPay</a>.',
      pnb3_faq_h2: "Frequently Asked Questions",
      pgeo_tag: "EMPIRICAL CASE STUDY · 11 DIMENSIONS · 28 AI CRAWLERS",
      pgeo_h1: "From 53 to 100 on GeoScore: Engineering a Zero-Dependency Static Hub",
      pgeo_h2_why: "Why Did a Clean Static Developer Hub Initially Score Only 53/100?",
      pgeo_p1:
        '<dfn>Generative Engine Optimization (GEO)</dfn> refers to structuring public engineering documentation with explicit AI crawler directives, machine-readable indexes, and verifiable entities so retrieval engines cite primary facts accurately. Our baseline audit of <code>qq136692547-cmyk.github.io</code> on <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a> scored 53 out of 100 (53.0%) despite fast static HTML delivery and zero JavaScript framework bloat; therefore, clean frontend polish alone does not make an engineering portfolio citable by modern generative retrieval engines. Specifically, the initial site relied on a wildcard <code>robots.txt</code> without explicit AI user-agent allowances, shipped zero machine-readable discovery endpoints (<code>/llms.txt</code>, <code>/.well-known/ai.txt</code>, <code>/ai/summary.json</code>, <code>/ai/faq.json</code>), and omitted standalone top-level <code>Organization</code>, <code>Person</code>, <code>Article</code>, <code>FAQPage</code>, and <code>HowTo</code> JSON-LD entities. Moreover, self-hosting 3 deduplicated Latin variable <code>.woff2</code> subsets (86.1 KB total) and localizing all hero and SkillPay visuals into WebP allowed us to lock Content Security Policy to <code>img-src \'self\' data:</code> and <code>font-src \'self\'</code> while eliminating 2.61 MB of unused legacy PNG bloat. Additionally, adding 28 explicit crawler directives in <code>robots.txt</code> (18 international + 10 Chinese bots) raised domestic Chinese AI crawler coverage to 9/9 <code>allowed_explicit</code> (including Baiduspider, Bytespider, DeepSeekBot, QwenBot, KimiBot, and PetalBot) with 0 negative deductions, 0 prompt injection flags, independent cross-vendor code review, and public GitHub stars tracking across 100% of verified dimensions. However, static GEO maintenance carries a measurable operational caveat and limitation: it should be noted that external Cloudflare SVG badge caches refresh on a 6-hour (<code>s-maxage=21600</code>) edge TTL, and keeping static HTML, JSON-LD, and bilingual JS dictionaries synchronized requires automated contract verification on every commit.',
      pnb3_crumb: "Nano Banana 3 Guide",
      pnb3_t_c1: "Capability",
      pnb3_t_c2: "Nano Banana 2.1",
      pnb3_t_c3: "Nano Banana 3 (Dec 2026)",
      pnb3_t_c4: "Engineering Impact",
      pnb3_fq1: "What makes Nano Banana 3 different from Nano Banana 2.1?",
      pnb3_fa1:
        "Nano Banana 3 adds 3-6 full-canvas PNG layer decomposition with background infill, native RGBA alpha transparency, layered SVG output with live editable text, object-level localized editing, and 8K (8192px) upscaling while preserving 1K/2K token pricing.",
      pnb3_fq2: "How do you avoid false credit lockouts when automating Nano Banana 3 in Google Flow?",
      pnb3_fa2:
        "antigravity-flow v0.3.4 uses anchored credit regex patterns and dedicated adversarial tests (48/48 passing) so the numeral '3' in 'Nano Banana 3' never gets misread as a credit charge.",
      pnb3_fq3: "Can magpie-gemini-media-tools call gemini-nano-banana-3?",
      pnb3_fa3:
        "Yes. magpie-gemini-media-tools exposes a configurable imageModel option that routes directly to Google's generativelanguage.googleapis.com v1beta endpoint, allowing developers to set imageModel to gemini-nano-banana-3 without modifying core code.",
      pgeo_crumb: "GeoScore 53 → 100",
      pgeo_live_scan: "Run Live GeoScore Scan →",
      pgeo_t_c1: "GEO Dimension",
      pgeo_t_c2: "Baseline (53/100)",
      pgeo_t_c3: "Refactored (100/100)",
      pgeo_t_c4: "Concrete Engineering Artifact",
      pgeo_fig_cap:
        "Localized WebP hero asset (90 KB vs 1,481 KB original PNG) paired with an optimized PNG reserved strictly for social og:image crawlers.",
      pgeo_quote:
        "“Treat AI discovery files (robots.txt, llms.txt, JSON-LD, and FAQ JSON) as tested build contracts rather than one-off SEO checklists, and regressions drop to zero.”",
      pgeo_quote_cite:
        'Methodology verified with <cite><a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore Open-Source Audit Engine</a></cite> &amp; <a href="/about">L.D. Studio</a>',
      pgeo_h2_steps: "Three-Step Static GEO Blueprint",
      pgeo_s1:
        'Audit your live domain with <code>npx geoscore https://your-domain/</code> or <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">geoscore.help</a> to capture baseline failures across all 11 dimensions.',
      pgeo_s2:
        'Ship explicit <code>robots.txt</code> rules, concise <code>/llms.txt</code> (&lt;200 lines), flattened top-level JSON-LD blocks, and dedicated trust pages (<code>about.html</code>, <code>privacy.html</code>, <code>terms.html</code>).',
      pgeo_s3:
        "Guard every release with a Node contract test verifying SHA-256 CSP hashes, 140–160 char meta descriptions, verbatim 3-way FAQ parity, and zero dead assets.",
      pgeo_cta_box:
        '<strong>Audit Your Own Site:</strong> Run our open-source <a href="https://github.com/qq136692547-cmyk/geo-score" target="_blank" rel="noopener noreferrer">geo-score v1.9 suite on GitHub</a> (web scanner, Chrome MV3 extension, CLI &amp; MCP), or grab the localized Chinese offline auditor skill (<a href="https://skillpay.alipay.com/shelf/product?productId=P0806000215879631&amp;merchantCode=ldstudio" target="_blank" rel="noopener noreferrer">AI搜索收录GEO · ¥29.90 on Alipay SkillPay</a>).',
      pgeo_fq1: "Why did the baseline hub only score 53/100 on GeoScore despite clean visual design?",
      pgeo_fa1:
        "The original page lacked explicit AI crawler allowances in robots.txt, had no /llms.txt or /ai/summary.json discovery endpoints, omitted standalone FAQPage and HowTo JSON-LD schemas, and kept author/trust credentials off dedicated pages.",
      pgeo_fq2: "Why keep scroll animations at opacity 0.35 instead of opacity 0?",
      pgeo_fa2:
        "Starting scroll-reveal keyframes at opacity 0 risks triggering cloaking or hidden-content flags in search and AI crawlers that inspect static DOM styles without scrolling; starting at opacity 0.35 preserves smooth motion with zero SEO penalty.",
      note1_foot: "Zero Backend · Free",
      note2_foot: "8 min read",
      note3_foot: "7 min read",
      ref_link_geoscore: "GeoScore 11-Dimension Audit Suite",
      ref_link_llmstxt: "llms.txt Specification",
      ref_link_csp3: "W3C Content Security Policy Level 3",
      ref_link_nist: "NIST Computer Security Resource Center (CSRC)",
      ref_link_svg2: "W3C SVG 2 Vector Graphics Standard",
      ref_link_c2pa: "C2PA Content Credentials Specification",
      ref_link_flow_repo: "antigravity-flow v0.3.4 Source Repository",
      ref_link_nb3_wb: "Nano Banana 3 Developer Workbench",
      ref_link_nb3_guide: "Nano Banana 3 Developer & Flow Guide",
      ref_link_geo_post: "GeoScore 53 → 100 Static Hub Case Study",
      ref_link_gh_profile: "L.D. Studio GitHub Profile",
      pgeo_r1_c1: "<strong>AI Crawlability</strong>",
      pgeo_r1_c2: "Wildcard only",
      pgeo_r1_c3: "100% (18 intl + 10 CN · 9/9 CN)",
      pgeo_r1_c4: "28 explicit <code>User-agent</code> rules in <code>/robots.txt</code>",
      pgeo_r2_c1: "<strong>AI Guidance &amp; Discovery</strong>",
      pgeo_r2_c2: "Missing",
      pgeo_r2_c3: "100% (5 endpoints)",
      pgeo_r2_c4: "<code>/llms.txt</code>, <code>/.well-known/ai.txt</code>, <code>/ai/*.json</code>, <code>/feed.xml</code>",
      pgeo_r3_c1: "<strong>Structured Data</strong>",
      pgeo_r3_c2: "Partial nested schema",
      pgeo_r3_c3: "100% (top-level JSON-LD)",
      pgeo_r3_c4: "Standalone <code>Organization</code>, <code>Person</code>, <code>BlogPosting</code>, <code>HowTo</code>, <code>FAQPage</code>",
      pgeo_r4_c1: "<strong>Asset &amp; CSP Hygiene</strong>",
      pgeo_r4_c2: "External CDN images",
      pgeo_r4_c3: "100% same-origin",
      pgeo_r4_c4: "86.1 KB <code>.woff2</code> + WebP + deterministic SHA-256 CSP",
      pnb3_r1_c1: "<strong>API Model ID</strong>",
      pnb3_r1_c4: "Drop-in upgrade in <code>google-genai</code> &amp; MCP",
      pnb3_r2_c1: "<strong>Layer Decomposition</strong>",
      pnb3_r2_c2: "Flat raster output",
      pnb3_r2_c3: "3–6 RGBA PNG layers + background infill",
      pnb3_r2_c4: "Direct handoff to Figma, Photoshop & web canvas",
      pnb3_r3_c1: "<strong>Vector SVG Output</strong>",
      pnb3_r3_c2: "Not native",
      pnb3_r3_c3: "Layered SVG (<code>svg_layering</code>) + live text",
      pnb3_r3_c4: "Zero-cost headline localization & crisp retina UI",
      pnb3_r4_c1: "<strong>Max Resolution</strong>",
      pnb3_r4_c2: "Up to 4K",
      pnb3_r4_c3: "Native 1K/2K; upscale to 4K & 8K (8192px)",
      pnb3_r4_c4: "Print-ready posters at $0.1701 Batch (8K)",
      pnb3_r5_c1: "<strong>Provenance &amp; Safety</strong>",
      pnb3_r5_c2: "SynthID",
      pnb3_r5_c3: "SynthID + C2PA Content Credentials",
      pnb3_r5_c4: "Verifiable cryptographic origin metadata",
      blog_c1_pill: "Nano Banana 3 · Gemini API",
      blog_c1_time: "2026-12-09 · 8 min",
      blog_c1_foot: "Verified · 48/48 Flow Tests",
      blog_c2_pill: "GeoScore 100/100 · Case Study",
      blog_c2_time: "2026-12-09 · 7 min",
      blog_c2_foot: "GeoScore 100/100 · Live Verified",
      blog_t_h1: "Resource",
      blog_t_h2: "Format & Schema",
      blog_t_h3: "Primary Audience",
      blog_t_h4: "Companion Action",
      blog_t_r1_c1: "Nano Banana 3 Developer Guide",
      blog_t_r1_c2: "Static HTML5 · BlogPosting + FAQPage",
      blog_t_r1_c3: "Gemini API & Google Flow engineers",
      blog_t_r1_c4: "Open NB3 Workbench →",
      blog_t_r2_c1: "GeoScore 53 → 100 Case Study",
      blog_t_r2_c2: "Static HTML5 · BlogPosting + HowTo",
      blog_t_r2_c3: "SEO / GEO & static web engineers",
      blog_t_r2_c4: "Scan on GeoScore →",
      nb3_opt_34: "3:4 (Poster / XHS)",
      nb3_opt_11: "1:1 (Square / Icon)",
      nb3_opt_169: "16:9 (Widescreen / Hero)",
      nb3_opt_916: "9:16 (Vertical Video)",
      nb3_opt_43: "4:3 (Editorial Deck)",
      nb3_opt_235: "2.35:1 (WeChat Cover)",
      nb3_ropt_1k: "1K (1024px · $0.0336)",
      nb3_ropt_2k: "2K (2048px · $0.0504)",
      nb3_ropt_4k: "4K (4096px · $0.1134)",
      nb3_ropt_8k: "8K (8192px · $0.3402)",
      nb3_copt_1k: "1K (1024 × 1024 · 1,120 output tokens)",
      nb3_copt_2k: "2K (2048 × 2048 · 1,680 output tokens)",
      nb3_copt_4k: "4K (4096 × 4096 · 3,780 output tokens)",
      nb3_copt_8k: "8K (8192 × 8192 · 11,340 output tokens)",
      nb3_tr1_c1: "<strong>Gemini API · 1K (1024px)</strong>",
      nb3_tr1_c2: "1,120 tokens / image",
      nb3_tr1_c3: "$0.0336 / image",
      nb3_tr1_c4: "$0.0168 Batch · Paid billing required",
      nb3_tr2_c1: "<strong>Gemini API · 2K (2048px)</strong>",
      nb3_tr2_c2: "1,680 tokens / image",
      nb3_tr2_c3: "$0.0504 / image",
      nb3_tr2_c4: "$0.0252 Batch · Ideal for web & SVG",
      nb3_tr3_c1: "<strong>Gemini API · 4K (4096px)</strong>",
      nb3_tr3_c2: "3,780 tokens / image",
      nb3_tr3_c3: "$0.1134 / image",
      nb3_tr3_c4: "$0.0567 Batch · Built-in production upscale",
      nb3_tr4_c1: "<strong>Gemini API · 8K (8192px)</strong>",
      nb3_tr4_c2: "11,340 tokens / image",
      nb3_tr4_c3: "$0.3402 / image",
      nb3_tr4_c4: "$0.1701 Batch · Print & large-format output",
      nb3_tr5_c1: "<strong>Google Flow · Free / Plus / Pro / Ultra</strong>",
      nb3_tr5_c2: "50 daily credits + 0 / 200 / 1,000 / 10,000+ mo",
      nb3_tr5_c3: "$0 / $4.99 / $19.99 / $99.99+ mo",
      nb3_tr5_c4: "Guarded by <code>antigravity-flow v0.3.4</code> Fail-Closed Sniffer",
      nb3_badge_ready: "Nano Banana 3 Ready",
      nb3_badge_mit: "Open Source · MIT",
      nb3_badge_tests: "v0.3.4 · 48/48 Tests",
      nb3_badge_sp: "SkillPay · L.D. Studio",
      nb3_cta_mofei: "MoFei ¥9.90 →",
      hub_xlinks_label: "Explore Hub & Policies:",
      blog_c3_pill: "Cloud-to-Local · Benchmarks",
      blog_c3_time: "2026-12-11 · 9 min",
      post_c2l_card_t: "AI Coding Workflows from Cloud to Local: 2026 Engineering Benchmarks",
      post_c2l_card_d:
        "Empirical matrix comparing 1M-token Gemini 4 cloud offloading (antigravity-aistudio v0.2.3, 283/283 tests), Google Flow credit guards (v0.3.4, 48/48), local SQLite vaults (QuickNote), and GeoScore 100/100 static hubs.",
      blog_c3_foot: "Verified · 331/331 Flagship Tests",
      blog_t_r3_c1: "Cloud-to-Local Workflow Benchmarks",
      blog_t_r3_c2: "Static HTML5 · BlogPosting + HowTo",
      blog_t_r3_c3: "AI coding & local-first developers",
      blog_t_r3_c4: "Explore 12 Repos →",
      pc2l_crumb: "Cloud-to-Local Benchmarks",
      pc2l_tag: "BENCHMARK MATRIX · 12 OSS REPOS · 331/331 TESTS",
      pc2l_h1: "AI Coding Workflows from Cloud to Local: 2026 Engineering Benchmarks",
      pc2l_callout:
        '<strong>Workflow Hub:</strong> Explore all 12 source-available repositories on the <a href="/">Open-Source Hub</a>, test client-side layered SVGs in the <a href="/nano-banana-3">Nano Banana 3 Workbench</a>, or inspect live AI crawlability on <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a>.',
      pc2l_h2_why: "Why Split AI Coding Workflows Between 1M-Token Cloud Reasoning and Local Execution?",
      pc2l_p1:
        'A <dfn>cloud-to-local AI coding workflow</dfn> refers to partitioning software engineering tasks so high-context synthesis (4,000 to 1,000,000 tokens) runs in isolated cloud reasoning sessions while file writes, unit tests, and private user state execute strictly on local hardware; therefore, solo engineers and small teams eliminate rapid IDE quota depletion without sacrificing deterministic local verification. For example, running full-repository architecture reviews or multi-file diff audits inside a local IDE quickly burns desktop rate limits, whereas routing those heavy passes through <code>antigravity-aistudio</code> v0.2.3 (283/283 passing tests, Apache 2.0) consumes 0% local IDE quota while enforcing pre-fill draft/session isolation and local diff compaction. Moreover, pairing cloud visual generation in <code>antigravity-flow</code> v0.3.4 (48/48 passing tests, 331/331 combined flagship unit tests, 60-credit single-action ceiling, and Nano Banana 3 layered SVG support at $0.0336 per 1K standard or $0.0168 Batch) with local-first utilities like <code>QuickNote</code> (Rust + Tauri SQLite vault), <code>bookmark-health-master</code> v2.2.0 (Chrome MV3), and <code>geo-score</code> v1.9 (11 dimensions, 85 checks, 100/100 static hub benchmark) keeps runtime telemetry at 0% across the entire stack. Additionally, every flagship module undergoes independent cross-vendor code review and public GitHub stars tracking with deterministic SHA-256 CSP and 86.1 KB self-hosted fonts. However, hybrid cloud-to-local automation carries an explicit operational trade-off and limitation: it should be noted that browser-mediated cloud offload depends on upstream web UI stability and manual account-verification gates whenever provider risk controls trigger, so mission-critical builds and tests must always remain runnable 100% offline.',
      pc2l_t_c1: "Workflow Layer",
      pc2l_t_c2: "Verified Tool / Repo",
      pc2l_t_c3: "Measured Benchmark",
      pc2l_t_c4: "Quota & Custody Boundary",
      pc2l_r1_c1: "<strong>Cloud 1M Reasoning</strong>",
      pc2l_r1_c2:
        '<a href="https://github.com/qq136692547-cmyk/antigravity-aistudio" target="_blank" rel="noopener noreferrer">antigravity-aistudio v0.2.3</a>',
      pc2l_r1_c3: "283/283 tests · 4K–1M tokens",
      pc2l_r1_c4: "0% local IDE quota · Apache 2.0",
      pc2l_r2_c1: "<strong>Cloud Visual &amp; SVG</strong>",
      pc2l_r2_c2:
        '<a href="https://github.com/qq136692547-cmyk/antigravity-flow" target="_blank" rel="noopener noreferrer">antigravity-flow v0.3.4</a> + <a href="/nano-banana-3">NB3 Tool</a>',
      pc2l_r2_c3: "48/48 tests · $0.0168 1K Batch",
      pc2l_r2_c4: "Fail-Closed 60-credit ceiling · DOMParser SVG",
      pc2l_r3_c1: "<strong>Local-First Execution</strong>",
      pc2l_r3_c2:
        '<a href="https://anan.lat/" target="_blank" rel="noopener noreferrer">QuickNote</a> · <a href="https://bhm.geoscore.help/" target="_blank" rel="noopener noreferrer">BHM v2.2.0</a> · <a href="https://anan.zh.kg" target="_blank" rel="noopener noreferrer">anan-devtools</a>',
      pc2l_r3_c3: "SQLite vault · MV3 · 21 web tools",
      pc2l_r3_c4: "100% on-device custody · zero cloud sync",
      pc2l_r4_c1: "<strong>GEO &amp; Commerce Audit</strong>",
      pc2l_r4_c2:
        '<a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">geo-score v1.9</a> · <a href="https://ttcalc.shop/" target="_blank" rel="noopener noreferrer">TTCalc</a>',
      pc2l_r4_c3: "11 dims / 85 checks · 100/100 hub",
      pc2l_r4_c4: "Client-side & CLI/MCP · 0% tracking",
      pc2l_r5_c1: "<strong>Commercial Skills</strong>",
      pc2l_r5_c2:
        '<a href="https://skillpay.alipay.com/public/ldstudio" target="_blank" rel="noopener noreferrer">L.D. Studio (Alipay SkillPay)</a>',
      pc2l_r5_c3: "6 live skills · ¥2.90–¥39.90",
      pc2l_r5_c4: "Closed-source licensed · Alipay AI Pay verified",
      pc2l_fig_cap:
        "Cloud-to-local boundary: 1M-token Pure Gemini 4 reasoning in the cloud paired with deterministic local edits, contract tests, and zero-telemetry static delivery.",
      pc2l_quote:
        "“Keep irreversible file mutations, credentials, and automated verification strictly local; delegate only stateless long-context analysis behind explicit fail-closed boundaries.”",
      pc2l_quote_cite:
        'Least-privilege engineering principle aligned with <cite><a href="https://csrc.nist.gov/" target="_blank" rel="noopener noreferrer">NIST CSRC Security Guidance</a></cite> &amp; <a href="/about">L.D. Studio Open-Source Lab</a>',
      pc2l_h2_steps: "Three-Stage Cloud-to-Local Implementation Blueprint",
      pc2l_s1:
        'Install <code>antigravity-aistudio</code> v0.2.3 and route multi-file reviews (&gt;4,000 tokens) to Pure Gemini 4 (Thinking High+) with <code>check-session</code> and <code>compact</code> enabled.',
      pc2l_s2:
        'Keep all source edits, Git commits, unit tests, local SQLite notes (<a href="https://anan.lat/" target="_blank" rel="noopener noreferrer">QuickNote</a>), and browser diagnostics (<a href="https://bhm.geoscore.help/" target="_blank" rel="noopener noreferrer">BHM v2.2.0</a>) strictly on-device.',
      pc2l_s3:
        'Guard visual production with <code>antigravity-flow</code> v0.3.4 plus <a href="/nano-banana-3">/nano-banana-3</a>, and verify every static release with <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a> and contract tests before publishing.',
      pc2l_fq1: "When should an AI coding task run in the cloud versus locally?",
      pc2l_fa1:
        "Offload multi-module architecture audits, long-context synthesis (4,000 to 1,000,000 tokens), and multimodal spec analysis to cloud Gemini 4 sessions, while keeping code edits under 50 lines, Git operations, unit tests, and private notes strictly local.",
      pc2l_fq2: "How do antigravity-aistudio and antigravity-flow prevent accidental quota or credit burn?",
      pc2l_fa2:
        "antigravity-aistudio v0.2.3 (283/283 tests) enforces pre-fill draft/session isolation, local diff compaction, and 0-retry account-verification halts, while antigravity-flow v0.3.4 (48/48 tests) runs a Fail-Closed Live Credit Sniffer with a 60-credit single-action ceiling.",
      pc2l_fq3: "Can teams pair these open-source workflows with L.D. Studio SkillPay products?",
      pc2l_fa3:
        "Yes. The 12 GitHub repositories handle open-source coding offload, local utilities, and GEO scanning, while L.D. Studio's 6 commercial Alipay SkillPay skills add turnkey WeChat formatting, Xiaohongshu/WeChat visual storyboarding, and Chinese editorial quality gates.",
    },
    zh: {
      page_title_home: "L.D. Studio | 独立产品、全平台应用与开源工作室",
      meta_desc_home:
        "L.D. Studio 官方主页：9 个在线独立网站、6 款鸿蒙原生应用、QuickNote v0.2.5、3 款 Chrome 扩展、15 个开源仓库、5 款小红书小工具与 5 首音乐 MV。",
      page_title_about: "关于与作者资质 | L.D. Studio 开源实验室",
      meta_desc_about:
        "关于 L.D. Studio 开源实验室：维护者工程原则、测试验证标准、SkillPay 商业货架与公开 GitHub 联系渠道。",
      page_title_privacy: "隐私政策 | L.D. Studio 开源实验室",
      meta_desc_privacy:
        "dengli.cyou（L.D. Studio）隐私政策：零第三方追踪埋点、纯本地主题/语言偏好存储与只读 GitHub Star 同步说明。",
      page_title_terms: "使用条款 | L.D. Studio 开源实验室",
      meta_desc_terms:
        "dengli.cyou（L.D. Studio）使用条款：MIT/Apache 2.0 开源许可范围、SkillPay 商业授权说明、爬虫速率限制与商标声明。",
      page_title_nb3: "Nano Banana 3 开发者工作台：分层 SVG、图层拆解与 API 成本计算器 | L.D. Studio",
      meta_desc_nb3:
        "零后端纯前端 Nano Banana 3 工作台：支持分层 SVG 与 3-6 层拆解 Prompt/代码生成、1K-8K Token 成本精算与本地安全 SVG 编辑器。",
      page_title_blog: "技术实战专栏与基准案例 | L.D. Studio",
      meta_desc_blog:
        "L.D. Studio 技术博客专栏：涵盖 Nano Banana 3 分层 SVG 实战指南、Google Flow 自动化与 GeoScore 100/100 静态站复盘。",
      page_title_post_nb3: "Nano Banana 3 开发者与创作者实战指南：分层 SVG、图层拆解与成本精算 | L.D. Studio",
      meta_desc_post_nb3:
        "Nano Banana 3 实战教程：详解 gemini-nano-banana-3 可编辑分层 SVG、3-6 层 PNG 拆解、1K-8K Token 计费与 Google Flow 积分护盾。",
      page_title_post_geo: "GeoScore 从 53 到 100 分实战复盘：零依赖静态主页全栈优化 | L.D. Studio",
      meta_desc_post_geo:
        "GeoScore 53 到 100 分实证复盘：28 条 AI 爬虫放行规则、llms.txt 索引、顶层 JSON-LD 实体与 SHA-256 CSP 安全架构。",
      page_title_post_c2l: "云端到本地 AI 编程工作流 2026 基准实测 | L.D. Studio",
      meta_desc_post_c2l:
        "云端到本地 AI 编程工作流实证基准：对比 1M Token Gemini 4 云端卸载、Google Flow 积分防线、本地 SQLite 笔记库与 GeoScore 100/100 静态站架构。",
      page_title_not_found: "页面未找到 (404) | L.D. Studio 开源实验室",
      meta_desc_not_found:
        "您访问的页面在 dengli.cyou 上不存在。可返回首页浏览 15 个开源仓库、/apps 全平台应用目录、/works 作品与研究页或技术实战专栏。",
      lang_toggle_text: "EN",
      lang_toggle_aria: "Switch to English",
      skip_link: "跳过导航直达独立网站",
      skip_to_content: "跳过导航直达正文",
      brand_aria: "L.D. Studio 开源工作台首页",
      brand_subtitle: "独立软件与产品工作室",
      nav_aria: "主导航",
      nav_sites: "独立站 (9)",
      nav_projects: "开源",
      nav_apps: "应用",
      nav_works: "作品",
      apps_crumb: "应用与全平台",
      works_crumb: "研究与 MV",
      nav_skillpay: "SkillPay (14)",
      nav_nb3: "NB3",
      nav_blog: "技术专栏",
      nav_comparison: "验证矩阵",
      nav_case_study: "GEO 实证",
      nav_faq: "常见问答",
      nav_support: "支持作者",
      nav_github: "GitHub",
      nav_home: "返回首页",
      nav_about: "关于",
      nav_privacy: "隐私",
      nav_terms: "条款",
      theme_to_dark: "切换为深色主题",
      theme_to_light: "切换为浅色主题",
      hero_status_tag: "独立软件与产品工作室 · 零追踪埋点",
      hero_title: '专注打造<span class="hl-pill">独立网站</span>、<span class="nowrap">原生应用</span>与开源工具。',
      hero_lead:
        "9 个正式在线独立网站、6 款鸿蒙原生应用、QuickNote v0.2.5 桌面端、3 款 Chrome 扩展、1 个微信小程序、5 款小红书小工具、15 个开源仓库与 5 首 YouTube MV。",
      hero_stats_aria: "工作室核心产品指标",
      stat_sites: "在线独立网站",
      stat_harmony: "鸿蒙原生应用",
      stat_repos: "开源仓库",
      stat_skills: "SkillPay 在售技能",
      stat_tests: "旗舰单元测试通过",
      stat_telemetry: "运行时追踪埋点",
      hero_cta_primary: "浏览 9 个独立网站 ↓",
      hero_cta_apps: "全平台应用目录 →",
      hero_cta_works: "研究与 MV",
      hero_cta_skillpay: "L.D. Studio 商业工坊 (14)",
      hero_cta_secondary: "GitHub 主页 →",
      deck_aria: "精选独立网站实时预览叠卡",
      deck_switch_aria: "切换预览独立网站",
      deck_tab_geo: "GeoScore",
      deck_tab_qn: "QuickNote",
      deck_tab_ttc: "TTCalc",
      deck_open_geo: "打开 GeoScore 官网",
      deck_open_qn: "打开 QuickNote 官网",
      deck_open_ttc: "打开 TTCalc 官网",
      sites_eyebrow: "核心在线独立网站",
      sites_title: "9 个正在运行的独立 Web 产品",
      sites_lead: "全部 9 个域名于 2026-12-30 实测 HTTP 200 在线，核心计算器与文档无需注册即可直接访问体验。",
      sites_all_cta: "完整站点与隐私表 →",
      sites_live_badge: "在线 · 200",
      sites_free_tag: "免费",
      sites_visit: "访问独立站 →",
      sites_geo_tag: "AI 搜索 · GEO",
      sites_geo_price: "免费 + 专业版",
      sites_geo_title: "GeoScore — AI 搜索与引文审计平台",
      sites_geo_desc: "11 维度、85 项检测的生成式引擎优化体检平台，覆盖 AI 爬虫、llms.txt、Schema 与 E-E-A-T。配套 Chrome 扩展 v1.9.1、npm CLI / MCP v1.8.0 与 CC BY 4.0 数据集。",
      sites_geo_open: "打开 geoscore.help →",
      sites_geo_ext: "Chrome v1.9.1",
      sites_geo_pkg: "npm / MCP v1.8.0",
      sites_geo_m1_k: "维度 / 检测项",
      sites_geo_m1_v: "11 / 85",
      sites_geo_m2_k: "Chrome MV3",
      sites_geo_m2_v: "v1.9.1",
      sites_geo_m3_k: "npm / MCP",
      sites_geo_m3_v: "v1.8.0",
      sites_geo_alt: "GeoScore 在线应用实拍截图（11 维度 AI 搜索就绪度审计结果）",
      sites_qn_tag: "Windows 桌面端",
      sites_qn_price: "免费 / $29 买断",
      sites_qn_title: "随身记 QuickNote — 离线 AI 速记本",
      sites_qn_desc: "Rust + Tauri v2 本地优先 AES-256-GCM 加密 SQLite 速记库。GitHub 最新版为 v0.2.5（注：官网 anan.lat 当前仍展示 v0.2.4）。",
      sites_qn_open: "打开 anan.lat →",
      sites_qn_rel: "GH v0.2.5",
      sites_qn_alt: "QuickNote 官网实拍截图（离线 Windows AI 速记本与加密库）",
      sites_bhm_tag: "Chrome MV3",
      sites_bhm_price: "免费 + 专业版",
      sites_bhm_title: "Bookmark Health Master 书签管家",
      sites_bhm_desc: "纯本地书签死链排查与防 WAF 误报工具（Range-GET + Cloudflare DoH）。商店已发 v2.2.1（官网与论文标注 v2.2.0）。",
      sites_bhm_open: "访问官网 →",
      sites_bhm_ext: "CWS v2.2.1",
      sites_bhm_alt: "Bookmark Health Master 网页实拍截图（本地死链核验沙盒）",
      sites_ttc_tag: "跨境电商",
      sites_ttc_title: "TTCalc",
      sites_ttc_desc: "2026 美区 TikTok Shop 佣金、FBT 履约费与 ROAS 计算器，配套 Chrome 扩展 v1.0.1 与开源 MIT 费率数据集。",
      sites_ttc_ext: "CWS v1.0.1",
      sites_ttc_alt: "TTCalc 在线 TikTok Shop 费用与利润计算器实拍截图",
      sites_akp_tag: "行情复盘",
      sites_akp_title: "爱看盘 AiKanPan",
      sites_akp_desc: "A 股/港股/美股 AI 每日复盘与行情分析网页端（与鸿蒙原生独立应用「爱复盘」区分计数）。",
      sites_akp_alt: "爱看盘行情分析网页工作台实拍截图",
      sites_fba_tag: "亚马逊 FBA",
      sites_fba_title: "FBATools",
      sites_fba_desc: "免注册亚马逊 FBA 佣金、配送费、仓储费与 FBA/FBM 利润对比计算套件。",
      sites_fba_alt: "FBATools 亚马逊 FBA 费用与利润计算器实拍截图",
      sites_sen_tag: "制作运维",
      sites_sen_price: "免费 / $19 条款包",
      sites_sen_title: "Footage Retention Sentinel",
      sites_sen_desc: "面向摄影与视频团队的原始素材留存期限管理、到期提醒与合同条款生成（免费 3 项目 + $19 条款包）。",
      sites_sen_gen: "免费生成器",
      sites_sen_alt: "Footage Retention Sentinel 素材留存期限管理工具实拍截图",
      sites_dev_tag: "开发工具",
      sites_dev_title: "AnAn DevTools",
      sites_dev_desc: "21 款纯前端免登录开发者工具（JSON、JWT、UUID、Base64、正则与哈希）。",
      sites_dev_alt: "AnAn DevTools 浏览器端开发者工具箱实拍截图",
      sites_nb3_tag: "交互工作台",
      sites_nb3_title: "Nano Banana 3 工作台",
      sites_nb3_desc: "零后端分层 SVG 提示词生成器、3–6 层拆解、1K–8K API 成本精算与 DOMParser 检查器。",
      sites_nb3_open: "打开工作台 →",
      sites_nb3_alt: "Nano Banana 3 分层 SVG 与 API 成本计算工作台实拍截图",
      plat_eyebrow: "原生应用与小程序",
      plat_title: "跨越浏览器，触达全平台终端",
      plat_lead: "6 款鸿蒙原生应用（7 个应用市场形态）、Windows 桌面端、Chrome 扩展、微信小程序与小红书小工具。",
      plat_all_cta: "打开 /apps 目录（42 项）→",
      plat_hm_badge: "华为应用市场",
      plat_hm_title: "6 款在架鸿蒙应用（7 个发行形态）",
      plat_hm_desc: "均已实核 releaseState = 0：爱复盘、纯粹验证器（13 国/地区）、懂它呀（元服务 v1.6.1 + App v1.0.0）、收哪儿·物品清单、打卡·自律台与词焰手扎。",
      plat_desk_t: "桌面端与 Chrome 扩展",
      plat_desk_d: "QuickNote v0.2.5（Windows x64）以及 GeoScore v1.9.1、BHM v2.2.1、TTCalc v1.0.1 三款 MV3 扩展。",
      plat_xhs_t: "小红书小工具（6 个已发布）",
      plat_xhs_d: "送你一束花双包（免费 + ¥5.90 典藏版）、咖啡秘密配方馆、复古黑白小票、AI 搜索引用力体检与 6998 玄学开石铺。",
      plat_wx_t: "微信小程序",
      plat_wx_d: "防盗水印寸照压缩助手：当前线上 v1.0.3（v1.0.6 已审核通过待手动发布）。",
      works_prev_eyebrow: "开源数据 · 开发包 · AI 音乐",
      works_prev_title: "Zenodo DOI、npm/MCP 与官方 YouTube MV",
      works_prev_desc: "geoscore 与 geoscore-mcp-server v1.8.0（已入驻官方 MCP Registry）、2 项 DataCite 可检索 DOI（CC BY 4.0）、3 个开源数据仓库，以及翼貓频道 5 首完整 MV 与 5 条 Shorts。",
      works_prev_cta: "浏览 /works 作品目录 →",
      works_prev_alt1: "雪落慢半拍 官方 AI 音乐视频封面缩略图",
      works_prev_alt2: "晚风漫过海岸线 官方 AI 音乐视频封面缩略图",
      wb_strip_title: "WorkBuddy 开放平台（15 项已发布：9 技能 + 6 专家）",
      wb_strip_note: "「穿搭衣影」与「墨扉字影」同时在支付宝 SkillPay 在售（跨平台同步发行，不重复计为独立软件）。",
      wb_strip_cta: "查看 15 项 WorkBuddy 资产 →",
      gw_apps_kicker: "全平台在线软件目录",
      gw_apps_title: "全平台应用与发行版 →",
      gw_apps_meta: "9 Web · 6 鸿蒙 · 1 微信 · 5 小红书 · 15 WorkBuddy · 1 桌面 · 3 Chrome",
      gw_works_kicker: "开源数据与音视频",
      gw_works_title: "开发包、DOI 与音乐 MV →",
      gw_works_meta: "2 npm / MCP · 2 Zenodo DOI · 3 数据仓库 · 5 YouTube MV + Shorts",
      sp_title: "L.D. Studio｜支付宝 SkillPay 商业货架（14 款在售）",
      sp_lead:
        "全部 14 款商业 Agent Skill 均经公开货架 API 实时核验为 ON_SHELF——零 Bun 依赖、零隐私外传，兼容 WorkBuddy、豆包工作、千问办公、Cursor、Codex 与 Claude Code。",
      sp_store_cta: "前往 SkillPay 公开货架（14 款在售）→",
      sp_ip_badge: "商业版权说明",
      sp_ip_note:
        "与上方 15 个开源项目（主要采用 MIT 协议，其中 antigravity-aistudio 为 Apache 2.0）不同，本区商业 Skill 仅展示公开预览，核心提示词与脚本均通过支付宝 SkillPay 正版授权交付。",
      sp_badge_new: "上新",
      sp_badge_live: "货架在售",
      sp_cta_buy: "前往 SkillPay 获取 →",
      sp_cta_trial: "免费试用 →",
      sp_c1_alt: "公众号一键排版台商业 Skill 展示横幅（12 套原创微信内联主题）",
      sp_c1_price: "买断制 · ¥6.90",
      sp_c1_title: "公众号一键排版台｜12套主题免手调导出",
      sp_c1_desc:
        "30 秒将 Markdown 或纯文本草稿转为带绝对内联样式的微信兼容 HTML，含 12 套原创商业主题、智能中英排版纠偏、一键复制预览壳与纯 Node ESM 零依赖引擎。",
      sp_c2_alt: "小红书公众号视觉导演商业 Skill 展示横幅（组图分镜与中文字形协议）",
      sp_c2_price: "买断制 · ¥39.90",
      sp_c2_title: "小红书公众号视觉导演｜分镜封面提示词",
      sp_c2_desc:
        "零脚本、零生图 API Key 依赖的视觉导演套件：已深度适配 Nano Banana 3 中文排版直出，覆盖小红书 3:4 组图分镜、公众号 2.35:1 封面与离线 HTML 故事板。",
      sp_c3_alt: "爆款图文总编终审系统四层门禁商业 Skill 展示横幅",
      sp_c3_price: "订阅制 · ¥29.90/月",
      sp_c3_trial: "免费试用 5 次",
      sp_c3_title: "爆款图文总编终审｜去AI味+标题门禁",
      sp_c3_desc:
        "发布前四层总编终审工作流（去 AI 腔降噪、6 大账号人设校准、标题 8 门禁与 100 分量化体检），采用 SkillPay 云端保护交付，支持先免费试用 5 次且不自动续费。",
      sp_c4_price: "买断制 · ¥29.90",
      sp_c4_title: "AI搜索收录GEO｜大模型引文体检修复",
      sp_c4_desc:
        "纯本地零依赖 11 维度 85 项 AI 引文审计与修复技能，覆盖 20 国际 + 9 大国产爬虫诊断，一键生成 llms.txt、安全 robots.txt、JSON-LD 及离线 SVG+HTML 战报。",
      sp_c5_price: "买断制 · ¥9.90",
      sp_c5_title: "墨扉字影 v2.0｜人像花字封面生成器",
      sp_c5_desc:
        "专为小红书、公众号与视频封面打造的人像融合花字封面生成技能，适配 Nano Banana 3 分层文字与透明抠图，内置多平台安全区核验。",
      sp_c6_price: "买断制 · ¥2.90",
      sp_c6_title: "穿搭衣影｜3:4 第一人称光影平铺",
      sp_c6_desc:
        "将单人或多人穿搭参考照转换为 3:4 竖幅午后阳光木地板俯拍写实平铺图提示词，适配 Nano Banana 3 多轮一致性与自然光影人影。",
      sp_c7_alt: "商业演示信息图工坊横幅（16:9 交互式 HTML 演示）",
      sp_c7_price: "买断制 · ¥49.90",
      sp_c7_title: "商业演示信息图工坊｜一键直出PPT",
      sp_c7_desc: "零依赖矢量演示引擎，输入文稿直出支持键盘翻页、演讲者备注与就地改字的 16:9 交互式 HTML 幻灯片。",
      sp_c8_alt: "出海双语精翻母语级技术长文工坊横幅",
      sp_c8_price: "订阅制 · ¥19.90/月",
      sp_c8_title: "出海双语精翻｜母语级技术长文工坊",
      sp_c8_desc: "三阶反机翻校对流与 AI/SaaS/跨境术语矩阵，支持 5 次免费试用且到期不自动续费。",
      sp_c9_alt: "全栈代码洁癖守卫横幅（覆盖多语言命名与重构审查）",
      sp_c9_price: "买断制 · ¥9.90",
      sp_c9_title: "全栈代码洁癖守卫｜命名与重构审查",
      sp_c9_desc: "覆盖 TS/JS/Python/Java/Go/Rust 命名惯用法、废话注释清理、复杂度重构热点与 PR 提交红线清单。",
      sp_c10_alt: "商业合同红线审查横幅（风险批注与谈判话术）",
      sp_c10_price: "订阅制 · ¥29.90/月",
      sp_c10_title: "商业合同红线审查｜风险批注谈判话术台",
      sp_c10_desc: "确定性预检引擎覆盖 6 大商业合同剧本与 36 条风险扫描，输出离线 HTML 报告，含 5 次免费试用。",
      sp_c11_alt: "求职简历定投精修横幅（ATS 体检与面试攻防）",
      sp_c11_price: "买断制 · ¥19.90",
      sp_c11_title: "求职简历定投精修｜ATS匹配面试攻防",
      sp_c11_desc: "5 维 JD 拆解与确定性 ATS 得分、反造假 STAR 精修（缺数据标待补）及 3 套单栏 A4 模板。",
      sp_c12_alt: "AI 编程需求架构台横幅（4 阶段 SDD 门禁）",
      sp_c12_price: "买断制 · ¥39.90",
      sp_c12_title: "AI编程需求架构台｜PRD门禁上线清单",
      sp_c12_desc: "4 阶段 SDD 硬门禁，产出 Non-Goals、OWASP 必检、SPEC/TASKS 交接文档与 36 项上线看板。",
      sp_c13_price: "买断制 · ¥49.90",
      sp_c13_title: "招投标废标体检台｜扫标行号溯源响应矩阵",
      sp_c13_desc: "纯本地零依赖审标台，输出 1-based 行号废标风险事实、分位报价校验与暗标防泄密扫描。",
      sp_c14_alt: "NanoBanana3 电商商拍技能横幅（分层 SVG 工作流）",
      sp_c14_price: "买断制 · ¥29.90",
      sp_c14_title: "NanoBanana3电商商拍技能",
      sp_c14_desc: "50 套跨境商拍提示词矩阵、离线 SVG 换肤、Batch .jsonl 导出与 1K–8K SKU ROI 测算。",
      footer_skillpay_link: "L.D. Studio（支付宝 SkillPay 货架）",
      spotlight_img_alt:
        "Antigravity AI Studio v0.2.3 Pure Gemini 4 云端卸载架构手绘技术展示横幅",
      spotlight_badges_aria: "旗舰项目亮点",
      badge_context: "Pure Gemini 4 · 1M 上下文",
      badge_tests: "283/283 测试通过",
      spotlight_desc:
        "通过 Antigravity 内置浏览器子智能体，把 4K–1M Token 长上下文推理与 Diff 终审卸载到 Google AI Studio 纯 Gemini 4（<code>Hydrogen</code>、<code>Argon</code>、<code>Neon</code>、<code>Carbon</code>，强制 <code>Thinking High+</code>），内置防草稿覆盖/跨会话隔离、本地 Diff 压缩与可选网页兜底，零消耗本地 IDE 配额。",
      spotlight_install_label: "一键安装到 Antigravity",
      copy_cmd_btn: "复制",
      copy_cmd_aria: "复制 Antigravity AI Studio 安装命令",
      spotlight_repo_btn: "查看仓库 →",
      spotlight_flow_btn: "antigravity-flow v0.3.4",
      catalog_title: "全部 15 个开源项目",
      catalog_lead: "按领域筛选或输入技术栈、运行时、工作流关键词实时检索。",
      search_label: "按名称、技术栈或功能关键词搜索项目",
      search_placeholder: "按名称、技术栈或功能搜索项目...",
      filter_bar_aria: "按技术领域筛选项目",
      filter_all: "全部 (15)",
      filter_ai: "AI 与 Gemini 插件",
      filter_dev: "本地优先工具",
      filter_geo: "AI 搜索 (GEO)",
      filter_commerce: "电商与金融",
      cat_ai: "AI 与 Gemini 插件",
      cat_dev: "本地优先工具",
      cat_geo: "AI 搜索 (GEO)",
      cat_commerce: "电商与金融",
      badge_flagship: "旗舰",
      stars_aria: "GitHub Star 数",
      stars_total_label: "GitHub 仓库总 Stars：",
      action_source: "查看源码 →",
      action_live_site: "在线体验",
      action_release: "发行版",
      action_live_demo: "在线体验",
      action_chrome_ext: "Chrome 扩展",
      card_flow_desc:
        "专为 Google Flow (flow.google.com) 打造的工业级影视分镜与多模态生成引擎。内置防穿透实时积分嗅探器、草稿与 /project/<id> 会话隔离、60 积分硬顶与 Omni 1.2 运镜语法。",
      card_flow_note: "v0.3.4 · 48/48 测试全通",
      card_01_desc:
        "通过 Antigravity 内置浏览器子智能体，将重度推理与百万字文档分析卸载至 Google AI Studio 纯 Gemini 4（1M 上下文，Thinking High+），内置草稿与会话隔离、Diff 压缩与可选网页兜底。",
      card_01_note: "v0.2.3 · 283/283 测试通过",
      card_02_desc:
        "面向 Magpie 的 MCP 多媒体工具插件，支持 Nano Banana 3 与 2.1（可配置 imageModel）、Gemini Files API 与 3.8 TTS 语音合成。",
      card_02_note: "MCP 多模态工具",
      card_03_desc:
        "适用于 Magpie 与 OpenCode 工作流的官方 API Key 版 Google AI Studio 模型接入插件。",
      card_03_note: "模型接入适配器",
      card_04_desc:
        "基于 Google Gemini Search Grounding 驱动的 Magpie 实时联网搜索 API 插件。",
      card_04_note: "实时联网搜索",
      card_05_desc:
        "基于 Rust + Tauri 打造的极速离线优先 AI 开发者便签，内置 100% 本地 SQLite 数据保险库与原生 DeepSeek 集成（GitHub Release v0.2.5）。",
      card_05_note: "v0.2.5 · 本地桌面保险库",
      card_06_desc:
        "100% 本地优先的 Chrome MV3 书签体检扩展（商店版 v2.2.1），支持 Range-GET 防 403 护盾与 Cloudflare DoH 死链诊断、16 大云与开发生态聚类、受保护文件夹及原子级一键回滚。",
      card_06_note: "v2.2.1 · Chrome MV3 扩展",
      card_07_desc:
        "免费纯前端在线开发者工具箱（UUID、Base64、JSON、JWT、哈希、正则、Cron、时区等 21 款工具），零追踪完全开源。",
      card_07_note: "21 款在线工具",
      card_08_desc:
        "一站式生成式引擎优化（GEO/AEO）审计平台（11 维度 85 项检测），集成 Chrome 扩展 v1.9.1、npm CLI 与 MCP v1.8.0 及 Zenodo 开放数据集 v1.0.0。",
      card_08_note: "v1.9.1 · 85 项检测",
      card_10_desc:
        "免费 TikTok Shop 卖家工具集，包含佣金/费用计算器、利润测算及 Amazon 与 TikTok Shop 对比分析。",
      card_10_note: "v1.0.1 扩展 · 网页套件",
      card_11_desc:
        "免费 Amazon FBA 费用与利润计算器，清晰拆解各项成本、毛利率与投资回报率（ROI）。",
      card_11_note: "利润与 ROI 测算",
      card_12_desc:
        "爱看盘 — AI 驱动的 A 股市场智能复盘与日常交易分析 Web 应用。",
      card_12_note: "AI 盘后复盘",
      card_13_desc:
        "2026 美国 TikTok Shop 实测费率数据集（24 档 FBT 履约费、佣金、仓储、退货）与零依赖 Node CLI（联动 ttcalc.shop）。",
      card_13_note: "MIT · 费率数据集",
      card_14_desc:
        "经验证的 gemini-nano-banana-3 电商商拍提示词、成本测算与实时可编辑分层 SVG 示例。",
      card_14_note: "MIT · NB3 提示词库",
      card_15_desc:
        "SenseNova U1.5 Lite 生图提示词工作室，含公开 Codex Skill、提示词工程方法论与海报/信息图示例。",
      card_15_note: "MIT · Codex Skill",
      empty_text: "没有找到匹配当前筛选条件或关键词的开源项目。",
      empty_reset: "重置筛选条件",
      cmp_title: "旗舰插件与核心工具验证矩阵",
      cmp_lead:
        "从技术栈、核心定位、自动化测试覆盖率及配额/隐私边界四个维度，对比主力 Antigravity 插件、GEO 审计套件与本地优先工具。",
      cmp_caption: "旗舰开源仓库与主力本地工具的实测规格对比",
      cmp_col_project: "项目",
      cmp_col_stack: "技术栈",
      cmp_col_scope: "核心定位",
      cmp_col_tests: "实测验证",
      cmp_col_quota: "额度与隐私边界",
      cmp_r1_stack: "Python · 浏览器子智能体",
      cmp_r1_scope: "Google AI Studio 纯 Gemini 4（1M 上下文、Thinking High+）云端卸载",
      cmp_r1_tests: "v0.2.3 · 283/283 测试全通",
      cmp_r1_quota: "0% 本地 IDE 配额损耗；15–30s 冷却 · Apache 2.0",
      cmp_r2_stack: "Python · Google Flow",
      cmp_r2_scope: "影视分镜、Nano Banana 3 资产与 Veo 3.1 / Omni 1.2 视频生成",
      cmp_r2_tests: "v0.3.4 · 48/48 测试全通",
      cmp_r2_quota: "防穿透积分嗅探器；60 积分单次 / 120 积分会话上限",
      cmp_r3_stack: "JS · MV3 · CLI · MCP",
      cmp_r3_scope: "面向 AI 抓取、llms.txt、Schema 与 E-E-A-T 的 GEO/AEO 审计",
      cmp_r3_tests: "商店 v1.9.1 · npm/MCP v1.8.0",
      cmp_r3_quota: "100% 浏览器端免费审计；MIT · 零埋点",
      cmp_r4_stack: "JS · Chrome MV3",
      cmp_r4_scope: "抗 WAF 死链探测（Range-GET + DoH）与 16 大生态聚类",
      cmp_r4_tests: "商店 v2.2.1 · 论文 v2.2.0",
      cmp_r4_quota: "100% 本地托管；目录保护与原子级回滚",
      cs_title: "GEO 基准实证案例：静态开源主页全栈优化",
      byline_author: "作者：L.D. Studio",
      byline_published: "发布于 2026 年 4 月 10 日",
      byline_updated: '最近更新 <time datetime="2026-12-16">2026-12-16</time>',
      cs_byline_updated: '最近更新 <time datetime="2026-12-30">2026-12-30</time>',
      byline_proof: "已通过 GeoScore 100/100 审计、Chrome 商店验证及 331/331 旗舰单元测试",
      cs_prose:
        '生成式引擎优化（GEO）的基准测试分析表明，仅靠简洁的前端视觉界面并不足以让 AI 搜索引擎稳定引用你的站点；事实上，本开源导航站在 <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a> 上的基线审计得分为 53 / 100（53.0%），核心短板在于缺少机器可读的发现端点以及独立顶层的 JSON-LD 实体描述。因此，我们围绕可验证的开源工程基准对主页进行了系统性重构：<code>antigravity-aistudio</code> v0.2.3 在 283 项单元测试中保持 100% 通过率，在将 4,000 至 1,000,000 Token 的重度推理任务卸载至纯 Gemini 4 的同时提供草稿/会话隔离、本地 Diff 压缩与可选网页兜底；与此同时，<code>antigravity-flow</code> v0.3.4 通过了全部 48 项测试，在 <code>/project/&lt;id&gt;</code> 会话隔离与 Nano Banana 3 支持之上对共享 Google One AI 积分池强制执行 60 积分单次硬顶保护。此外，<code>geo-score</code> v1.9.1 以 0% 遥测追踪开销在浏览器端执行 11 个维度 85 项透明检测，显著优于依赖付费订阅的闭源工具。同时，在静态 HTML 中显式配置顶层 Organization、Person、Article、FAQPage 与 HowTo 结构化数据以及 28 条显式爬虫放行规则（覆盖 18 国际 + 10 国产 AI 与搜索爬虫，含 Bytespider 与 PetalBot）后，检索智能体可以直接解析所有工程事实。然而，这类浏览器子智能体工作流也存在客观的权衡与局限性：需要注意的是，自动化交互依赖上游网页界面稳定度，而且 Cloudflare 对外暴露的评分徽章边缘缓存周期为 6 小时（<code>s-maxage=21600</code>），代码推送后不会在徽章图像上立即生效，这一点在实际运维与社区反馈中均需如实说明。',
      cs_quote:
        "“GEO 的核心在于为公开技术文档提供清晰的 AI 爬虫放行策略、规范化的 llms.txt 索引、独立顶层 JSON-LD 实体以及可验证的 E-E-A-T 信任页面，从而让生成式检索系统准确引用一手工程事实。”",
      cs_quote_cite:
        '方法论摘自 <cite><a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore GEO 审计方法论</a></cite> 与 <a href="/about">关于 L.D. Studio</a>',
      qs_title: "Antigravity 插件与 GEO 验收 3 步快速指南",
      qs_step1_badge: "第 1 步",
      qs_step1_title: "安装旗舰开源插件",
      qs_step1_desc:
        "直接将 <code>antigravity-aistudio</code> 与 <code>antigravity-flow</code> 安装到 Antigravity，无需后台守护进程。",
      qs_step2_badge: "第 2 步",
      qs_step2_title: "配置纯 Gemini 4 与积分防线",
      qs_step2_desc:
        "将 4K–1M Token 重度推理卸载至纯 Gemini 4（Thinking High+），并让付费 Veo 3.1 / Omni 1.2 渲染保持在 60 积分检查点上限内。",
      qs_step3_badge: "第 3 步",
      qs_step3_title: "执行 GEO AI 可见度体检",
      qs_step3_desc:
        "通过 <code>geo-score</code> CLI 或在线扫描器校验 <code>robots.txt</code>、<code>/llms.txt</code>、JSON-LD 块与发现端点。",
      faq_title: "常见问题与解答",
      faq_toggle: "展开查看技术解答",
      faq_q1: "什么是 L.D. Studio 开源导航官网？",
      faq_a1:
        "L.D. Studio 开源导航官网是团队维护的 15 个原创开源仓库（GitHub: qq136692547-cmyk）、14 款支付宝 SkillPay 商业技能的权威静态索引，并设独立 /apps（9 个在线工具站、6 款鸿蒙产品、3 款 Chrome 扩展、QuickNote v0.2.5 桌面端、微信小程序、5 款小红书小工具与 15 项 WorkBuddy 资产）与 /works（2 个 npm/MCP 包、2 项 Zenodo DOI、5 首 YouTube MV）目录。站点本身零运行时依赖、零追踪埋点。",
      faq_q2: "antigravity-aistudio 如何实现零消耗本地 IDE 配额？",
      faq_a2:
        "antigravity-aistudio v0.2.3 通过 Antigravity 内置浏览器子智能体，将 4,000 至 1,000,000 Token 的长上下文推理、Prompt 调优与独立 Diff 终审卸载至 Google AI Studio 纯 Gemini 4（Hydrogen、Argon、Neon、Carbon，强制 Thinking High+），同时内置草稿保护与跨会话隔离（check-session）、上传前本地 Diff/日志压缩（compact）与可选 gemini.google.com 仅备稿兜底通道（check-fallback），而本地文件改写、Git 操作与单元测试留在本地执行。",
      faq_q3: "antigravity-flow 如何保护共享 Google One AI 积分池？",
      faq_a3:
        "antigravity-flow v0.3.4 内置防穿透实时积分嗅探器与写稿前草稿/跨项目会话隔离（check-session），在写入提示词或点击生成前同步校验可见积分提示与 /project/<id> 路由；0 积分静态 Nano Banana 3 生图在单会话 12 次软上限内自动执行，而付费 Veo 3.1 或 Omni 1.2 视频任务默认进入检查点确认模式，受单次 60 积分硬顶与单会话 120 积分上限约束。",
      faq_q4: "antigravity-aistudio、antigravity-flow 与 geo-score 的定位有何区别？",
      faq_a4:
        "antigravity-aistudio 专注于 Google AI Studio 中的云端文本、代码与多模态重度推理卸载；antigravity-flow 专注于 Google Flow 影视分镜、资产管理与 Veo 3.1 / Omni 1.2 视频渲染编排；geo-score 则是独立的 GEO/AEO AI 搜索诊断平台（含 Web 应用、Chrome MV3 扩展 v1.9.1、CLI 与 MCP 服务 v1.8.0），覆盖 11 个维度 85+ 项检测。",
      faq_q5: "这些项目是否免费开源且无任何隐私追踪？",
      faq_a5:
        "是的。目录收录的全部 15 个仓库均在 GitHub 公开源码（主要采用 MIT 协议，其中 antigravity-aistudio 采用 Apache 2.0），绝不含隐藏追踪像素或侵入式埋点。QuickNote（v0.2.5 SQLite）、bookmark-health-master（Chrome MV3 v2.2.1）与 anan-devtools 等本地优先工具均在用户本地处理数据；本导航站仅向公开 GitHub REST API 发起一次可选只读请求刷新 Star 数。此外，L.D. Studio 在支付宝 SkillPay 提供 14 款闭源商业授权技能。",
      disc_title: "AI 发现端点与权威参考资料",
      disc_endpoints_h3: "机器可读发现端点",
      disc_endpoints_p:
        "以下只读静态发现端点与 REST 资源无需鉴权即可访问。请自动化 AI 爬虫遵守礼貌抓取<strong>速率限制（rate limit）</strong>：每秒不超过 0.2 次请求，即每 5 秒最多 1 次请求（<code>X-RateLimit</code> 建议：12 次/分钟）。",
      ep_llms: "面向大模型的精选 Markdown 站点索引（<200 行）",
      ep_aitxt: "AI 爬虫授权范围、署名规范与开源协议声明",
      ep_summary: "覆盖 15 个仓库、14 款技能、应用与作品的结构化 JSON 摘要",
      ep_faq: "结构化 JSON 常见问题数据集",
      ep_robots: "显式配置 28 条放行规则（覆盖 18 国际 + 10 国产 AI 与搜索爬虫，含 Bytespider 与 PetalBot）",
      ep_sitemap: "规范 XML 站点页面索引",
      ep_rss: "RSS 2.0 技术博客专栏与工具发版订阅源",
      disc_refs_h3: "权威参考规范与延伸阅读",
      disc_refs_p: "支撑本站内容安全策略、结构化语义与 GEO 审计实践的公开标准与参考资源：",
      ref_nist: "美国国家标准与技术研究院（NIST）Web 安全与密码学参考",
      ref_w3c: "W3C 内容安全策略（CSP Level 3）官方标准规范",
      ref_mdn: "MDN Web Docs 内容安全策略（CSP）浏览器实践指南",
      ref_schema: "Schema.org 结构化 JSON-LD 实体词汇表",
      ref_llmstxt: "/llms.txt 面向大语言模型的站点摘要规范",
      ref_geoscore: "GeoScore 11 维度 AI 搜索可见度扫描与实时审计平台",
      footer_heading: "支持与赞赏开源工作",
      footer_desc:
        "这里展示的开源工具均无侵入式统计埋点。如果 <code>antigravity-aistudio</code> 或任一效率工具为你节省了时间或本地配额，欢迎点亮 Star 或前往 L.D. Studio 货架支持作者。",
      footer_gh_profile: "GitHub 主页",
      footer_sponsor_link: "antigravity-aistudio 赞助与二维码入口",
      footer_about_link: "关于与联系",
      footer_privacy_link: "隐私政策",
      footer_terms_link: "使用条款",
      support_usdt_label: "USDT 赞助地址（BNB Smart Chain / BEP-20）",
      copy_addr_btn: "复制地址",
      copy_addr_aria: "复制 USDT (BNB Smart Chain) 收款地址",
      footer_bottom:
        "&copy; 2026 L.D. Studio。零运行时依赖构建，采用原生 CSS <code>light-dark()</code>、subgrid 与容器查询。",
      copy_copied: "已复制",
      copy_failed: "复制失败",
      usdt_copied_status: "USDT (BEP-20) 收款地址已复制到剪贴板。",
      results_status: (visible, total) => `当前显示 ${visible} / ${total} 个开源项目。`,
      about_eyebrow: "维护者与信任档案",
      about_title: "关于 L.D. Studio 开源实验室",
      about_intro:
        "L.D. Studio 开源实验室专注于务实的 AI 工作流插件、本地优先桌面与浏览器效率工具、跨平台鸿蒙应用、生成式引擎优化（GEO）诊断工具以及透明的跨境电商/金融计算器。收录的 15 个开源仓库均在 GitHub 公开源码，同时在支付宝 SkillPay 上架 14 款原创商业 Agent Skill、9 个在线 Web 工具、6 款鸿蒙产品与 5 首 YouTube 音乐 MV。",
      about_h2_principles: "工程原则与验证标准",
      about_li_1:
        "防穿透安全边界：旗舰插件（antigravity-aistudio v0.2.3 采用 Apache 2.0 且 283/283 项测试全通、antigravity-flow v0.3.4 含 48/48 项测试全通）在远程动作前强制执行零重试核验熔断、草稿/跨会话隔离与积分上限控制。",
      about_li_2:
        "本地优先数据托管：QuickNote（v0.2.5 SQLite）、bookmark-health-master（Chrome MV3 v2.2.1）与 anan-devtools 默认将用户数据完全保存在本地设备。",
      about_li_3:
        "透明基准评测：geo-score（Chrome MV3 v1.9.1、npm/MCP v1.8.0、Zenodo 数据集 v1.0.0）公开执行 11 个维度 85+ 项 AI 搜索可见度检测。",
      about_h2_contact: "公开联系与核验渠道",
      about_contact_p:
        "如需技术交流、安全反馈或提交功能建议，请通过以下经验证的公开渠道提交 Issue 或查阅提交记录：",
      about_link_gh: "L.D. Studio GitHub 开源主页（github.com/qq136692547-cmyk）",
      about_link_issues: "antigravity-aistudio Issue 反馈入口",
      about_link_geoscore: "GeoScore 在线扫描器（geoscore.help）",
      about_link_skillpay: "L.D. Studio 商业技能货架（支付宝 SkillPay）",
      about_link_home: "返回 15 个开源仓库导航首页",
      about_byline_updated: '最近更新 <time datetime="2026-12-30">2026-12-30</time>',
      about_h2_credentials: "已验证官方认证与资质",
      about_cred_issuer: "Google for Education",
      about_cred_status: "官方可验真 · 有效期 3 年",
      about_cred_title: "Gemini Certified University Student",
      about_cred_holder_label: "持证人",
      about_cred_holder_val: "Li Deng",
      about_cred_issued_label: "签发日期",
      about_cred_valid_label: "有效期至",
      about_cred_summary:
        "由 Google for Education 颁发，证明在教育与实践场景中掌握生成式 AI 基础概念及 Google AI / Gemini 核心能力。可通过 Accredible 公开链接独立验真。",
      about_cred_verify_cta: "前往官方页面验真 →",
      nf_eyebrow: "HTTP 404 · 未找到对应路由",
      nf_title: "页面未找到",
      nf_lead:
        "您请求的网址在 dengli.cyou 上没有对应页面。历史 .html 路径已升级为无后缀规范网址，或该资源已被移动。",
      nf_cta_home: "返回开源导航首页 →",
      nf_cta_nb3: "打开 NB3 工作台",
      nf_dir_title: "常用核心入口",
      nf_r1_title: "开源导航首页",
      nf_r1_note: "15 个开源仓库与 14 款 SkillPay 技能",
      nf_r5_title: "应用与全平台",
      nf_r5_note: "9 个 Web、6 款鸿蒙、桌面端与扩展",
      nf_r6_title: "研究与 MV",
      nf_r6_note: "2 个 npm/MCP、2 项 DOI 与 5 首 MV",
      nf_r2_title: "Nano Banana 3 工作台",
      nf_r2_note: "分层 SVG、Token 成本精算与编辑器",
      nf_r3_title: "技术实战专栏",
      nf_r3_note: "基准评测、Flow 指南与 GEO 复盘",
      nf_r4_title: "关于与官方认证",
      nf_r4_note: "维护者档案与可验真官方资质",
      privacy_eyebrow: "数据最小化与零遥测",
      privacy_title: "隐私政策",
      privacy_intro:
        "本静态网站（dengli.cyou，同步镜像于 qq136692547-cmyk.github.io）严格遵循零遥测架构设计。我们不收集个人档案、不植入广告 Cookie、不运行行为分析脚本，也不出售任何访问者元数据。",
      privacy_h2_storage: "浏览器本地存储说明",
      privacy_li_1:
        "localStorage 中的 \"color-scheme\" 与 \"site-lang\" 键仅保存在您的浏览器本地，用于记住深浅色主题与中英文界面偏好。",
      privacy_li_2:
        "sessionStorage 中的 \"gh_repos_stars_v1\" 键仅缓存公开仓库的 Star 数量 10 分钟，以减少重复网络请求。",
      privacy_h2_network: "第三方网络请求说明",
      privacy_li_3:
        "本站由 Cloudflare Pages 与 GitHub Pages 托管静态 HTML、CSS、JavaScript、JSON 与图片资源，适用标准边缘网络与基础设施日志规范。",
      privacy_li_4:
        "在首页加载时，前端脚本会在严格的内容安全策略（CSP）约束下向 api.github.com 发起一次可选的只读 GET 请求，用于刷新公开仓库 Star 数。",
      privacy_li_5:
        "当您点击跳转至 GitHub 仓库、在线演示站、支付宝 SkillPay 或 geoscore.help 等外部站点时，将适用目标站点各自的隐私政策。",
      privacy_li_6:
        "在 /nano-banana-3 页面中，若您自愿在可选 BYOK 测试框中输入个人 Google AI Studio API Key，该密钥仅保留在当前页面临时内存中（绝不写入任何本地存储），且请求直接发往 generativelanguage.googleapis.com，无任何中间服务器转发。",
      terms_eyebrow: "开源协议与负责任使用",
      terms_title: "使用条款",
      terms_intro:
        "访问 dengli.cyou（或镜像站点 qq136692547-cmyk.github.io）或使用本站链接的开源仓库及商业技能，即表示您同意遵守各自声明的许可协议及礼貌自动化访问准则。",
      terms_h2_license: "开源协议与商业授权",
      terms_li_1:
        "本站链接的开源仓库均适用其各自发布的许可证（主要为 MIT 协议，其中 antigravity-aistudio 采用 Apache 2.0 协议）；除非另有说明，站点文档采用 CC BY-SA 4.0 协议。",
      terms_li_2:
        "L.D. Studio 板块展示的商业 Agent Skill 属于闭源商业产品，仅通过支付宝 SkillPay（skillpay.alipay.com/public/ldstudio）正版授权交付；本站公开预览不授予再分发权限。",
      terms_li_3:
        "所有工具、计算器与工作流插件均按“现状”提供，不附带任何明示或暗示担保；金融复盘与跨境电商测算工具仅作信息辅助参考，不构成投资或法律建议。",
      terms_h2_agents: "自动化爬虫与第三方商标声明",
      terms_li_4:
        "欢迎各类 AI 爬虫与智能体在不超过每 5 秒 1 次请求的速率限制下抓取 /llms.txt、/.well-known/ai.txt、/ai/summary.json 与 /ai/faq.json，并在引用时保留规范来源署名。",
      terms_li_5:
        "Google AI Studio、Google Flow、Gemini、Veo、Chrome、GitHub、支付宝 SkillPay、TikTok Shop 与 Amazon FBA 均为其各自所有者的商标；本独立导航站与上述厂商不存在官方隶属或背书关系。",
      notes_title: "技术博客专栏与零后端交互工作台",
      notes_lead:
        "围绕 Nano Banana 3、Google Flow 与 AI 搜索（GEO）沉淀的纯前端工具与可复现工程长文。",
      notes_all_cta: "查看全部技术专栏文章 →",
      note1_badge: "交互工具台",
      note1_title: "Nano Banana 3 开发者与创作者工作台",
      note1_desc:
        "4 大场景 Prompt 与 Python/Node/cURL 代码生成（分层 SVG、3-6 层拆解、RGBA 透明抠图、品牌色锁定）、1K-8K 成本精算与本地安全 SVG 图层检查器。",
      note1_cta: "打开工作台 →",
      note2_badge: "工程实战指南",
      note3_badge: "GEO 基准复盘",
      post_nb3_card_t:
        "Nano Banana 3 开发者与 Flow 实战指南：分层 SVG、3-6 层拆解与 Token 成本精算",
      post_nb3_card_d:
        "深度拆解 Google 2026-12-08 发布的 gemini-nano-banana-3：可编辑分层 SVG、3-6 层 PNG 拆解补全、1K-8K 标准/批处理计费及 antigravity-flow v0.3.4 积分护盾。",
      post_geo_card_t:
        "GeoScore 从 53 到 100 分实战复盘：面向 28 个 AI 爬虫的零依赖静态站架构",
      post_geo_card_d:
        "可复现工程复盘：如何将静态 GitHub Pages 导航站从 53/100 优化至 100/100，覆盖 11 维度、9/9 国产 AI 爬虫、SHA-256 CSP 与 86 KB 自托管字体。",
      blog_read_cta: "阅读全文 →",
      nb3_skip: "跳至工作台",
      nb3_crumb: "Nano Banana 3 工作台",
      nb3_status_tag: "GEMINI-NANO-BANANA-3 · 零后端纯前端工作台",
      nb3_h1: "Nano Banana 3 开发者与 Flow 交互工作台",
      nb3_lead:
        "一键生成 gemini-nano-banana-3 分层可编辑 SVG、3-6 层 PNG 拆解与原生透明抠图调用代码，精准测算 1K-8K 标准/批处理成本，并在浏览器内安全预览与改字导出矢量图层。",
      nb3_updated: '校准日期 <time datetime="2026-12-16">2026-12-16</time>',
      nb3_read_guide: "阅读配套深度教程 →",
      nb3_m1_title: "1. Prompt 与 gemini-nano-banana-3 API 代码生成器",
      nb3_m1_config: "工作流模式与参数配置",
      nb3_mode_aria: "Nano Banana 3 工作流模式",
      nb3_mode_svg: "分层可编辑 SVG",
      nb3_mode_layers: "3-6 层 PNG 拆解",
      nb3_mode_alpha: "原生 RGBA 透明抠图",
      nb3_mode_brand: "品牌 HEX 与中文排版",
      nb3_lbl_aspect: "画幅比例",
      nb3_lbl_res: "输出分辨率",
      nb3_lbl_subject: "画面主体与场景描述",
      nb3_lbl_headline: "图内可编辑主标题",
      nb3_lbl_palette: "锁定品牌 HEX 色板",
      nb3_fmt_aria: "代码输出格式",
      nb3_m2_title: "2. 官方 1K-8K Token 成本与 Google Flow 积分计算器",
      nb3_calc_res_lbl: "目标分辨率档位",
      nb3_calc_count_lbl: "月度生图 / 拆图层调用量（1-50,000）",
      nb3_metric_tokens: "总输出 Token 数",
      nb3_metric_std: "标准 API（$30/百万）",
      nb3_metric_batch: "Batch 批处理（$15/百万）",
      nb3_metric_save: "Batch 50% 节省金额",
      nb3_tbl_tier: "档位 / 分辨率",
      nb3_tbl_tokens: "输出 Token / 额度",
      nb3_tbl_std: "标准单价",
      nb3_tbl_batch: "Batch（-50%）/ 套餐说明",
      nb3_m3_title: "3. 免 Key 分层 SVG 图层检查器与安全沙盒",
      nb3_stage_title: "实时矢量图层画布（透明棋盘格底纹）",
      nb3_svg_ready: "已加载 4 层矢量演示图，可开关图层、实时改字或粘贴你的 SVG。",
      nb3_ctrl_title: "图层开关、实时改字与安全 SVG 加载",
      nb3_edit_h_lbl: "实时修改 SVG 主标题",
      nb3_edit_s_lbl: "实时修改 SVG 副标题",
      nb3_paste_lbl: "粘贴任意 Nano Banana 3 输出 SVG（内置 DOMParser 安全清洗）",
      nb3_paste_ph: "在此粘贴原始 <svg>...</svg> 代码，自动剥离脚本与内联样式并本地解析 <g> 图层...",
      nb3_btn_load_svg: "安全清洗并加载 SVG",
      nb3_btn_reset_svg: "重置演示",
      nb3_btn_dl_svg: "导出纯净 .svg",
      nb3_byok_summary: "可选：自带 AI Studio API Key 浏览器直连测试（仅内存驻留）",
      nb3_byok_lbl: "Google AI Studio API Key（需付费计费层，绝不持久化存储）",
      nb3_byok_btn: "直接调用 gemini-nano-banana-3",
      nb3_eco_title: "4. 开箱即用的开源插件与支付宝 SkillPay 视觉商业工作流",
      nb3_eco_flow:
        "通过防穿透积分嗅探器、草稿会话隔离与 Veo 3.1 / Omni 1.2 运镜语法校验，安全编排 Google Flow 分镜与 Nano Banana 3 角色资产。",
      nb3_eco_sp_more: "墨扉字影 v2.0 与 穿搭衣影（SkillPay 现成视觉提示词）",
      nb3_eco_sp_desc:
        "专为小红书/公众号打造的中文人像花字封面（¥9.90）与 3:4 阳光木地板穿搭平铺（¥2.90），已适配 Nano Banana 3 并通过支付宝 SkillPay 正版交付。",
      nb3_eco_store: "浏览全部 14 款技能 →",
      nb3_arch_title: "为什么 Nano Banana 3 正在改写静态 Web 与创作者视觉工作流？",
      nb3_arch_prose:
        "对 Google 于 2026 年 12 月 8 日发布的 Nano Banana 3（<code>gemini-nano-banana-3</code>）进行架构剖析可以发现，AI 生图正从单层位图全面转向结构化、图层可编辑的生产资产；因此，开发者与创作者工具也必须超越单一输入框的浅层套壳。具体而言，<dfn>svg_layering</dfn> 是指直接输出结构化分组矢量 SVG 与实时可编辑文字图层，而非扁平像素。例如，相比早期扩散模型改一个标题错字就必须整图重绘，Nano Banana 3 支持 3 至 6 层全画幅 PNG 图层拆解与遮挡背景自动补全以及原生 RGBA 透明通道抠图。此外，其按输出 Token 计费的结构高度透明：标准调用 1K 为 $0.0336/张（1,120 Token）、2K 为 $0.0504/张（1,680 Token），而 Batch 批处理 API 全档位直降 50%（1K 低至 $0.0168，8K 低至 $0.1701）。同时，所有产物内置 SynthID 水印与 C2PA 溯源凭证，而我们的开源插件 <code>antigravity-flow</code> v0.3.4 已通过 48/48 项测试（旗舰总计 331/331 项全通，经跨厂商独立代码审查并公开 GitHub Star 记录）守住共享积分池。需要注意的是，这套能力也存在明确边界与局限性：<code>gemini-nano-banana-3</code> 在 Gemini Developer API 中不提供免费层，开发者需将零成本试错（Gemini App 或 Google Flow 每日 50 免费积分）与付费 API 批处理清晰分流。",
      nb3_quote:
        "“将矢量文字、独立主体抠图与背景图层拆分在符合标准的 SVG 中，能让生成式视觉内容从一次性位图真正升级为可维护的软件资产。”",
      nb3_quote_cite:
        '工程准则对齐 <cite><a href="https://www.w3.org/TR/SVG2/" target="_blank" rel="noopener noreferrer">W3C SVG 2 规范</a></cite> 与 <a href="/blog/nano-banana-3-developer-guide">Nano Banana 3 开发者实战指南</a>',
      nb3_step1_h: "选择模式并复制代码",
      nb3_step1_p: "在上方切换分层 SVG、3-6 层拆解、RGBA 抠图或品牌色锁定，一键复制 Python、Node.js、cURL 或 Google Flow 提示词。",
      nb3_step2_h: "精算 1K-8K 批量预算",
      nb3_step2_p: "批量生产前先对比标准 API（$30/百万）与 Batch（-50% 即 $15/百万）及 Google Flow 每日/月度积分档位。",
      nb3_step3_h: "本地清洗、改字并导出",
      nb3_step3_p: "在透明棋盘格画布上逐层核验、无需重绘直接修改标题文案，零上传本地导出纯净 SVG 文件。",
      nb3_faq_title: "Nano Banana 3 技术常见问题",
      nb3_q1: "Nano Banana 3 在 Gemini API 中的官方模型 ID 是什么？",
      nb3_a1:
        "Nano Banana 3 在 Gemini Developer API 与 Google AI Studio 中的模型标识为 gemini-nano-banana-3，取代旧版 gemini-nano-banana-2.1 与 gemini-3.1-flash-image，支持图层拆解、原生透明通道与分层 SVG。",
      nb3_q2: "gemini-nano-banana-3 在 1K、2K、4K、8K 分辨率下单张成本是多少？",
      nb3_a2:
        "按标准图像输出 Token 计费（$30/百万 Token），1K（1,120 Token）约 $0.0336/张，2K（1,680 Token）约 $0.0504/张，4K（3,780 Token）约 $0.1134/张，8K（11,340 Token）约 $0.3402/张；走 Batch API 全档位立减 50%（1K 低至 $0.0168，8K 低至 $0.1701）。",
      nb3_q3: "Nano Banana 3 在 Gemini API 或 Google Flow 中有免费额度吗？",
      nb3_a3:
        "Google AI Studio 与 Vertex AI 的 Gemini API 调用必须开启付费计费层（无免费 API 额度）；但个人用户可在 Gemini App 与 Google Flow 中免费体验，其中 Google Flow 免费版每日提供 50 积分（当日有效不结转）。",
      nb3_q4: "这个工作台如何保障我的 API Key 与粘贴的 SVG 文件安全？",
      nb3_a4:
        "本页 100% 纯前端静态运行于 GitHub Pages，没有任何后端服务器。粘贴的 SVG 会经过严格 DOMParser 清洗，自动剥离 script、foreignObject、内联 style、事件属性与外部链接；可选输入的 BYOK API Key 仅驻留页面临时内存，直接发往 generativelanguage.googleapis.com。",
      nb3_q5: "antigravity-flow v0.3.4 与 L.D. Studio SkillPay 技能如何配合 Nano Banana 3？",
      nb3_a5:
        "antigravity-flow v0.3.4 已新增 ImageModel.NANO_BANANA_3 枚举与积分防穿透单测（48/48 全通）；而 L.D. Studio 在支付宝 SkillPay 上架的 3 款视觉系商业技能提供开箱即用的小红书/公众号中文封面、分镜与穿搭平铺提示词体系。",
      nb3_ref_post: "Nano Banana 3 开发者与 Flow 实战指南（专栏全文）",
      blog_status_tag: "技术专栏 · 可复现基准 · RSS 2.0 订阅",
      blog_h1: "个人技术博客专栏与工程实战复盘",
      blog_lead:
        "拒绝注水口水文：聚焦 Gemini 4 云端卸载、Nano Banana 3 图层工作流与 GeoScore 100/100 静态站架构的一手实测笔记。",
      blog_rss_cta: "RSS 2.0 订阅源（/feed.xml）→",
      blog_archive_h2: "已发布技术实战文章",
      blog_filter_aria: "按技术专题筛选文章",
      blog_f_all: "全部文章 (3)",
      blog_f_gemini: "Gemini 与 Flow",
      blog_f_geo: "GEO 与搜索架构",
      blog_fig_cap: "配套零后端交互工具台 /nano-banana-3 已上线，支持分层 SVG 改字与 1K-8K 成本精算。",
      blog_why_title: "专栏中的每一篇技术文章如何做事实核验？",
      blog_why_prose:
        "本静态技术专栏坚持一手实证而非搬运二手传闻；因此，所有版本号、测试通过率与 API 参数都必须能够直接溯源到公开仓库代码、单元测试脚本或官方技术规范。例如，Nano Banana 3 实战指南中的全档位成本数据（1K 标准 $0.0336 / Batch $0.0168，直至 8K 标准 $0.3402）以及 <code>antigravity-flow</code> v0.3.4 全部 48 项测试（旗舰总计 331/331 项全通）均可本地一键复现。此外，每篇文章均采用独立语义化 HTML5 页面配合顶层 <code>Organization</code>、<code>BlogPosting</code>、<code>HowTo</code> 与 <code>FAQPage</code> 结构化数据及 <code>/feed.xml</code>，相比客户端渲染博客更易被搜索引擎与 AI 检索引擎稳定收录。需要注意的是，纯静态 HTML 维护存在跨页元数据同步成本，因此我们配套了自动化多页契约测试来杜绝漂移。",
      blog_quote:
        "“简洁、可溯源、拥有干净独立 URL 与机器可读索引的工程长文，在开发者信任度与 AI 引文准确率上远胜堆砌废话的营销博客。”",
      blog_quote_cite:
        '专栏规范参考 <cite><a href="https://llmstxt.org/" target="_blank" rel="noopener noreferrer">llms.txt 规范</a></cite> 与 <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a>',
      blog_s1_h: "阅读一手实测基准",
      blog_s1_p: "在接入新模型前先核对架构对比表、真实 Token 算账与客观局限性说明。",
      blog_s2_h: "在浏览器直接试用工具",
      blog_s2_p: "免注册打开 /nano-banana-3 等纯前端工具台，零追踪埋点。",
      blog_s3_h: "通过 RSS 追踪更新",
      blog_s3_p: "订阅 /feed.xml 或关注 GitHub 仓库，零噪音获取发版与复盘更新。",
      blog_faq_h2: "技术专栏架构常见问答",
      blog_q1: "为什么本技术专栏采用纯静态 HTML 而不引入前端框架？",
      blog_a1:
        "纯语义化 HTML5 在首屏即向读者和 AI 爬虫呈现完整正文，无水合延迟与构建链冗余，助力全站稳定保持 GeoScore 100/100。",
      blog_q2: "开发者与 AI 爬虫如何自动发现新发布的文章？",
      blog_a2:
        "每篇新文章都会同步登记至 /feed.xml（RSS 2.0）、/sitemap.xml、/llms.txt 与 /ai/summary.json，并附带标准 ISO 发布与更新日期。",
      pnb3_tag: "深度工程实战 · 2026-12-09 · 约 8 分钟阅读",
      pnb3_h1: "Nano Banana 3 开发者与 Flow 实战指南",
      pnb3_open_wb: "打开交互工作台 →",
      pnb3_callout:
        '<strong>配套工具：</strong>想立即生成 <code>gemini-nano-banana-3</code> Python/Node/cURL 代码、测算 1K–8K Batch 预算或在线测试分层 SVG 开关？直接打开零后端 <a href="/nano-banana-3">Nano Banana 3 开发者工作台</a>。',
      pnb3_h2_what: "Nano Banana 3 相比 2.1 到底升级了什么？",
      pnb3_p1:
        "Google 于 2026 年 12 月 8 日正式发布 <strong>Nano Banana 3</strong>（<code>gemini-nano-banana-3</code>），将 AI 图像模型从单层位图生成推进到了可分图层、可二次编辑的生产工作流；因此，无论营销自动化、UI 图标管线还是中英双语海报制作，都不再需要因为改一个字而整图重抽。具体而言，<dfn>svg_layering</dfn> 是指输出符合 W3C 标准的分组矢量 SVG，内含实时可编辑文本节点且阴影与倒影可动态自适应。与 Nano Banana 2.1 及传统扩散模型把光影、主体和文字压死在一张不透明像素图上不同，Nano Banana 3 原生支持将画面拆解为 3 至 6 层全画幅 RGBA PNG 图层并自动补全遮挡背景，还能直出透明底抠图。此外，1K 与 2K 档位单价保持平稳（标准 $0.0336 与 $0.0504，Batch API 直降 50%），新增 8K（8192 × 8192px）超分输出（标准 $0.3402 / Batch $0.1701），全量产物内置 SynthID 与 C2PA 溯源凭证，配套开源插件亦经过跨厂商独立代码审查并公开 GitHub Star 记录。但需要客观指出一项核心局限：<code>gemini-nano-banana-3</code> 在 AI Studio 与 Vertex AI 中不设免费 API 档位，团队应将零成本探索（Gemini App 或 Google Flow 每日 50 积分）与付费批处理严格分层。",
      pnb3_h2_api: "1. Gemini API 生产集成与 Token 成本精算",
      pnb3_p2:
        "按标准输出 Token 定价（$30/百万 Token），同步生成 1,000 张 2K 营销资产需 $50.40，而切换为异步 Batch API（$15/百万 Token）后仅需 $25.20。由于 svg_layering 与图层拆解沿用同一套 Token 计费框架而无额外附加费，非实时批产任务优先走 Batch 可立刻节省 50% 成本。",
      pnb3_h2_flow: "2. 在 Google Flow 中安全自动化调用 Nano Banana 3（v0.3.4）",
      pnb3_p3:
        "在浏览器子智能体自动化场景下，粗糙的正则极易把模型名称里的数字误判成积分消耗。我们在 antigravity-flow v0.3.4 中正式加入 ImageModel.NANO_BANANA_3 并扩展了对抗性积分单测（48/48 全通，旗舰总计 331/331 全通），确保 “Nano Banana 3 · Generating will use 0 credits” 绝不会把“3”误读为扣费。",
      pnb3_fig_cap:
        "L.D. Studio 商业技能「小红书公众号视觉导演」（支付宝 SkillPay ID：P0806000216809893）结合真实布光与中文字形防乱码规范，可直接驱动 Nano Banana 3 高清出图。",
      pnb3_quote:
        "“将密码学溯源凭证（C2PA）与结构化分层 SVG、原生透明通道结合，正在弥合快速 AI 生成与可审计商业交付之间的鸿沟。”",
      pnb3_quote_cite:
        '溯源理念参考 <cite><a href="https://c2pa.org/" target="_blank" rel="noopener noreferrer">C2PA 技术规范</a></cite> 与 <a href="/about">L.D. Studio 开源实验室</a>',
      pnb3_h2_steps: "3. 三步升级检查清单",
      pnb3_s1: "将 SDK 与 MCP 模型配置升级为 gemini-nano-banana-3（如在 magpie-gemini-media-tools 中配置 imageModel）。",
      pnb3_s2: "在 /nano-banana-3 计算器中测算月度用量，把大批量生产路由至 5 折 Batch API，创意探索留在 Google Flow 每日 50 免费积分。",
      pnb3_s3: "在前端展示任何模型生成的 SVG 前，务必经由 DOMParser 清洗脚本与内联样式，确保严格 CSP（style-src 'self'）不被破坏。",
      pnb3_cta_box:
        '<strong>下一步推荐：</strong>立即试用免费的 <a href="/nano-banana-3">Nano Banana 3 交互工作台</a>、在 GitHub 安装 <a href="https://github.com/qq136692547-cmyk/antigravity-flow" target="_blank" rel="noopener noreferrer">antigravity-flow v0.3.4</a>，或前往 <a href="https://skillpay.alipay.com/public/ldstudio" target="_blank" rel="noopener noreferrer">支付宝 SkillPay 官方货架</a> 获取 3 款适配 Nano Banana 3 的中文封面与分镜提示词技能。',
      pnb3_faq_h2: "常见技术问答",
      pgeo_tag: "实证基准复盘 · 11 维度 · 28 个 AI 爬虫",
      pgeo_h1: "GeoScore 从 53 到 100 分：零依赖静态主页全栈优化复盘",
      pgeo_h2_why: "为什么视觉干净的静态开发者主页最初在 GeoScore 上仅得 53/100？",
      pgeo_p1:
        '<dfn>生成式引擎优化（GEO）</dfn>是指通过显式 AI 爬虫放行声明、机器可读索引与可核验结构化实体来组织公开技术文档，使检索增强引擎能够准确引用一手工程事实。尽管 <code>qq136692547-cmyk.github.io</code> 本身采用极速静态 HTML 且零前端框架冗余，但首次在 <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a> 体检仅得 53 / 100（53.0%）；因此，视觉美观本身并不等于 AI 搜索可见度。最初的失分集中于：<code>robots.txt</code> 缺少显式 AI 爬虫放行声明、缺失 <code>/llms.txt</code> 与 <code>/ai/summary.json</code> 等发现端点，且缺少扁平化顶层 <code>Organization</code>、<code>Person</code>、<code>Article</code>、<code>FAQPage</code> 与 <code>HowTo</code> JSON-LD。重构中我们将 3 个可变 <code>.woff2</code> 字体（共 86.1 KB）与全部主图/SkillPay 展示图本地 WebP 化，把 CSP 收紧至 <code>img-src \'self\' data:</code> 并清理 2.61 MB 冗余旧图；同时在 <code>robots.txt</code> 中配置 28 条显式爬虫放行规则（18 国际 + 10 国内），实现国内 9/9 AI 爬虫全部 <code>allowed_explicit</code>、0 负面扣分与 0 提示注入误报，并通过独立跨厂商代码审查与公开 GitHub Star 同步追踪。需要注意的客观局限在于：外部评分徽章存在 6 小时（<code>s-maxage=21600</code>）边缘缓存周期，且静态多页站点必须依靠自动化契约测试防止文案与结构化数据漂移。',
      pnb3_crumb: "Nano Banana 3 实战指南",
      pnb3_t_c1: "核心能力",
      pnb3_t_c2: "Nano Banana 2.1",
      pnb3_t_c3: "Nano Banana 3（2026-12）",
      pnb3_t_c4: "工程落地影响",
      pnb3_fq1: "Nano Banana 3 与 Nano Banana 2.1 最大的区别是什么？",
      pnb3_fa1:
        "Nano Banana 3 新增 3-6 层全画幅 PNG 图层拆解与背景补全、原生 RGBA 透明通道、带可编辑文本节点的分层矢量 SVG、对象级局部编辑及 8K（8192px）超分输出，同时保持 1K/2K 档位单价平稳。",
      pnb3_fq2: "在 Google Flow 中自动化 Nano Banana 3 如何避免积分误判？",
      pnb3_fa2:
        "antigravity-flow v0.3.4 采用锚定积分正则并新增专项对抗测试（48/48 全通），确保模型名“Nano Banana 3”中的数字“3”绝不会被误读为积分扣费。",
      pnb3_fq3: "magpie-gemini-media-tools 可以直接调用 gemini-nano-banana-3 吗？",
      pnb3_fa3:
        "可以。magpie-gemini-media-tools 暴露了可配置的 imageModel 参数并直连 Google generativelanguage.googleapis.com v1beta 端点，无需修改核心代码即可切换至 gemini-nano-banana-3。",
      pgeo_crumb: "GeoScore 53 → 100 复盘",
      pgeo_live_scan: "立即在线扫描 GeoScore →",
      pgeo_t_c1: "GEO 审计维度",
      pgeo_t_c2: "基线状态（53/100）",
      pgeo_t_c3: "重构达标（100/100）",
      pgeo_t_c4: "关键工程产物",
      pgeo_fig_cap:
        "本地 WebP 主图（90 KB，对比原 PNG 1,481 KB）与专为社交卡片 og:image 保留的优化版 PNG 双轨并行。",
      pgeo_quote:
        "“把 AI 发现文件（robots.txt、llms.txt、JSON-LD 与 FAQ JSON）当成受单元测试保护的构建契约，而不是一次性 SEO 清单，回归率才能归零。”",
      pgeo_quote_cite:
        '方法论经 <cite><a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore 开源审计引擎</a></cite> 与 <a href="/about">L.D. Studio</a> 实测验证',
      pgeo_h2_steps: "静态站三步 GEO 满分蓝图",
      pgeo_s1:
        '先用 <code>npx geoscore https://your-domain/</code> 或 <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">geoscore.help</a> 扫描线上基线，锁定 11 个维度的真实失分点。',
      pgeo_s2:
        '补齐显式 <code>robots.txt</code> 放行规则、精简 <code>/llms.txt</code>（&lt;200 行）、扁平顶层 JSON-LD 与独立信任页面（<code>about.html</code>、<code>privacy.html</code>、<code>terms.html</code>）。',
      pgeo_s3:
        "为每次发版配上 Node 自动化契约测试，锁死 SHA-256 CSP 哈希、140–160 字符摘要、3 端 FAQ 逐字一致与零死图。",
      pgeo_cta_box:
        '<strong>自查你的网站：</strong>直接使用开源的 <a href="https://github.com/qq136692547-cmyk/geo-score" target="_blank" rel="noopener noreferrer">geo-score v1.9 套件</a>（Web 扫描器、Chrome MV3 扩展、CLI 与 MCP），或获取面向国内爬虫优化的本地离线审计技能（<a href="https://skillpay.alipay.com/shelf/product?productId=P0806000215879631&amp;merchantCode=ldstudio" target="_blank" rel="noopener noreferrer">支付宝 SkillPay · AI搜索收录GEO ¥29.90</a>）。',
      pgeo_fq1: "为什么视觉干净的原始导航站在 GeoScore 上仅得 53/100？",
      pgeo_fa1:
        "原页面在 robots.txt 中缺少显式 AI 爬虫放行规则、缺少 /llms.txt 与 /ai/summary.json 等发现端点、未提供顶层 FAQPage 与 HowTo 结构化数据，且缺少独立作者与合规信任页。",
      pgeo_fq2: "为什么滚动渐入动效的起始透明度设为 0.35 而不是 0？",
      pgeo_fa2:
        "从 opacity: 0 起步容易在静态抓取或不触发滚动的 AI/搜索引擎解析中被误判为隐藏文本或隐匿内容；以 opacity: 0.35 起步既保留丝滑入场节奏，又确保零 SEO 风险。",
      note1_foot: "零后端 · 免费",
      note2_foot: "约 8 分钟阅读",
      note3_foot: "约 7 分钟阅读",
      ref_link_geoscore: "GeoScore 11 维度 AI 搜索审计套件",
      ref_link_llmstxt: "llms.txt 大模型索引规范",
      ref_link_csp3: "W3C 内容安全策略（CSP Level 3）规范",
      ref_link_nist: "美国国家标准与技术研究院（NIST CSRC）",
      ref_link_svg2: "W3C SVG 2 矢量图形标准规范",
      ref_link_c2pa: "C2PA 内容溯源凭证技术规范",
      ref_link_flow_repo: "antigravity-flow v0.3.4 开源仓库（GitHub）",
      ref_link_nb3_wb: "Nano Banana 3 开发者交互工作台",
      ref_link_nb3_guide: "Nano Banana 3 开发者与 Flow 实战指南",
      ref_link_geo_post: "GeoScore 53 → 100 静态站全栈优化复盘",
      ref_link_gh_profile: "L.D. Studio GitHub 开源主页",
      pgeo_r1_c1: "<strong>AI 爬虫可抓取性</strong>",
      pgeo_r1_c2: "仅通配符放行",
      pgeo_r1_c3: "100%（18 国际 + 10 国内 · 9/9 国产满分）",
      pgeo_r1_c4: "<code>/robots.txt</code> 内配置 28 条显式 <code>User-agent</code> 放行规则",
      pgeo_r2_c1: "<strong>AI 索引与发现端点</strong>",
      pgeo_r2_c2: "缺失",
      pgeo_r2_c3: "100%（5 类发现端点）",
      pgeo_r2_c4: "<code>/llms.txt</code>、<code>/.well-known/ai.txt</code>、<code>/ai/*.json</code>、<code>/feed.xml</code>",
      pgeo_r3_c1: "<strong>结构化实体数据</strong>",
      pgeo_r3_c2: "局部嵌套 Schema",
      pgeo_r3_c3: "100%（顶层扁平 JSON-LD）",
      pgeo_r3_c4: "独立顶层 <code>Organization</code>、<code>Person</code>、<code>BlogPosting</code>、<code>HowTo</code>、<code>FAQPage</code>",
      pgeo_r4_c1: "<strong>静态资产与 CSP 安全</strong>",
      pgeo_r4_c2: "外部 CDN 图片",
      pgeo_r4_c3: "100% 同源自托管",
      pgeo_r4_c4: "86.1 KB <code>.woff2</code> 字体 + WebP + 确定性 SHA-256 CSP",
      pnb3_r1_c1: "<strong>API 模型标识</strong>",
      pnb3_r1_c4: "在 <code>google-genai</code> 与 MCP 中无缝切换升级",
      pnb3_r2_c1: "<strong>原生图层拆解</strong>",
      pnb3_r2_c2: "单层平面位图",
      pnb3_r2_c3: "3–6 层全画幅 RGBA PNG 图层 + 遮挡背景补全",
      pnb3_r2_c4: "直接导入 Figma、Photoshop 与 Web 画布二次精修",
      pnb3_r3_c1: "<strong>矢量 SVG 输出</strong>",
      pnb3_r3_c2: "不原生支持",
      pnb3_r3_c3: "分层 SVG（<code>svg_layering</code>）+ 实时可编辑文字",
      pnb3_r3_c4: "零成本改字多语种适配与高清视网膜级 UI",
      pnb3_r4_c1: "<strong>最高输出分辨率</strong>",
      pnb3_r4_c2: "最高 4K",
      pnb3_r4_c3: "原生 1K/2K；支持超分至 4K 与 8K（8192px）",
      pnb3_r4_c4: "印刷级 8K 海报走 Batch 仅 $0.1701/张",
      pnb3_r5_c1: "<strong>溯源凭证与合规</strong>",
      pnb3_r5_c2: "SynthID 水印",
      pnb3_r5_c3: "SynthID 水印 + C2PA 内容溯源凭证",
      pnb3_r5_c4: "可验证的密码学来源元数据，满足商业发布审计",
      blog_c1_pill: "Nano Banana 3 · Gemini API",
      blog_c1_time: "2026-12-09 · 约 8 分钟",
      blog_c1_foot: "实测验证 · 48/48 Flow 测试通过",
      blog_c2_pill: "GeoScore 100/100 · 基准复盘",
      blog_c2_time: "2026-12-09 · 约 7 分钟",
      blog_c2_foot: "GeoScore 100/100 · 线上实测验证",
      blog_t_h1: "技术资源",
      blog_t_h2: "格式与结构化 Schema",
      blog_t_h3: "核心读者",
      blog_t_h4: "配套实操入口",
      blog_t_r1_c1: "Nano Banana 3 开发者实战指南",
      blog_t_r1_c2: "静态 HTML5 · BlogPosting + FAQPage",
      blog_t_r1_c3: "Gemini API 与 Google Flow 开发者",
      blog_t_r1_c4: "打开 NB3 工作台 →",
      blog_t_r2_c1: "GeoScore 53 → 100 基准复盘",
      blog_t_r2_c2: "静态 HTML5 · BlogPosting + HowTo",
      blog_t_r2_c3: "SEO / GEO 与静态 Web 工程师",
      blog_t_r2_c4: "前往 GeoScore 扫描 →",
      nb3_opt_34: "3:4（小红书 / 竖版海报）",
      nb3_opt_11: "1:1（方形 / 图标资产）",
      nb3_opt_169: "16:9（宽屏 / 首页主图）",
      nb3_opt_916: "9:16（竖屏短视频）",
      nb3_opt_43: "4:3（图文演示 / 幻灯片）",
      nb3_opt_235: "2.35:1（公众号首图封面）",
      nb3_ropt_1k: "1K（1024px · $0.0336）",
      nb3_ropt_2k: "2K（2048px · $0.0504）",
      nb3_ropt_4k: "4K（4096px · $0.1134）",
      nb3_ropt_8k: "8K（8192px · $0.3402）",
      nb3_copt_1k: "1K（1024 × 1024 · 1,120 输出 Token）",
      nb3_copt_2k: "2K（2048 × 2048 · 1,680 输出 Token）",
      nb3_copt_4k: "4K（4096 × 4096 · 3,780 输出 Token）",
      nb3_copt_8k: "8K（8192 × 8192 · 11,340 输出 Token）",
      nb3_tr1_c1: "<strong>Gemini API · 1K（1024px）</strong>",
      nb3_tr1_c2: "1,120 Token / 张",
      nb3_tr1_c3: "$0.0336 / 张",
      nb3_tr1_c4: "Batch $0.0168 · 需付费计费层",
      nb3_tr2_c1: "<strong>Gemini API · 2K（2048px）</strong>",
      nb3_tr2_c2: "1,680 Token / 张",
      nb3_tr2_c3: "$0.0504 / 张",
      nb3_tr2_c4: "Batch $0.0252 · Web 与分层 SVG 首选",
      nb3_tr3_c1: "<strong>Gemini API · 4K（4096px）</strong>",
      nb3_tr3_c2: "3,780 Token / 张",
      nb3_tr3_c3: "$0.1134 / 张",
      nb3_tr3_c4: "Batch $0.0567 · 原生生产级超分",
      nb3_tr4_c1: "<strong>Gemini API · 8K（8192px）</strong>",
      nb3_tr4_c2: "11,340 Token / 张",
      nb3_tr4_c3: "$0.3402 / 张",
      nb3_tr4_c4: "Batch $0.1701 · 印刷与大幅面海报",
      nb3_tr5_c1: "<strong>Google Flow · 免费 / Plus / Pro / Ultra</strong>",
      nb3_tr5_c2: "每日 50 积分 + 0 / 200 / 1,000 / 10,000+ 月度积分",
      nb3_tr5_c3: "$0 / $4.99 / $19.99 / $99.99+ / 月",
      nb3_tr5_c4: "由 <code>antigravity-flow v0.3.4</code> 防穿透积分嗅探器守护",
      nb3_badge_ready: "已适配 Nano Banana 3",
      nb3_badge_mit: "开源项目 · MIT",
      nb3_badge_tests: "v0.3.4 · 48/48 项测试通过",
      nb3_badge_sp: "支付宝 SkillPay · L.D. Studio",
      nb3_cta_mofei: "墨扉字影 ¥9.90 →",
      hub_xlinks_label: "全站导航与合规页面：",
      blog_c3_pill: "云端到本地 · 工程基准",
      blog_c3_time: "2026-12-11 · 约 9 分钟",
      post_c2l_card_t: "云端到本地 AI 编程工作流：2026 工程实测基准",
      post_c2l_card_d:
        "实证对比矩阵：1M Token Gemini 4 云端卸载（antigravity-aistudio v0.2.3，283/283 测试）、Google Flow 积分防线（v0.3.4，48/48）、本地 SQLite 便签（QuickNote）与 GeoScore 100/100 静态站。",
      blog_c3_foot: "实测验证 · 331/331 旗舰单元测试",
      blog_t_r3_c1: "云端到本地 AI 编程工作流基准",
      blog_t_r3_c2: "静态 HTML5 · BlogPosting + HowTo",
      blog_t_r3_c3: "AI 编程与本地优先开发者",
      blog_t_r3_c4: "浏览 12 个开源仓库 →",
      pc2l_crumb: "云端到本地工作流基准",
      pc2l_tag: "实证基准矩阵 · 12 个开源仓库 · 331/331 单元测试",
      pc2l_h1: "云端到本地 AI 编程工作流：2026 工程实测基准",
      pc2l_callout:
        '<strong>工作流入口：</strong>在 <a href="/">开源导航首页</a> 检索全部 12 个开源仓库，前往 <a href="/nano-banana-3">Nano Banana 3 交互工作台</a> 测试前端分层 SVG，或在 <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a> 实时检测 AI 收录可见度。',
      pc2l_h2_why: "为什么要将 1M Token 云端推理与本地执行拆层协作？",
      pc2l_p1:
        '<dfn>云端到本地 AI 编程工作流</dfn>是指按任务边界进行清晰分层：将 4,000 至 1,000,000 Token 的高上下文综合分析放入隔离的云端会话，而源码落盘、单元测试与私有数据严格留在本地硬件执行；因此，独立开发者与小型工程团队既能彻底避免本地 IDE 配额过快耗尽，又能守住可确定性复现的本地验证闭环。例如，直接在本地 IDE 中反复执行全仓架构审查或多文件 Diff 终审会迅速烧光桌面速率额度，而通过 <code>antigravity-aistudio</code> v0.2.3（283/283 项测试全通，Apache 2.0）路由此类重度上下文任务可实现 0% 本地 IDE 配额消耗，同时强制草稿保护/会话隔离与本地 Diff 压缩。此外，将云端视觉生产工具 <code>antigravity-flow</code> v0.3.4（48/48 项测试全通，旗舰合计 331/331 项全通，单次 60 积分硬顶，且支持 Nano Banana 3 分层 SVG，1K 标准 $0.0336 / Batch $0.0168）与 <code>QuickNote</code>（Rust + Tauri SQLite 本地库）、<code>bookmark-health-master</code> v2.2.0（Chrome MV3）及 <code>geo-score</code> v1.9（11 维度 85 项检测、静态主页 100/100 实测）组合后，全栈运行时追踪埋点始终为 0%。同时，核心模块均经过独立跨厂商代码审查、公开 GitHub Star 追踪，并配备确定性 SHA-256 CSP 与 86.1 KB 自托管字体。需要客观说明的操作权衡与局限在于：依赖浏览器媒介的云端卸载受上游网页 UI 稳定度与风控人工核验门禁约束，因此所有关键构建与测试仍必须保证 100% 离线可运行。',
      pc2l_t_c1: "工作流分层",
      pc2l_t_c2: "实测工具 / 开源仓库",
      pc2l_t_c3: "实测基准指标",
      pc2l_t_c4: "配额与数据主权边界",
      pc2l_r1_c1: "<strong>云端 1M 深度推理</strong>",
      pc2l_r1_c2:
        '<a href="https://github.com/qq136692547-cmyk/antigravity-aistudio" target="_blank" rel="noopener noreferrer">antigravity-aistudio v0.2.3</a>',
      pc2l_r1_c3: "283/283 测试全通 · 4K–1M Token",
      pc2l_r1_c4: "0% 本地 IDE 配额消耗 · Apache 2.0",
      pc2l_r2_c1: "<strong>云端视觉与分层 SVG</strong>",
      pc2l_r2_c2:
        '<a href="https://github.com/qq136692547-cmyk/antigravity-flow" target="_blank" rel="noopener noreferrer">antigravity-flow v0.3.4</a> + <a href="/nano-banana-3">NB3 工作台</a>',
      pc2l_r2_c3: "48/48 测试全通 · 1K Batch $0.0168",
      pc2l_r2_c4: "防穿透 60 积分硬顶 · DOMParser SVG 清洗",
      pc2l_r3_c1: "<strong>本地优先执行层</strong>",
      pc2l_r3_c2:
        '<a href="https://anan.lat/" target="_blank" rel="noopener noreferrer">QuickNote</a> · <a href="https://bhm.geoscore.help/" target="_blank" rel="noopener noreferrer">BHM v2.2.0</a> · <a href="https://anan.zh.kg" target="_blank" rel="noopener noreferrer">anan-devtools</a>',
      pc2l_r3_c3: "SQLite 保险库 · MV3 · 21 款在线工具",
      pc2l_r3_c4: "100% 本地设备托管 · 零云端强同步",
      pc2l_r4_c1: "<strong>GEO 与电商测算审计</strong>",
      pc2l_r4_c2:
        '<a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">geo-score v1.9</a> · <a href="https://ttcalc.shop/" target="_blank" rel="noopener noreferrer">TTCalc</a>',
      pc2l_r4_c3: "11 维度 85 项检测 · 100/100 主页",
      pc2l_r4_c4: "纯前端与 CLI/MCP · 0% 追踪埋点",
      pc2l_r5_c1: "<strong>商业交付技能</strong>",
      pc2l_r5_c2:
        '<a href="https://skillpay.alipay.com/public/ldstudio" target="_blank" rel="noopener noreferrer">L.D. Studio（支付宝 SkillPay）</a>',
      pc2l_r5_c3: "6 款在售技能 · ¥2.90–¥39.90",
      pc2l_r5_c4: "闭源正版授权 · 支付宝 AI 付安全扫描",
      pc2l_fig_cap:
        "云端到本地边界示意：云端承接 1M Token 纯 Gemini 4 长上下文分析，本地把控确定性源码改写、契约测试与零遥测静态发布。",
      pc2l_quote:
        "“将不可逆的文件写入、本地密钥与自动化测试严格留在本地；仅把无状态长上下文分析放置在防穿透安全边界之外执行。”",
      pc2l_quote_cite:
        '最小权限工程原则对齐 <cite><a href="https://csrc.nist.gov/" target="_blank" rel="noopener noreferrer">NIST CSRC 安全指南</a></cite> 与 <a href="/about">L.D. Studio 开源实验室</a>',
      pc2l_h2_steps: "三阶段云端到本地实施蓝图",
      pc2l_s1:
        '安装 <code>antigravity-aistudio</code> v0.2.3，启用 <code>check-session</code> 与 <code>compact</code>，将超 4,000 Token 的跨文件审查卸载至纯 Gemini 4（Thinking High+）。',
      pc2l_s2:
        '将所有源码改动、Git 提交、单元测试、本地 SQLite 便签（<a href="https://anan.lat/" target="_blank" rel="noopener noreferrer">QuickNote</a>）与浏览器死链巡检（<a href="https://bhm.geoscore.help/" target="_blank" rel="noopener noreferrer">BHM v2.2.0</a>）严格留在本地设备。',
      pc2l_s3:
        '使用 <code>antigravity-flow</code> v0.3.4 与 <a href="/nano-banana-3">/nano-banana-3</a> 守护视觉资产生产，并在发布前通过 <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a> 与自动化契约测试全量门禁校验。',
      pc2l_fq1: "什么情况下 AI 编程任务应该放在云端，什么情况下必须留在本地？",
      pc2l_fa1:
        "多模块架构审查、4,000 至 1,000,000 Token 长上下文综合分析与多模态规范研读适合卸载至云端 Gemini 4 会话；50 行以内代码改写、Git 操作、单元测试与私有笔记则必须严格留在本地。",
      pc2l_fq2: "antigravity-aistudio 与 antigravity-flow 如何避免意外烧毁配额或积分？",
      pc2l_fa2:
        "antigravity-aistudio v0.2.3（283/283 项测试全通）强制写稿前草稿/会话隔离、本地 Diff 压缩与核验零重试熔断；antigravity-flow v0.3.4（48/48 项测试全通）运行防穿透实时积分嗅探器与单次 60 积分上限。",
      pc2l_fq3: "团队能否将这些开源工作流与 L.D. Studio 支付宝 SkillPay 商品配合使用？",
      pc2l_fa3:
        "可以。12 个 GitHub 仓库负责开源云端卸载、本地优先效率工具与 GEO 扫描；L.D. Studio 在支付宝 SkillPay 的 6 款商业技能补充了开箱即用的公众号排版、小红书/公众号视觉分镜与中文总编质量门禁。",
    },
  };

  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const metaDescription = document.querySelector('meta[name="description"]');
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");
  const searchInput = document.getElementById("project-search");
  const pageI18n = globalThis.PAGE_I18N;
  if (pageI18n && pageI18n.en && pageI18n.zh) {
    Object.assign(I18N.en, pageI18n.en);
    Object.assign(I18N.zh, pageI18n.zh);
  }
  const COPY_TEXT_MAP = (pageI18n && pageI18n.copyMap) || {};

  const filterBar = document.querySelector(".filter-bar");
  const filterScope = filterBar ? filterBar.dataset.filterScope || "home" : "home";
  const filterTargetSelector = filterBar ? filterBar.dataset.targetSelector || "#projects-grid .card" : "#projects-grid .card";
  const filterStatusId = filterBar ? filterBar.dataset.statusId || "results-status" : "results-status";
  const filterStatusKey = filterBar ? filterBar.dataset.statusKey || "results_status" : "results_status";
  const filterEmptyId = filterBar ? filterBar.dataset.emptyId || "empty-state" : "empty-state";
  const filterButtons = filterBar ? Array.from(filterBar.querySelectorAll(".filter-btn")) : [];
  const filterIndicator = filterBar ? filterBar.querySelector(".filter-indicator") : null;
  const cards = Array.from(document.querySelectorAll(filterTargetSelector));
  const statusEl = document.getElementById(filterStatusId);
  const emptyStateEl = document.getElementById(filterEmptyId);
  const resetBtn = document.getElementById("reset-filters") || document.querySelector(".filter-reset-btn");
  const sectionedGroups = Array.from(document.querySelectorAll("[data-section-cat]"));
  const totalStarsEl = document.getElementById("total-stars");
  const copyStatusEl = document.getElementById("copy-status");
  const currentPage = (document.body && document.body.dataset.page) || "home";

  const darkMql = window.matchMedia("(prefers-color-scheme: dark)");

  function getSystemScheme() {
    return darkMql.matches ? "dark" : "light";
  }

  function getRenderedScheme() {
    const content = metaScheme ? metaScheme.content : "light dark";
    if (content === "dark" || content === "light") {
      return content;
    }
    return getSystemScheme();
  }

  function applySchemeChoice(nextScheme) {
    if (!metaScheme) return;
    const systemScheme = getSystemScheme();
    if (nextScheme === systemScheme) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
      metaScheme.content = "light dark";
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, nextScheme);
      } catch {}
      metaScheme.content = nextScheme;
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = getRenderedScheme();
      const next = current === "dark" ? "light" : "dark";
      applySchemeChoice(next);
    });
  }

  function getUrlLang() {
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      if (param === "zh" || param === "en") {
        return param;
      }
    } catch {}
    return null;
  }

  function getStoredLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "zh" || saved === "en") {
        return saved;
      }
    } catch {}
    return null;
  }

  function detectInitialLang() {
    const urlLang = getUrlLang();
    if (urlLang) return urlLang;
    const storedLang = getStoredLang();
    if (storedLang) return storedLang;
    const navLang = (navigator.language || "").toLowerCase();
    return navLang.startsWith("zh") ? "zh" : "en";
  }

  let currentLang = detectInitialLang();
  let activeCategory = "all";
  let lastVisibleCount = cards.length;
  const copyTimers = new WeakMap();

  function moveFilterIndicator(instant = false) {
    if (!filterBar || !filterIndicator || !filterButtons.length) return;
    const activeBtn = filterButtons.find((b) => b.dataset.category === activeCategory) || filterButtons[0];
    if (!activeBtn) return;
    if (instant) {
      filterIndicator.classList.add("is-instant");
    }
    filterIndicator.style.transform = `translateX(${activeBtn.offsetLeft}px) scaleX(${activeBtn.offsetWidth})`;
    if (instant) {
      void filterIndicator.offsetWidth;
      filterIndicator.classList.remove("is-instant");
    }
  }

  function updateStatusText(visibleCount) {
    if (!statusEl) return;
    const dict = I18N[currentLang];
    const fn = dict[filterStatusKey];
    if (typeof fn === "function") {
      statusEl.textContent = fn(visibleCount, cards.length);
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "zh" ? "zh" : "en";
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.documentElement.dataset.lang = currentLang;

    const titleKey = `page_title_${currentPage}`;
    if (dict[titleKey]) {
      document.title = dict[titleKey];
    }

    const descKey = `meta_desc_${currentPage}`;
    if (metaDescription && dict[descKey]) {
      metaDescription.setAttribute("content", dict[descKey]);
    }

    for (const el of document.querySelectorAll("[data-i18n]")) {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    }

    for (const el of document.querySelectorAll("[data-i18n-html]")) {
      const key = el.getAttribute("data-i18n-html");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    }

    for (const el of document.querySelectorAll("[data-i18n-placeholder]")) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("placeholder", dict[key]);
      }
    }

    for (const el of document.querySelectorAll("[data-i18n-aria-label]")) {
      const key = el.getAttribute("data-i18n-aria-label");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    }

    for (const el of document.querySelectorAll("[data-i18n-alt]")) {
      const key = el.getAttribute("data-i18n-alt");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("alt", dict[key]);
      }
    }

    for (const img of document.querySelectorAll("img[data-src-en], img[data-src-zh]")) {
      if (!img.dataset.srcEn) {
        img.dataset.srcEn = img.getAttribute("src") || "";
      }
      const nextSrc = currentLang === "zh" ? img.dataset.srcZh || img.dataset.srcEn : img.dataset.srcEn;
      if (nextSrc && img.getAttribute("src") !== nextSrc) {
        img.setAttribute("src", nextSrc);
      }
    }

    if (langToggle) {
      langToggle.textContent = dict.lang_toggle_text;
      langToggle.setAttribute("aria-label", dict.lang_toggle_aria);
    }

    for (const st of document.querySelectorAll(".copy-status[data-copied='true']")) {
      if (st.dataset.copiedType === "key" && st.dataset.copiedVal && typeof dict.apps_copied_ok === "function" && currentPage === "apps") {
        st.textContent = dict.apps_copied_ok(st.dataset.copiedVal);
      } else if (st.dataset.copiedType === "key" && st.dataset.copiedVal && typeof dict.works_copied_ok === "function" && currentPage === "works") {
        st.textContent = dict.works_copied_ok(st.dataset.copiedVal);
      } else if (st.id === "copy-status") {
        st.textContent = dict.usdt_copied_status;
      }
    }

    updateStatusText(lastVisibleCount);
    moveFilterIndicator(true);
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const nextLang = currentLang === "zh" ? "en" : "zh";
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch {}
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", nextLang);
          window.history.replaceState(null, "", url.toString());
        }
      } catch {}
      applyLanguage(nextLang);
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY && metaScheme) {
      metaScheme.content = event.newValue ?? "light dark";
    }
    if (event.key === LANG_STORAGE_KEY) {
      const nextLang =
        event.newValue === "zh" || event.newValue === "en"
          ? event.newValue
          : detectInitialLang();
      applyLanguage(nextLang);
    }
  });

  function updateCatalog(animateSwap = false) {
    if (!cards.length) return;
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visibleCount = 0;

    for (const card of cards) {
      const cardCat = card.dataset.category || "";
      const cardSearch = (card.dataset.search || "") + " " + (card.textContent || "").toLowerCase();
      const matchesCat = activeCategory === "all" || cardCat === activeCategory;
      const matchesQuery = query === "" || cardSearch.includes(query);
      const isVisible = matchesCat && matchesQuery;

      card.hidden = !isVisible;
      if (isVisible) {
        visibleCount += 1;
        if (animateSwap) {
          card.classList.remove("is-swapping");
          void card.offsetWidth;
          card.classList.add("is-swapping");
        }
      }
    }

    for (const sec of sectionedGroups) {
      const cat = sec.dataset.sectionCat || "";
      sec.hidden = activeCategory !== "all" && cat !== activeCategory;
    }

    lastVisibleCount = visibleCount;
    updateStatusText(visibleCount);

    if (emptyStateEl) {
      emptyStateEl.hidden = visibleCount > 0;
    }
  }

  for (const btn of filterButtons) {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category || "all";
      for (const b of filterButtons) {
        b.setAttribute("aria-pressed", String(b === btn));
      }
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
      moveFilterIndicator(false);
      updateCatalog(true);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => updateCatalog(false));
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeCategory = "all";
      if (searchInput) searchInput.value = "";
      for (const b of filterButtons) {
        b.setAttribute("aria-pressed", String(b.dataset.category === "all"));
      }
      moveFilterIndicator(false);
      updateCatalog(true);
    });
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function getCopyButtonDefaultLabel(btn) {
    const key = btn.getAttribute("data-i18n");
    const dict = I18N[currentLang];
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      return dict[key];
    }
    return btn.dataset.defaultLabel || dict.copy_cmd_btn;
  }

  document.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-copy-target], [data-copy-key]");
    if (!btn) return;
    const copyKey = btn.dataset.copyKey;
    const targetId = btn.dataset.copyTarget;
    let text = "";
    if (copyKey && Object.prototype.hasOwnProperty.call(COPY_TEXT_MAP, copyKey)) {
      text = String(COPY_TEXT_MAP[copyKey]);
    } else if (targetId) {
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      text = (targetEl.textContent || "").trim();
    } else {
      return;
    }

    const existingTimer = copyTimers.get(btn);
    if (existingTimer) {
      window.clearTimeout(existingTimer);
    }

    const dict = I18N[currentLang];
    const targetStatusEl = btn.dataset.statusId ? document.getElementById(btn.dataset.statusId) : copyStatusEl;
    try {
      await copyText(text);
      btn.textContent = dict.copy_copied;
      if (targetStatusEl) {
        targetStatusEl.dataset.copied = "true";
        if (copyKey) {
          targetStatusEl.dataset.copiedType = "key";
          targetStatusEl.dataset.copiedVal = text;
          const fmt = currentPage === "apps" ? dict.apps_copied_ok : currentPage === "works" ? dict.works_copied_ok : null;
          targetStatusEl.textContent = typeof fmt === "function" ? fmt(text) : text;
        } else if (targetId === "usdt-address") {
          targetStatusEl.dataset.copiedType = "usdt";
          targetStatusEl.textContent = dict.usdt_copied_status;
        }
      }
      const timer = window.setTimeout(() => {
        btn.textContent = getCopyButtonDefaultLabel(btn);
      }, 1800);
      copyTimers.set(btn, timer);
    } catch {
      btn.textContent = dict.copy_failed;
      if (targetStatusEl) {
        delete targetStatusEl.dataset.copiedType;
        delete targetStatusEl.dataset.copiedVal;
        if (copyKey) {
          targetStatusEl.textContent = (currentPage === "apps" ? dict.apps_copy_fail : dict.works_copy_fail) || dict.copy_failed;
        }
      }
      const timer = window.setTimeout(() => {
        btn.textContent = getCopyButtonDefaultLabel(btn);
      }, 1800);
      copyTimers.set(btn, timer);
    }
  });

  function applyStarMap(starMap) {
    if (!starMap || typeof starMap !== "object") return;
    let sum = 0;
    const starNodes = document.querySelectorAll("[data-stars-for]");
    for (const node of starNodes) {
      const repo = node.getAttribute("data-stars-for");
      if (repo && Object.prototype.hasOwnProperty.call(starMap, repo)) {
        const count = Number(starMap[repo]) || 0;
        node.textContent = String(count);
        sum += count;
      } else {
        sum += Number(node.textContent) || 0;
      }
    }
    if (totalStarsEl) {
      totalStarsEl.textContent = String(sum);
    }
  }

  async function syncGitHubStars() {
    if (!document.querySelector("[data-stars-for]")) return;
    try {
      const cachedRaw = sessionStorage.getItem(GH_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && typeof cached.ts === "number" && Date.now() - cached.ts < GH_CACHE_TTL_MS && cached.stars) {
          applyStarMap(cached.stars);
          return;
        }
      }
    } catch {}

    try {
      const res = await fetch(GH_API_URL, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) return;
      const repos = await res.json();
      if (!Array.isArray(repos)) return;

      const starMap = {};
      for (const repo of repos) {
        if (repo && typeof repo.name === "string") {
          starMap[repo.name] = Number(repo.stargazers_count) || 0;
        }
      }
      applyStarMap(starMap);
      try {
        sessionStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts: Date.now(), stars: starMap }));
      } catch {}
    } catch {
      /* Silent fallback to static counts */
    }
  }

  window.addEventListener("resize", () => moveFilterIndicator(true));
  if (typeof ResizeObserver === "function" && filterBar) {
    new ResizeObserver(() => moveFilterIndicator(true)).observe(filterBar);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveFilterIndicator(true));
  }

  const blogFilterBtns = Array.from(document.querySelectorAll("[data-blog-filter]"));
  const blogCards = Array.from(document.querySelectorAll(".blog-card[data-blog-topic]"));
  if (blogFilterBtns.length && blogCards.length) {
    for (const btn of blogFilterBtns) {
      btn.addEventListener("click", () => {
        const topic = btn.dataset.blogFilter || "all";
        for (const b of blogFilterBtns) {
          b.setAttribute("aria-pressed", String(b === btn));
        }
        for (const card of blogCards) {
          card.hidden = topic !== "all" && card.dataset.blogTopic !== topic;
        }
      });
    }
  }

  const deckStage = document.querySelector(".hero-deck-stage");
  const deckCards = Array.from(document.querySelectorAll(".deck-card[data-deck-index]"));
  const deckBtns = Array.from(document.querySelectorAll(".deck-pill[data-deck-btn]"));
  if (deckStage && deckCards.length && deckBtns.length) {
    let deckActive = 0;
    const setDeckActive = (nextIdx) => {
      const n = deckCards.length;
      deckActive = ((nextIdx % n) + n) % n;
      deckStage.dataset.deckActive = String(deckActive);
      for (const card of deckCards) {
        const idx = Number(card.dataset.deckIndex);
        const pos = ((idx - deckActive) % n + n) % n;
        card.dataset.deckPos = String(pos);
        const isFront = pos === 0;
        const link = card.querySelector("a.deck-shot-link");
        if (isFront) {
          card.removeAttribute("inert");
          card.removeAttribute("aria-hidden");
          if (link) link.removeAttribute("tabindex");
        } else {
          card.setAttribute("inert", "");
          card.setAttribute("aria-hidden", "true");
          if (link) link.setAttribute("tabindex", "-1");
        }
      }
      for (const btn of deckBtns) {
        btn.setAttribute("aria-pressed", String(Number(btn.dataset.deckBtn) === deckActive));
      }
    };
    for (const btn of deckBtns) {
      btn.addEventListener("click", () => setDeckActive(Number(btn.dataset.deckBtn)));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const target = (Number(btn.dataset.deckBtn) + 1) % deckBtns.length;
          setDeckActive(target);
          deckBtns[target].focus();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const target = (Number(btn.dataset.deckBtn) - 1 + deckBtns.length) % deckBtns.length;
          setDeckActive(target);
          deckBtns[target].focus();
        }
      });
    }
    setDeckActive(0);
  }

  applyLanguage(currentLang);
  updateCatalog(false);
  syncGitHubStars();
})();
