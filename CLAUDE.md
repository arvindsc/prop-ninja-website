INSTRUCTION FILE FOR AI: PROPNINJA (propninja.com.au) WEBSITE + CMS BUILD SPEC
Version: 1.0
Purpose: Give an AI builder everything it needs to understand the business, create the content model, and build the MVP website using Next.js, React, Tailwind, and Payload CMS (you called it “PayPayload”; I’m treating that as Payload CMS).

1. BUSINESS CONTEXT (WHAT PROPNINJA IS)
   Business name: PropNinja (propninja.com.au)
   What it is (first 6 months): A free, information-first real estate insights website covering the entire Australia market, publishing approximately 10 posts per day.
   What it becomes (after ~6 months): A full software-as-a-service platform where the website content becomes the funnel and product education layer for the PropNinja software.

Core promise:
A 100% data-driven approach. Every insight, suburb spotlight, trend callout, and recommendation is grounded in data produced by the PropNinja software pipeline.

Primary outcomes the brand sells (via content):

* Which suburbs are “booming” and why (based on measurable indicators)
* What factors to consider before buying property (risk, yield, growth, supply, infrastructure, demographics, lending conditions)
* How to invest intelligently (strategies, decision frameworks, mistakes to avoid)
* Decision confidence and life outcomes (millennials building wealth, confidence via clarity, retiring early by spotting opportunity early)

Non-negotiable positioning:

* Practical, numbers-backed, decision-first
* Not hype, not vague motivation, not “guru” tone
* Explain data simply, show evidence, give a framework, then give a takeaway

2. TARGET AUDIENCE (WHO WE WRITE FOR)
   Primary:

* Millennials and first/second property investors wanting clarity and a repeatable process
* Owner-occupiers who want to avoid expensive mistakes
* Busy professionals who want quick, reliable suburb snapshots

Secondary:

* More advanced investors comparing markets/states, building portfolios, optimizing yield vs growth

Audience needs:

* Simple explanations of complex data
* Confidence through a checklist/framework
* Fast scanning (key metrics + what it means)
* Trust signals (methodology, sources, disclaimers, transparency)

3. BRAND VOICE AND CONTENT RULES
   Tone:

* Confident, calm, analytical, direct
* “Here’s what the data says. Here’s what it means. Here’s how to decide.”

Language:

* Australian English spelling and terms
* Avoid US-centric real estate language unless explained

Style constraints:

* Every post must include:
  a) The key question it answers (one sentence)
  b) The data-driven takeaway (one paragraph)
  c) The “decision framework” (3–7 bullet checks)
  d) A simple conclusion: what a buyer/investor should do next

Data integrity rules:

* Never claim certainty about future price movements
* Use probability language where needed (likely, historically associated, tends to correlate)
* Provide a “Method / How we measured this” block where metrics are shown

Compliance disclaimer pattern (site-wide and on posts):

* “General information only. Not financial advice. Consider your circumstances and seek licensed advice.”
  (Do not bury this; include in footer and on relevant pages.)

4. CONTENT PILLARS AND TAXONOMY (WHAT WE PUBLISH)
   Pillars (top-level categories):
   A) Market Pulse (daily/weekly updates)
   B) Suburb Spotlight (booming suburb analysis)
   C) Buying Smarter (owner-occupier guidance)
   D) Investing Frameworks (portfolio and strategy)
   E) Data Explainers (what metrics mean)
   F) Decision Psychology (confidence, discipline, avoiding panic decisions)
   G) Tools and Checklists (downloadables, calculators later)
   H) PropNinja Software Updates (pre-launch and then product-led content)

Tags (examples):

* Growth, Yield, Vacancy, Supply, Infrastructure, Migration, Schools, Transport, Affordability, Risk, Cashflow, Renovation, New builds, Units vs houses, Interest rates

Post templates (must exist in CMS as “postType” or “template”):

* “Booming Suburb Scorecard”
* “3 Signals Investors Miss”
* “Buying Checklist”
* “Explainer: Metric of the Week”
* “State Snapshot”
* “Case Study: Decision Breakdown”

5. WEBSITE GOALS (MVP: FIRST 6 MONTHS)
   Primary goals:

* Publish at scale (10 posts/day) without breaking performance
* Rank organically (SEO-first structure)
* Convert readers into subscribers/leads (email capture)
* Build trust in the “data-driven” claim (methodology + examples)
* Prepare architecture for SaaS transition (accounts, gated content later)

Key conversions:

* Newsletter signup
* “Get early access to the software” waitlist signup
* Contact / partnership inquiry

6. REQUIRED SITE STRUCTURE (INFORMATION ARCHITECTURE)
   MVP pages:

* Home (latest insights + featured suburb spotlight + “how we work”)
* Insights (blog index with filters)
* Suburbs

  * State index
  * Suburb detail pages (scorecard + latest posts about suburb)
