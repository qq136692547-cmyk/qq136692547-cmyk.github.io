(() => {
  "use strict";

  const STORAGE_KEY = "color-scheme";
  const LANG_STORAGE_KEY = "site-lang";
  const GH_CACHE_KEY = "gh_repos_stars_v1";
  const GH_CACHE_TTL_MS = 10 * 60 * 1000;
  const GH_API_URL = "https://api.github.com/users/qq136692547-cmyk/repos?per_page=100";

  const I18N = {
    en: {
      page_title_home: "qq136692547-cmyk | Open-Source Hub & Antigravity AI Studio",
      meta_desc_home:
        "Official hub for qq136692547-cmyk: 12 open-source projects across Antigravity AI plugins, local-first tools, GeoScore, plus 6 commercial SkillPay skills.",
      page_title_about: "About & Author Credentials | qq136692547-cmyk Open-Source Hub",
      meta_desc_about:
        "About qq136692547-cmyk Open-Source Lab: maintainer credentials, engineering principles, test verification standards, and public GitHub contact channels.",
      page_title_privacy: "Privacy Policy | qq136692547-cmyk Open-Source Hub",
      meta_desc_privacy:
        "Privacy Policy for qq136692547-cmyk.github.io: zero third-party analytics, local-only theme/language preferences, and read-only GitHub star caching.",
      page_title_terms: "Terms of Use | qq136692547-cmyk Open-Source Hub",
      meta_desc_terms:
        "Terms of Use for qq136692547-cmyk.github.io: open-source MIT/Apache 2.0 scope, commercial SkillPay licensing, crawl rate limits, and vendor disclaimers.",
      lang_toggle_text: "中文",
      lang_toggle_aria: "切换为中文",
      skip_link: "Skip to projects",
      skip_to_content: "Skip to main content",
      brand_aria: "qq136692547-cmyk Open-Source Hub home",
      brand_subtitle: "Open-Source Engineering Workbench",
      nav_aria: "Primary navigation",
      nav_projects: "Projects (12)",
      nav_skillpay: "SkillPay (6)",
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
      hero_status_tag: "ZERO-TELEMETRY · PRODUCTION BENCHMARKED",
      hero_title: "Pragmatic AI Plugins, Local-First Tools & Web Utilities",
      hero_lead:
        "12 source-available repositories and 6 commercial Agent Skills engineered with zero runtime bloat, strict safety boundaries, and transparent architecture.",
      hero_stats_aria: "Portfolio summary",
      stat_repos: "Open-Source Repos",
      stat_skills: "SkillPay Live Skills",
      stat_tests: "Flagship Unit Tests",
      stat_telemetry: "Runtime Telemetry",
      hero_cta_primary: "Search 12 Projects ↓",
      hero_cta_skillpay: "L.D. Studio SkillPay (6)",
      hero_cta_secondary: "GitHub Profile →",
      sp_title: "L.D. Studio — Alipay SkillPay Storefront (6 Live)",
      sp_lead:
        "6 production commercial Agent Skills verified by Alipay AI Pay security scan — zero Bun dependency, zero hidden telemetry, compatible with WorkBuddy, Doubao Work, Qwen Office, Cursor, Codex, and Claude Code.",
      sp_store_cta: "Visit SkillPay Storefront (6 Live) →",
      sp_ip_badge: "Commercial IP Notice",
      sp_ip_note:
        "Unlike the 12 open-source repositories above (primarily MIT, with antigravity-aistudio under Apache 2.0), these commercial skills showcase public previews only and are exclusively licensed via Alipay SkillPay.",
      sp_badge_new: "NEW",
      sp_badge_live: "Live on Shelf",
      sp_cta_buy: "Get on SkillPay →",
      sp_cta_trial: "Try Free / Subscribe →",
      sp_c1_alt: "WeChat Article Formatter commercial Agent Skill showcase banner with 12 inline themes",
      sp_c1_price: "Buyout · ¥6.90",
      sp_c1_title: "WeChat Article Formatter · 12 Themes",
      sp_c1_desc:
        "Turn Markdown or notes into WeChat-ready inline HTML in 30 seconds with 12 original themes, smart CJK spacing guardrails, one-click browser copy shell, and pure Node.js ESM (zero Bun/npm).",
      sp_c2_alt: "Visual Storyboard Director commercial Agent Skill banner for Xiaohongshu and WeChat covers",
      sp_c2_price: "Buyout · ¥39.90",
      sp_c2_title: "Visual Storyboard Director · XHS & WeChat",
      sp_c2_desc:
        "Backend-agnostic storyboard & prompt director for Xiaohongshu 3:4 carousels and WeChat 2.35:1 covers, featuring anti-garbled CJK typography specs, realistic lighting guardrails, and an offline HTML storyboard template.",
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
        "Portrait + stylized Chinese typography cover generator tailored for Xiaohongshu, WeChat Official Accounts, and video thumbnails with built-in composition and readability checks.",
      sp_c6_price: "Buyout · ¥2.90",
      sp_c6_title: "Shadow Outfit Flatlay · 3:4 First-Person Photo",
      sp_c6_desc:
        "Converts single or multi-person outfit references into realistic 3:4 first-person top-down sunlight wood-floor flatlay photography prompts with natural human shadow composition.",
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
      spotlight_flow_btn: "antigravity-flow v0.3.3",
      catalog_title: "All 12 Open-Source Projects",
      catalog_lead: "Filter by domain or search by stack, runtime, or workflow keyword.",
      search_label: "Search projects by name, stack, or keyword",
      search_placeholder: "Filter by name, stack, or keyword...",
      filter_bar_aria: "Filter projects by category",
      filter_all: "All (12)",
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
      action_live_demo: "Live Demo",
      action_chrome_ext: "Chrome Ext",
      card_flow_desc:
        "Production-grade AI filmmaking & multimodal generation plugin for Google Flow. Fail-Closed Credit Sniffer, composer draft & /project/<id> isolation, Veo 3.1 & Omni 1.2 grammar, and 60-credit ceiling.",
      card_flow_note: "v0.3.3 · 47/47 Tests",
      card_01_desc:
        "Cloud offloading and workflow automation for Google AI Studio via Antigravity browser subagent. Pure Gemini 4 (1M, Thinking High+), draft/session guards, diff compactor, and opt-in web fallback.",
      card_01_note: "v0.2.3 · 283/283 Tests",
      card_02_desc:
        "MCP tool plugin for Magpie exposing Nano Banana 2.1, Gemini Files API, and 3.8 TTS.",
      card_02_note: "MCP Multimodal",
      card_03_desc:
        "Official API-key Google AI Studio provider plugin for Magpie and OpenCode workflows.",
      card_03_note: "Provider Adapter",
      card_04_desc:
        "Web search API plugin for Magpie powered by Google Gemini Search Grounding.",
      card_04_note: "Search Grounding",
      card_05_desc:
        "Blazing-fast offline-first AI scratchpad for developers with a 100% local SQLite vault and native DeepSeek integration.",
      card_05_note: "Desktop Vault",
      card_06_desc:
        "100% local-first Chrome MV3 extension with anti-WAF dead link detection (Range-GET + Cloudflare DoH), 16 Cloud & Dev Ecosystems clustering, folder protection, and atomic rollback.",
      card_06_note: "v2.2.0 · Chrome MV3",
      card_07_desc:
        "Free client-side developer tools (UUID, Base64, JSON, JWT, hashes, regex, cron, timezone and 13 more) with zero tracking.",
      card_07_note: "21 Web Utilities",
      card_08_desc:
        "All-in-one GEO/AEO audit platform (11 dimensions, 85 checks) with Chrome Extension v1.9, CLI, MCP server, and open GEO handbook.",
      card_08_note: "v1.9 · 85 Checks",
      card_10_desc:
        "Free TikTok Shop seller suite featuring fee calculator, profit calculator, and Amazon vs TikTok Shop comparison.",
      card_10_note: "Seller Calculator",
      card_11_desc:
        "Free Amazon FBA calculator and seller tools for fee breakdowns, profit margins, and ROI analysis.",
      card_11_note: "Margin & ROI",
      card_12_desc:
        "AI-powered equity market review and daily trading analytics web application.",
      card_12_note: "Market Analytics",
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
      cmp_r2_scope: "Storyboards, Nano Banana 2.1 Ingredients, Veo 3.1 & Omni 1.2 video shots",
      cmp_r2_tests: "v0.3.3 · 47/47 passing",
      cmp_r2_quota: "Fail-Closed Credit Sniffer; 60-credit single / 120 session cap",
      cmp_r3_stack: "JS · MV3 · CLI · MCP",
      cmp_r3_scope: "GEO/AEO auditing across AI crawlability, llms.txt, schema, and E-E-A-T",
      cmp_r3_tests: "v1.9 · 85+ checks / 11 dims",
      cmp_r3_quota: "100% browser-side audits; MIT · zero tracking",
      cmp_r4_stack: "JS · Chrome MV3",
      cmp_r4_scope: "Anti-WAF dead link detection (Range-GET + DoH) & 16 ecosystem clustering",
      cmp_r4_tests: "v2.2.0 · Chrome Web Store",
      cmp_r4_quota: "100% local-first custody; folder protection & atomic rollback",
      cs_title: "GEO Benchmark Case Study: Static Hub Optimization",
      byline_author: "By qq136692547-cmyk",
      byline_published: "Published April 10, 2026",
      byline_updated: 'Last updated <time datetime="2026-12-07">December 7, 2026</time>',
      byline_proof: "Verified via GeoScore 100/100 audit, Chrome Web Store & 330/330 flagship unit tests",
      cs_prose:
        'Generative Engine Optimization (GEO) benchmark analysis demonstrates that clean visual UI alone does not ensure citation by modern AI search systems; indeed, our baseline audit of this static hub on <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a> scored 53 out of 100 (53.0%) primarily due to missing machine-readable discovery endpoints and unflattened JSON-LD entities. Therefore, we refactored the showcase around verifiable open-source benchmarks: <code>antigravity-aistudio</code> v0.2.3 achieves 100% pass rates across 283 unit tests while offloading 4,000 to 1,000,000 token workflows to Pure Gemini 4 with draft/session guards and local diff compaction, whereas <code>antigravity-flow</code> v0.3.3 passes 47/47 tests and enforces a strict 60-credit ceiling alongside <code>/project/&lt;id&gt;</code> isolation over shared Google One AI pools. Moreover, <code>geo-score</code> v1.9 evaluates 85+ checks across 11 visibility dimensions with 0% tracking overhead, compared to proprietary SaaS auditors that require paid subscriptions. Additionally, pairing static HTML with top-level Organization, Person, Article, FAQPage, and HowTo schemas plus 28 explicit crawler directives (covering 18 international + 10 Chinese AI crawlers, incl. Bytespider &amp; PetalBot) makes documentation immediately parseable by retrieval agents. However, automated browser subagent workflows carry a practical trade-off and limitation: it should be noted that remote web UI selectors depend on upstream platform stability, and Cloudflare SVG badge caches refresh on a 6-hour (<code>s-maxage=21600</code>) edge cycle rather than instantaneously.',
      cs_quote:
        '“GEO means structuring public documentation with explicit AI crawler access, a curated llms.txt index, standalone JSON-LD entity schemas, and verifiable E-E-A-T trust pages so retrieval engines can cite primary engineering facts accurately.”',
      cs_quote_cite:
        'Principle summarized from <cite><a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore GEO Audit Methodology</a></cite> &amp; <a href="about.html">About qq136692547-cmyk</a>',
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
      faq_q1: "What is qq136692547-cmyk Open-Source Hub?",
      faq_a1:
        "qq136692547-cmyk Open-Source Hub is the canonical static portfolio and technical documentation index for 12 source-available projects maintained by qq136692547-cmyk across four domains (plus L.D. Studio's 6 commercial SkillPay skills). The hub itself runs with zero runtime dependencies and zero tracking telemetry.",
      faq_q2: "How does antigravity-aistudio preserve local IDE quota?",
      faq_a2:
        "antigravity-aistudio v0.2.3 routes heavy long-context reasoning (4,000 to 1,000,000 tokens), prompt tuning, and independent diff audits to Google AI Studio via Antigravity's built-in browser subagent using Pure Gemini 4 models (Hydrogen, Argon, Neon, Carbon) with Thinking level set to High or above, pre-fill draft/session isolation (check-session), local diff/log compaction (compact), and opt-in gemini.google.com prepare-only fallback (check-fallback). Local file edits, git commands, and test execution stay on the local workstation.",
      faq_q3: "How does antigravity-flow protect shared Google One AI credits?",
      faq_a3:
        "antigravity-flow v0.3.3 enforces a Fail-Closed Live Credit Sniffer and pre-fill composer draft/session isolation (check-session) that validate both the visible credit indicator and active /project/<id> route before touching the composer or clicking Start generation. Static Nano Banana 2.1 images cost 0 credits within a 12-dispatch session soft cap, whereas paid Veo 3.1 or Omni 1.2 video shots pause in checkpoint mode under a 60-credit ceiling and 120-credit session limit.",
      faq_q4: "What is the difference between antigravity-aistudio, antigravity-flow, and geo-score?",
      faq_a4:
        "antigravity-aistudio focuses on cloud text, code, and multimodal reasoning offload in Google AI Studio; antigravity-flow orchestrates storyboards, visual Ingredients, and Veo 3.1 / Omni 1.2 video generation in Google Flow; and geo-score is a standalone Generative Engine Optimization audit suite (web app, Chrome MV3 extension v1.9, CLI, and MCP server) that evaluates 85+ checks across 11 AI search visibility dimensions.",
      faq_q5: "Are these projects free, open source, and safe from telemetry tracking?",
      faq_a5:
        "Yes. All 12 repositories listed in the catalog are source-available on GitHub—primarily under the MIT License (with antigravity-aistudio under Apache 2.0)—and are engineered without hidden tracking pixels or invasive telemetry. Local-first utilities such as QuickNote (SQLite), bookmark-health-master (Chrome MV3 v2.2.0), and anan-devtools process user data on-device, and this hub only makes an optional read-only GET call to the public GitHub API for star counts. Separately, L.D. Studio distributes 6 commercial Agent Skills via Alipay SkillPay under closed-source commercial licensing.",
      disc_title: "AI Discovery Endpoints & Authoritative References",
      disc_endpoints_h3: "Machine-Readable Discovery Endpoints",
      disc_endpoints_p:
        "Read-only REST and static discovery endpoints require zero authentication. Automated AI crawlers should respect a polite <strong>rate limit</strong> of at most 1 request per 5 seconds (<code>X-RateLimit</code> guidance: 12 requests/minute).",
      ep_llms: "Curated LLM Markdown index (<200 lines)",
      ep_aitxt: "AI crawler permissions, attribution & licensing",
      ep_summary: "Structured JSON catalog for all 12 projects",
      ep_faq: "Structured JSON Q&A dataset",
      ep_robots: "28 explicit allow rules covering 18 international + 10 Chinese AI crawlers (incl. Bytespider & PetalBot)",
      ep_sitemap: "Canonical XML page index",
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
        "&copy; 2026 qq136692547-cmyk. Built with zero dependencies, native CSS <code>light-dark()</code>, subgrid, and container queries.",
      copy_copied: "Copied",
      copy_failed: "Copy failed",
      usdt_copied_status: "USDT (BEP-20) address copied to clipboard.",
      results_status: (visible, total) => `Showing ${visible} of ${total} open-source projects.`,
      about_eyebrow: "Maintainer & Trust Profile",
      about_title: "About qq136692547-cmyk Open-Source Lab",
      about_intro:
        "qq136692547-cmyk Open-Source Lab is an independent engineering initiative focused on pragmatic AI workflow plugins, local-first desktop and browser utilities, Generative Engine Optimization (GEO) tooling, and transparent e-commerce calculators. All 12 cataloged projects are published as source-available repositories on GitHub alongside 6 commercial Agent Skills on Alipay SkillPay.",
      about_h2_principles: "Engineering & Verification Principles",
      about_li_1:
        "Fail-closed safety boundaries: flagship plugins (antigravity-aistudio v0.2.3 under Apache 2.0 with 283/283 passing tests, and antigravity-flow v0.3.3 with 47/47 passing tests) enforce strict zero-retry gates, composer draft/session isolation, and explicit credit ceilings before executing remote actions.",
      about_li_2:
        "Local-first data custody: developer tools such as QuickNote (SQLite), bookmark-health-master (Chrome MV3 v2.2.0), and anan-devtools keep user data on-device by default.",
      about_li_3:
        "Open benchmarking: geo-score v1.9 evaluates 85+ checks across 11 AI search dimensions transparently in the browser, CLI, and MCP server.",
      about_h2_contact: "Public Contact & Verification Channels",
      about_contact_p:
        "For technical questions, security disclosures, or repository feedback, open an issue or review commit history through the verified public channels below:",
      about_link_gh: "GitHub Profile & Repositories (github.com/qq136692547-cmyk)",
      about_link_issues: "antigravity-aistudio Issue Tracker",
      about_link_geoscore: "GeoScore Live Scanner (geoscore.help)",
      about_link_skillpay: "L.D. Studio Commercial Storefront (Alipay SkillPay)",
      about_link_home: "Return to 12-Project Open-Source Hub",
      privacy_eyebrow: "Data Minimization & Zero Telemetry",
      privacy_title: "Privacy Policy",
      privacy_intro:
        "This static website (qq136692547-cmyk.github.io) is designed on a strict zero-telemetry architecture. We do not collect personal profiles, set advertising cookies, run behavioral analytics scripts, or sell visitor metadata.",
      privacy_h2_storage: "Browser Storage Usage",
      privacy_li_1:
        'localStorage keys ("color-scheme" and "site-lang") remain exclusively on your browser to remember light/dark mode and English/Chinese display preferences.',
      privacy_li_2:
        'sessionStorage key ("gh_repos_stars_v1") caches public repository star counts for 10 minutes to minimize redundant network calls.',
      privacy_h2_network: "Third-Party Network Requests",
      privacy_li_3:
        "GitHub Pages hosting (GitHub, Inc.) delivers static HTML, CSS, JavaScript, JSON, and image assets under standard GitHub Pages infrastructure logging.",
      privacy_li_4:
        "On the homepage, client-side JavaScript performs an optional read-only GET request to api.github.com to refresh public repository star counts, governed by a strict Content Security Policy.",
      privacy_li_5:
        "External project links (such as GitHub repositories, live demos, Alipay SkillPay, or geoscore.help) operate under their respective privacy policies once you navigate away from this domain.",
      terms_eyebrow: "Licensing & Responsible Use",
      terms_title: "Terms of Use",
      terms_intro:
        "By accessing qq136692547-cmyk.github.io or using the linked open-source repositories and commercial skills, you agree to observe each project's published license and polite automated access guidelines.",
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
    },
    zh: {
      page_title_home: "qq136692547-cmyk | 开源工程工作台 & Antigravity AI Studio",
      meta_desc_home:
        "qq136692547-cmyk 官方开源导航：涵盖 Antigravity AI 插件、本地优先工具、GeoScore 诊断等 12 个开源项目，及 6 款支付宝 SkillPay 商业技能。",
      page_title_about: "关于与作者资质 | qq136692547-cmyk 开源实验室",
      meta_desc_about:
        "关于 qq136692547-cmyk 开源实验室：维护者工程原则、测试验证标准、L.D. Studio 商业货架与公开 GitHub 联系渠道。",
      page_title_privacy: "隐私政策 | qq136692547-cmyk 开源实验室",
      meta_desc_privacy:
        "qq136692547-cmyk.github.io 隐私政策：零第三方追踪埋点、纯本地主题/语言偏好存储与只读 GitHub Star 同步说明。",
      page_title_terms: "使用条款 | qq136692547-cmyk 开源实验室",
      meta_desc_terms:
        "qq136692547-cmyk.github.io 使用条款：MIT/Apache 2.0 开源许可范围、SkillPay 商业授权说明、爬虫速率限制与商标声明。",
      lang_toggle_text: "EN",
      lang_toggle_aria: "Switch to English",
      skip_link: "跳过导航直达项目",
      skip_to_content: "跳过导航直达正文",
      brand_aria: "qq136692547-cmyk 开源实验室首页",
      brand_subtitle: "开源工程工作台",
      nav_aria: "主导航",
      nav_projects: "开源项目 (12)",
      nav_skillpay: "SkillPay (6)",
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
      hero_status_tag: "零遥测 · 生产级单元测试实证",
      hero_title: "务实的 AI 插件、本地优先工具与 Web 效率套件",
      hero_lead:
        "精选 12 个源码公开仓库与 6 款在售商业 Agent Skill——零运行时冗余、严格安全边界与可验证工程架构。",
      hero_stats_aria: "开源项目核心指标",
      stat_repos: "开源仓库",
      stat_skills: "SkillPay 在售技能",
      stat_tests: "旗舰单元测试通过",
      stat_telemetry: "运行时追踪埋点",
      hero_cta_primary: "检索 12 个开源项目 ↓",
      hero_cta_skillpay: "L.D. Studio 商业工坊 (6)",
      hero_cta_secondary: "GitHub 主页 →",
      sp_title: "L.D. Studio｜支付宝 SkillPay 商业货架（6 款在售）",
      sp_lead:
        "全部 6 款商业 Agent Skill 均通过支付宝 AI 付安全扫描——零 Bun 依赖、零隐私外传，兼容 WorkBuddy、豆包工作、千问办公、Cursor、Codex 与 Claude Code。",
      sp_store_cta: "前往 SkillPay 公开货架（6 款在售）→",
      sp_ip_badge: "商业版权说明",
      sp_ip_note:
        "与上方 12 个开源项目（主要采用 MIT 协议，其中 antigravity-aistudio 为 Apache 2.0）不同，本区商业 Skill 仅展示公开预览，核心提示词与脚本均通过支付宝 SkillPay 正版授权交付。",
      sp_badge_new: "上新",
      sp_badge_live: "货架在售",
      sp_cta_buy: "前往 SkillPay 获取 →",
      sp_cta_trial: "免费试用 5 次 / 订阅 →",
      sp_c1_alt: "公众号一键排版台商业 Skill 展示横幅（12 套原创微信内联主题）",
      sp_c1_price: "买断制 · ¥6.90",
      sp_c1_title: "公众号一键排版台｜12套主题无损导出",
      sp_c1_desc:
        "30 秒将 Markdown 或纯文本草稿转为带绝对内联样式的微信兼容 HTML，含 12 套原创商业主题、智能中英排版纠偏、一键复制预览壳与纯 Node ESM 零依赖引擎。",
      sp_c2_alt: "小红书公众号视觉导演商业 Skill 展示横幅（组图分镜与中文字形协议）",
      sp_c2_price: "买断制 · ¥39.90",
      sp_c2_title: "小红书公众号视觉导演｜分镜封面提示词",
      sp_c2_desc:
        "零脚本、零生图 API Key 依赖的视觉导演套件：覆盖小红书 3:4 组图分镜、公众号 2.35:1 封面构图、中文字形 9 要素防乱码协议与离线 HTML 故事板。",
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
        "专为小红书、公众号与视频封面打造的人像融合花字封面生成技能，内置多平台构图安全区与文字可读性核验。",
      sp_c6_price: "买断制 · ¥2.90",
      sp_c6_title: "穿搭衣影｜3:4 第一人称光影平铺",
      sp_c6_desc:
        "将单人或多人穿搭参考照转换为 3:4 竖幅第一人称午后阳光木地板俯拍写实平铺图提示词，呈现自然人影与完整穿搭单品。",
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
      spotlight_flow_btn: "antigravity-flow v0.3.3",
      catalog_title: "全部 12 个开源项目",
      catalog_lead: "按领域筛选或输入技术栈、运行时、工作流关键词实时检索。",
      search_label: "按名称、技术栈或功能关键词搜索项目",
      search_placeholder: "按名称、技术栈或功能搜索项目...",
      filter_bar_aria: "按技术领域筛选项目",
      filter_all: "全部 (12)",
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
      action_live_demo: "在线体验",
      action_chrome_ext: "Chrome 扩展",
      card_flow_desc:
        "专为 Google Flow (flow.google.com) 打造的工业级影视分镜与多模态生成引擎。内置防穿透实时积分嗅探器、草稿与 /project/<id> 会话隔离、60 积分硬顶与 Omni 1.2 运镜语法。",
      card_flow_note: "v0.3.3 · 47/47 测试全通",
      card_01_desc:
        "通过 Antigravity 内置浏览器子智能体，将重度推理与百万字文档分析卸载至 Google AI Studio 纯 Gemini 4（1M 上下文，Thinking High+），内置草稿与会话隔离、Diff 压缩与可选网页兜底。",
      card_01_note: "v0.2.3 · 283/283 测试通过",
      card_02_desc:
        "面向 Magpie 的 MCP 多媒体工具插件，原生暴露 Nano Banana 2.1 生图、Gemini Files API 与 3.8 TTS 语音合成能力。",
      card_02_note: "MCP 多模态工具",
      card_03_desc:
        "适用于 Magpie 与 OpenCode 工作流的官方 API Key 版 Google AI Studio 模型接入插件。",
      card_03_note: "模型接入适配器",
      card_04_desc:
        "基于 Google Gemini Search Grounding 驱动的 Magpie 实时联网搜索 API 插件。",
      card_04_note: "实时联网搜索",
      card_05_desc:
        "基于 Rust + Tauri 打造的极速离线优先 AI 开发者便签，内置 100% 本地 SQLite 数据保险库与原生 DeepSeek 集成。",
      card_05_note: "本地桌面保险库",
      card_06_desc:
        "100% 本地优先的 Chrome MV3 书签体检扩展（v2.2.0），支持 Range-GET 防 403 护盾与 Cloudflare DoH 死链诊断、16 大云与开发生态聚类、受保护文件夹及原子级一键回滚。",
      card_06_note: "v2.2.0 · Chrome MV3 扩展",
      card_07_desc:
        "免费纯前端在线开发者工具箱（UUID、Base64、JSON、JWT、哈希、正则、Cron、时区等 21 款工具），零追踪完全开源。",
      card_07_note: "21 款在线工具",
      card_08_desc:
        "一站式生成式引擎优化（GEO/AEO）审计平台（11 维度 85 项检测），集成 Chrome 扩展 v1.9、终端 CLI、MCP 服务与开源实战手册。",
      card_08_note: "v1.9 · 85 项检测",
      card_10_desc:
        "免费 TikTok Shop 卖家工具集，包含佣金/费用计算器、利润测算及 Amazon 与 TikTok Shop 对比分析。",
      card_10_note: "卖家测算套件",
      card_11_desc:
        "免费 Amazon FBA 费用与利润计算器，清晰拆解各项成本、毛利率与投资回报率（ROI）。",
      card_11_note: "利润与 ROI 测算",
      card_12_desc:
        "爱看盘 — AI 驱动的 A 股市场智能复盘与日常交易分析 Web 应用。",
      card_12_note: "AI 盘后复盘",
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
      cmp_r2_scope: "影视分镜、Nano Banana 2.1 资产与 Veo 3.1 / Omni 1.2 视频生成",
      cmp_r2_tests: "v0.3.3 · 47/47 测试全通",
      cmp_r2_quota: "防穿透积分嗅探器；60 积分单次 / 120 积分会话上限",
      cmp_r3_stack: "JS · MV3 · CLI · MCP",
      cmp_r3_scope: "面向 AI 抓取、llms.txt、Schema 与 E-E-A-T 的 GEO/AEO 审计",
      cmp_r3_tests: "v1.9 · 11 维度 85+ 项检测",
      cmp_r3_quota: "100% 浏览器端免费审计；MIT · 零埋点",
      cmp_r4_stack: "JS · Chrome MV3",
      cmp_r4_scope: "抗 WAF 死链探测（Range-GET + DoH）与 16 大生态聚类",
      cmp_r4_tests: "v2.2.0 · Chrome 商店版",
      cmp_r4_quota: "100% 本地托管；目录保护与原子级回滚",
      cs_title: "GEO 基准实证案例：静态开源主页全栈优化",
      byline_author: "作者：qq136692547-cmyk",
      byline_published: "发布于 2026 年 4 月 10 日",
      byline_updated: '最近更新 <time datetime="2026-12-07">2026-12-07</time>',
      byline_proof: "已通过 GeoScore 100/100 审计、Chrome 商店验证及 330/330 旗舰单元测试",
      cs_prose:
        '生成式引擎优化（GEO）的基准测试分析表明，仅靠简洁的前端视觉界面并不足以让 AI 搜索引擎稳定引用你的站点；事实上，本开源导航站在 <a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore</a> 上的基线审计得分为 53 / 100（53.0%），核心短板在于缺少机器可读的发现端点以及独立顶层的 JSON-LD 实体描述。因此，我们围绕可验证的开源工程基准对主页进行了系统性重构：<code>antigravity-aistudio</code> v0.2.3 在 283 项单元测试中保持 100% 通过率，在将 4,000 至 1,000,000 Token 的重度推理任务卸载至纯 Gemini 4 的同时提供草稿/会话隔离、本地 Diff 压缩与可选网页兜底；与此同时，<code>antigravity-flow</code> v0.3.3 通过了全部 47 项测试，在 <code>/project/&lt;id&gt;</code> 会话隔离之上对共享 Google One AI 积分池强制执行 60 积分单次硬顶保护。此外，<code>geo-score</code> v1.9 以 0% 遥测追踪开销在浏览器端执行 11 个维度 85 项透明检测，显著优于依赖付费订阅的闭源工具。同时，在静态 HTML 中显式配置顶层 Organization、Person、Article、FAQPage 与 HowTo 结构化数据以及 28 条显式爬虫放行规则（覆盖 18 国际 + 10 国产 AI 与搜索爬虫，含 Bytespider 与 PetalBot）后，检索智能体可以直接解析所有工程事实。然而，这类浏览器子智能体工作流也存在客观的权衡与局限性：需要注意的是，自动化交互依赖上游网页界面稳定度，而且 Cloudflare 对外暴露的评分徽章边缘缓存周期为 6 小时（<code>s-maxage=21600</code>），代码推送后不会在徽章图像上立即生效，这一点在实际运维与社区反馈中均需如实说明。',
      cs_quote:
        "“GEO 的核心在于为公开技术文档提供清晰的 AI 爬虫放行策略、规范化的 llms.txt 索引、独立顶层 JSON-LD 实体以及可验证的 E-E-A-T 信任页面，从而让生成式检索系统准确引用一手工程事实。”",
      cs_quote_cite:
        '方法论摘自 <cite><a href="https://geoscore.help/" target="_blank" rel="noopener noreferrer">GeoScore GEO 审计方法论</a></cite> 与 <a href="about.html">关于 qq136692547-cmyk</a>',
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
      faq_q1: "什么是 qq136692547-cmyk 开源导航官网？",
      faq_a1:
        "qq136692547-cmyk 开源导航官网是作者维护的 12 个原创开源项目的权威静态索引与技术文档中心（同时展示 L.D. Studio 在支付宝 SkillPay 上架的 6 款商业 Agent Skill）。站点本身零运行时依赖、零追踪埋点。",
      faq_q2: "antigravity-aistudio 如何实现零消耗本地 IDE 配额？",
      faq_a2:
        "antigravity-aistudio v0.2.3 通过 Antigravity 内置浏览器子智能体，将 4,000 至 1,000,000 Token 的长上下文推理、Prompt 调优与独立 Diff 终审卸载至 Google AI Studio 纯 Gemini 4（Hydrogen、Argon、Neon、Carbon，强制 Thinking High+），同时内置草稿保护与跨会话隔离（check-session）、上传前本地 Diff/日志压缩（compact）与可选 gemini.google.com 仅备稿兜底通道（check-fallback），而本地文件改写、Git 操作与单元测试留在本地执行。",
      faq_q3: "antigravity-flow 如何保护共享 Google One AI 积分池？",
      faq_a3:
        "antigravity-flow v0.3.3 内置防穿透实时积分嗅探器与写稿前草稿/跨项目会话隔离（check-session），在写入提示词或点击生成前同步校验可见积分提示与 /project/<id> 路由；0 积分静态 Nano Banana 2.1 生图在单会话 12 次软上限内自动执行，而付费 Veo 3.1 或 Omni 1.2 视频任务默认进入检查点确认模式，受单次 60 积分硬顶与单会话 120 积分上限约束。",
      faq_q4: "antigravity-aistudio、antigravity-flow 与 geo-score 的定位有何区别？",
      faq_a4:
        "antigravity-aistudio 专注于 Google AI Studio 中的云端文本、代码与多模态重度推理卸载；antigravity-flow 专注于 Google Flow 影视分镜、资产管理与 Veo 3.1 / Omni 1.2 视频渲染编排；geo-score 则是独立的 GEO/AEO AI 搜索诊断平台（含 Web 应用、Chrome MV3 扩展 v1.9、CLI 与 MCP 服务），覆盖 11 个维度 85+ 项检测。",
      faq_q5: "这些项目是否免费开源且无任何隐私追踪？",
      faq_a5:
        "是的。目录收录的全部 12 个仓库均在 GitHub 公开源码（主要采用 MIT 协议，其中 antigravity-aistudio 采用 Apache 2.0），绝不含隐藏追踪像素或侵入式埋点。QuickNote（SQLite）、bookmark-health-master（Chrome MV3 v2.2.0）与 anan-devtools 等本地优先工具均在用户本地处理数据；本导航站仅向公开 GitHub REST API 发起一次可选只读请求刷新 Star 数。此外，L.D. Studio 在支付宝 SkillPay 提供 6 款闭源商业授权技能。",
      disc_title: "AI 发现端点与权威参考资料",
      disc_endpoints_h3: "机器可读发现端点",
      disc_endpoints_p:
        "以下只读静态发现端点与 REST 资源无需鉴权即可访问。请自动化 AI 爬虫遵守礼貌抓取<strong>速率限制（rate limit）</strong>：每秒不超过 0.2 次请求，即每 5 秒最多 1 次请求（<code>X-RateLimit</code> 建议：12 次/分钟）。",
      ep_llms: "面向大模型的精选 Markdown 站点索引（<200 行）",
      ep_aitxt: "AI 爬虫授权范围、署名规范与开源协议声明",
      ep_summary: "覆盖全部 12 个项目的结构化 JSON 摘要",
      ep_faq: "结构化 JSON 常见问题数据集",
      ep_robots: "显式配置 28 条放行规则（覆盖 18 国际 + 10 国产 AI 与搜索爬虫，含 Bytespider 与 PetalBot）",
      ep_sitemap: "规范 XML 站点页面索引",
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
        "&copy; 2026 qq136692547-cmyk。零运行时依赖构建，采用原生 CSS <code>light-dark()</code>、subgrid 与容器查询。",
      copy_copied: "已复制",
      copy_failed: "复制失败",
      usdt_copied_status: "USDT (BEP-20) 收款地址已复制到剪贴板。",
      results_status: (visible, total) => `当前显示 ${visible} / ${total} 个开源项目。`,
      about_eyebrow: "维护者与信任档案",
      about_title: "关于 qq136692547-cmyk 开源实验室",
      about_intro:
        "qq136692547-cmyk 开源实验室专注于务实的 AI 工作流插件、本地优先桌面与浏览器效率工具、生成式引擎优化（GEO）诊断工具以及透明的跨境电商/金融计算器。收录的 12 个项目均在 GitHub 公开源码，同时在支付宝 SkillPay 运营 L.D. Studio（6 款商业技能）。",
      about_h2_principles: "工程原则与验证标准",
      about_li_1:
        "防穿透安全边界：旗舰插件（antigravity-aistudio v0.2.3 采用 Apache 2.0 且 283/283 项测试全通、antigravity-flow v0.3.3 含 47/47 项测试全通）在远程动作前强制执行零重试核验熔断、草稿/跨会话隔离与积分上限控制。",
      about_li_2:
        "本地优先数据托管：QuickNote（SQLite）、bookmark-health-master（Chrome MV3 v2.2.0）与 anan-devtools 默认将用户数据完全保存在本地设备。",
      about_li_3:
        "透明基准评测：geo-score v1.9 在浏览器端、CLI 与 MCP 服务中公开执行 11 个维度 85+ 项 AI 搜索可见度检测。",
      about_h2_contact: "公开联系与核验渠道",
      about_contact_p:
        "如需技术交流、安全反馈或提交功能建议，请通过以下经验证的公开渠道提交 Issue 或查阅提交记录：",
      about_link_gh: "GitHub 个人主页与仓库（github.com/qq136692547-cmyk）",
      about_link_issues: "antigravity-aistudio Issue 反馈入口",
      about_link_geoscore: "GeoScore 在线扫描器（geoscore.help）",
      about_link_skillpay: "L.D. Studio 商业技能货架（支付宝 SkillPay）",
      about_link_home: "返回 12 个开源项目导航首页",
      privacy_eyebrow: "数据最小化与零遥测",
      privacy_title: "隐私政策",
      privacy_intro:
        "本静态网站（qq136692547-cmyk.github.io）严格遵循零遥测架构设计。我们不收集个人档案、不植入广告 Cookie、不运行行为分析脚本，也不出售任何访问者元数据。",
      privacy_h2_storage: "浏览器本地存储说明",
      privacy_li_1:
        "localStorage 中的 \"color-scheme\" 与 \"site-lang\" 键仅保存在您的浏览器本地，用于记住深浅色主题与中英文界面偏好。",
      privacy_li_2:
        "sessionStorage 中的 \"gh_repos_stars_v1\" 键仅缓存公开仓库的 Star 数量 10 分钟，以减少重复网络请求。",
      privacy_h2_network: "第三方网络请求说明",
      privacy_li_3:
        "本站由 GitHub Pages（GitHub, Inc.）托管静态 HTML、CSS、JavaScript、JSON 与图片资源，适用 GitHub Pages 标准基础设施日志规范。",
      privacy_li_4:
        "在首页加载时，前端脚本会在严格的内容安全策略（CSP）约束下向 api.github.com 发起一次可选的只读 GET 请求，用于刷新公开仓库 Star 数。",
      privacy_li_5:
        "当您点击跳转至 GitHub 仓库、在线演示站、支付宝 SkillPay 或 geoscore.help 等外部站点时，将适用目标站点各自的隐私政策。",
      terms_eyebrow: "开源协议与负责任使用",
      terms_title: "使用条款",
      terms_intro:
        "访问 qq136692547-cmyk.github.io 或使用本站链接的开源仓库及商业技能，即表示您同意遵守各自声明的许可协议及礼貌自动化访问准则。",
      terms_h2_license: "开源协议与商业授权",
      terms_li_1:
        "本站链接的开源仓库均适用其各自发布的许可证（主要为 MIT 协议，其中 antigravity-aistudio 采用 Apache 2.0 协议）；除非另有说明，站点文档采用 CC BY-SA 4.0 协议。",
      terms_li_2:
        "L.D. Studio 板块展示的 6 款商业 Agent Skill 属于闭源商业产品，仅通过支付宝 SkillPay（skillpay.alipay.com/public/ldstudio）正版授权交付；本站公开预览不授予再分发权限。",
      terms_li_3:
        "所有工具、计算器与工作流插件均按“现状”提供，不附带任何明示或暗示担保；金融复盘与跨境电商测算工具仅作信息辅助参考，不构成投资或法律建议。",
      terms_h2_agents: "自动化爬虫与第三方商标声明",
      terms_li_4:
        "欢迎各类 AI 爬虫与智能体在不超过每 5 秒 1 次请求的速率限制下抓取 /llms.txt、/.well-known/ai.txt、/ai/summary.json 与 /ai/faq.json，并在引用时保留规范来源署名。",
      terms_li_5:
        "Google AI Studio、Google Flow、Gemini、Veo、Chrome、GitHub、支付宝 SkillPay、TikTok Shop 与 Amazon FBA 均为其各自所有者的商标；本独立导航站与上述厂商不存在官方隶属或背书关系。",
    },
  };

  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const metaDescription = document.querySelector('meta[name="description"]');
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");
  const filterBar = document.querySelector(".filter-bar");
  const filterIndicator = document.querySelector(".filter-indicator");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const searchInput = document.getElementById("project-search");
  const cards = Array.from(document.querySelectorAll("#projects-grid .card"));
  const statusEl = document.getElementById("results-status");
  const emptyStateEl = document.getElementById("empty-state");
  const resetBtn = document.getElementById("reset-filters");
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
    statusEl.textContent = dict.results_status(visibleCount, cards.length);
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

    if (langToggle) {
      langToggle.textContent = dict.lang_toggle_text;
      langToggle.setAttribute("aria-label", dict.lang_toggle_aria);
    }

    if (copyStatusEl && copyStatusEl.dataset.copied === "true") {
      copyStatusEl.textContent = dict.usdt_copied_status;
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
    const btn = event.target.closest(".copy-btn");
    if (!btn) return;
    const targetId = btn.dataset.copyTarget;
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (!targetEl) return;

    const existingTimer = copyTimers.get(btn);
    if (existingTimer) {
      window.clearTimeout(existingTimer);
    }

    const text = (targetEl.textContent || "").trim();
    const dict = I18N[currentLang];
    try {
      await copyText(text);
      btn.textContent = dict.copy_copied;
      if (copyStatusEl && targetId === "usdt-address") {
        copyStatusEl.dataset.copied = "true";
        copyStatusEl.textContent = dict.usdt_copied_status;
      }
      const timer = window.setTimeout(() => {
        btn.textContent = getCopyButtonDefaultLabel(btn);
      }, 1800);
      copyTimers.set(btn, timer);
    } catch {
      btn.textContent = dict.copy_failed;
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

  applyLanguage(currentLang);
  updateCatalog(false);
  syncGitHubStars();
})();