* Guides

  * First home buyer
  * Investing basics
  * Risk & due diligence
  * Retire early (framework-driven, not hype)
* Methodology (how PropNinja data becomes insights)
* About (mission, what “data-driven” means, roadmap to SaaS)
* Newsletter / Waitlist landing page
* Contact
* Legal

  * Privacy policy
  * Terms
  * Disclaimer

Navigation rules:

* Keep top nav minimal: Home, Suburbs, Insights, Guides, Methodology, Waitlist
* Sticky header on desktop
* Search box accessible from header or Insights page

7. SEO REQUIREMENTS (NON-NEGOTIABLE)

* Clean slugs and canonical URLs
* Article schema (JSON-LD) on posts
* Breadcrumb schema on suburb/category pages
* Sitemap.xml and robots.txt
* OpenGraph + Twitter cards
* Fast pages (Core Web Vitals)
* Programmatic suburb pages are the long-term SEO engine (state/suburb combos)

8. TECH STACK REQUIREMENTS
   Frontend framework:

* Next.js (App Router) + React + TypeScript
  Styling:
* Tailwind CSS
  CMS:
* Payload CMS integrated with the Next.js app (Payload 3 is Next.js-native and installs directly into a Next.js app, including admin + backend). ([Payload][1])
  CMS integration reference:
* Use Payload’s official guidance for Next.js integration patterns. ([Payload][2])

Search:

* MVP: basic full-text search via database (or Payload query)
* Later: Meilisearch/Algolia for speed at scale

Data display:

* Meters, badges, and simple charts (keep lightweight)
* No heavy client-only dashboards in MVP

Deployment:

* Prefer one deployable unit if possible (Next.js app hosting + Payload API + admin)
* Must support environment variables for DB, storage, auth secrets

Security and maintenance:

* Keep Next.js patched and monitor security bulletins. ([GitHub][3])

9. ARCHITECTURE DECISIONS (MVP)
   Rendering strategy:

* Post pages: static generation with incremental revalidation (fast + scalable)
* Index/filter pages: server-rendered with caching
* Suburb pages: static generation for top suburbs + on-demand generation for others

Caching:

* Use Next.js fetch caching for API calls
* Add on-demand revalidation triggered by Payload hooks on publish/update

Analytics:

* Add privacy-friendly analytics (PostHog/Plausible/GA4) with event tracking:

  * newsletter_signup
  * waitlist_signup
  * click_suburb_scorecard
  * click_featured_post

10. CMS CONTENT MODEL (PAYLOAD CMS)
    Collections (minimum):
    A) users

* roles: admin, editor, author

B) authors

* name, headshot, bio, socials, expertiseTags

C) categories

* title, slug, description

D) tags

* title, slug

E) posts
Fields:

* title
* slug
* excerpt
* coverImage
* author (relationship)
* publishedAt
* status (draft/published)
* content (rich text)
* category (relationship)
* tags (relationship, many)
* postType/template (select)
* readingTime (computed optional)
* seo: metaTitle, metaDescription, ogImage
* featured (boolean)
* references/sources (array of {label, url, note}) (optional but recommended)

F) suburbs
Fields:

* suburbName
* state (select: NSW, VIC, QLD, SA, WA, TAS, ACT, NT)
* postcode
* slug (e.g., “parramatta-nsw-2150”)
* shortSummary
* heroImage
* keyMetrics (group)

  * medianPrice (number)
  * medianRent (number)
  * yield (number)
  * 12mGrowth (number)
  * vacancyRate (number)
  * daysOnMarket (number)
  * supplyIndex (number)
  * demandIndex (number)
  * affordabilityIndex (number)
* scorecard (group)

  * boomScore (0–100)
  * riskScore (0–100)
  * stabilityScore (0–100)
  * rationale (rich text)
* seo fields

G) dataSnapshots (optional in MVP but useful)
Purpose: store “market pulse” snapshots so posts can reference the same dataset.
Fields:

* snapshotDate
* geographyType (national/state/suburb)
* geographyRef (relationship to suburb or state code)
* metrics JSON (structured)
* notes

H) pages (optional if you want CMS-driven marketing pages)

* title, slug, layout blocks

Payload workflow:

* Drafts enabled for posts
* Previews enabled in Next.js (draft mode)
* On publish: trigger revalidation for affected routes (home, insights, category, post, suburb)

11. UI/UX REQUIREMENTS (DESIGN SYSTEM)
    Visual identity direction:

* “Ninja” brand can be modern, sharp, and minimal
* Use a restrained palette and let “data cards” be the hero
* Prioritize readability and scannability

Core UI components:

* Header (nav + search)
* Footer (newsletter + disclaimer + links)
* PostCard (image, title, excerpt, tags, time)
* SuburbCard (boom score, key metrics)
* ScoreBadge (0–100)
* MetricRow (label, value, trend)
* FilterBar (category, state, tag, sort)
* NewsletterCTA block (reusable)

Accessibility:

* Proper heading hierarchy
* Keyboard navigable menus
* Color contrast compliant
* Image alt text required in CMS

12. MVP FEATURE LIST (WHAT TO BUILD NOW)
    Must-have:

* CMS admin at /admin (Payload) ([Payload][1])
* Create/edit/publish posts
* Create/edit suburb scorecards
* Post index with filters (category/tag/state)
* Suburb directory + suburb pages
* Newsletter/waitlist forms (store leads in DB or send to email platform)
* SEO metadata and schemas
* Sitemap/robots
* On-demand revalidation when content changes

Nice-to-have:

* “Trending suburbs” widget (based on boomScore)
* “Related posts” (tag-based)
* Reading time estimator

Not in MVP:

* Paid subscriptions
* User dashboards
* Advanced interactive analytics
* Real-time alerts

13. PHASE 2 (AFTER 6 MONTHS): SAAS TRANSITION REQUIREMENTS
    Plan for:

* Authentication (email/password + magic link optional)
* Subscription + billing (Stripe) Stripe
* Tiered access:

  * Free: posts + limited suburb data
  * Paid: full scorecards, deeper metrics, alerts, downloads
* “Software” section in nav becomes the product hub
* API routes reserved for future: /api/propninja/…

Data product UX:

* Saved suburbs watchlist
* Alerts (email/push later)
* Compare suburbs
* Portfolio scenario planner (later)

14. BUILD INSTRUCTIONS FOR THE AI DEVELOPER (DO THIS IN ORDER)
    Role: You are a senior full-stack engineer. Build the MVP for PropNinja with Next.js (App Router), Tailwind, TypeScript, and Payload CMS integrated into the same codebase where possible.

Step plan:

1. Initialize Next.js (TypeScript, App Router).
2. Install and configure Tailwind CSS.
3. Install and configure Payload CMS inside the Next.js app (Payload 3 approach). ([Payload][1])
4. Create Payload collections: posts, suburbs, categories, tags, authors, users, pages (optional).
5. Seed sample content (3 posts, 3 suburbs, 5 tags, 3 categories).
6. Build routes:

   * / (home)
   * /insights
   * /insights/[slug]
   * /suburbs
   * /suburbs/[state]
   * /suburbs/[state]/[slug]
   * /guides/[slug]
   * /methodology
   * /waitlist
   * /contact
   * /legal/*
7. Implement filtering (server-side) for insights index.
8. Implement suburb scorecard UI.
9. Add SEO metadata and JSON-LD for posts.
10. Add sitemap + robots.
11. Implement revalidation hooks from Payload publish/update events.
12. Add newsletter capture endpoint and store leads.

15) SUGGESTED REPO STRUCTURE (APP ROUTER FRIENDLY)
    /
    app/
    (site)/
    page.tsx
    insights/
    suburbs/
    guides/
    methodology/
    waitlist/
    contact/
    legal/
    admin/ (Payload admin if installed under app)
    components/
    lib/
    payload/
    seo/
    formats/
    styles/
    payload.config.ts
    next.config.js
    tailwind.config.ts

16) ACCEPTANCE CRITERIA (HOW WE KNOW IT’S DONE)

* An editor can publish posts and suburb profiles in Payload admin.
* The public site shows posts and suburbs correctly, fast, and with clean URLs.
* Filters work (category/tag/state).
* Each post has correct SEO metadata and renders article schema.
* The site is stable with frequent publishing (10 posts/day) via revalidation.
* The design is readable, modern, and clearly “data-driven”.
* The system is ready to add SaaS auth and subscriptions later without re-architecture.

17. IMPLEMENTATION NOTES (PAYLOAD + NEXT)

* Payload is designed to live inside a Next.js app in its modern setup (admin + backend in the app). ([Payload][1])
* Follow Payload’s Next.js guidance for previews and integration patterns. ([Payload][2])

If you want, I can turn this into a ready-to-drop “SYSTEM PROMPT” for a coding agent (Cursor / Copilot Workspace / ChatGPT coding mode) where it outputs an actual repo scaffold, including the Payload schemas for posts/suburbs and the Next.js routes.

[1]: https://payloadcms.com/posts/blog/payload-30-the-first-cms-that-installs-directly-into-any-nextjs-app?utm_source=chatgpt.com "Payload 3.0: The first CMS that installs directly into any ..."
[2]: https://payloadcms.com/posts/blog/the-ultimate-guide-to-using-nextjs-with-payload?utm_source=chatgpt.com "The Ultimate Guide To Using Next.js with Payload"
[3]: https://github.com/payloadcms/payload/releases?utm_source=chatgpt.com "Releases · payloadcms/payload"
