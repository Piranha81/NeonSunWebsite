# AGENTS.md — NeonSun Website

You are building the official static marketing website for **NeonSun**, an audio-plugin brand.

Your objective is a professional, premium, fast, accessible, and easy-to-maintain website for two free audio plugins:

- **NeonSun Accent**: multiband transient shaper.
- **NeonSun MeierCrossFeed**: stereo crossfeed for headphone mixing and mastering.

Build a complete, production-ready static site. Do not create a web application, CMS, backend, database, authentication system, or JavaScript-heavy interface.

## Operating mode

Work in small, verifiable increments.

Before writing code, create and show a short implementation plan:
1. Exact files to create or modify.
2. Content sources to use.
3. Acceptance criteria for the increment.
4. Verification steps.

Do not begin a new section until the previous one meets its acceptance criteria.

If you encounter an error:
- Read the exact error.
- Identify the smallest likely cause.
- Make one focused correction.
- Re-run the relevant verification.
- If the same issue persists after two focused attempts, stop and report:
  - Exact error or symptom.
  - Files and lines involved.
  - What you tried.
  - The smallest decision required from the user.

Do not loop, guess repeatedly, delete work, or make broad refactors to escape an error.

## Non-negotiable stack

Use **vanilla HTML5, CSS, and JavaScript**.

Allowed:
- Semantic HTML.
- Modern CSS: custom properties, Flexbox, Grid, container queries only if useful.
- Small vanilla JavaScript modules.
- Bootstrap 5 CSS and, only if genuinely necessary, its accessible JS components.

Not allowed without explicit user approval:
- React, Vue, Svelte, Angular, TypeScript.
- Node, npm, pnpm, Yarn, Vite, Webpack, esbuild, Parcel, or any build pipeline.
- Tailwind, Sass, Less, PostCSS, CSS-in-JS.
- jQuery, animation libraries, icon libraries, sliders, carousels, lightboxes.
- Analytics, cookies, tracking, ads, external fonts, external CSS/JS CDNs.
- Backend frameworks, databases, forms with server processing, authentication.
- Any new dependency, configuration file, or tool.

If Bootstrap is used:
- Import only the needed CSS and JS assets.
- Do not use Bootstrap’s default visual style as the identity of the site.
- Override its components with a coherent NeonSun design system.
- Do not use Bootstrap JavaScript unless it solves a concrete accessibility or interaction problem.

The site must deploy directly to **Netlify** as a static site. Prefer zero build steps. If a build step becomes unavoidable, stop and ask the user before adding it.

## Repository layout

Create exactly this structure:

```text
/
├── AGENTS.md
├── README.md
├── index.html
├── accent.html
├── meiercrossfeed.html
├── about.html
├── contact.html
├── 404.html
├── netlify.toml
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   ├── img/
│   └── fonts/          # only if the user later supplies a licensed font
└── docs/
    ├── content-plan.md
    └── asset-inventory.md
```

Rules:
- Use lowercase, hyphenated filenames.
- Keep one CSS file unless it becomes genuinely difficult to maintain.
- Keep JavaScript minimal and progressive-enhancement only.
- Do not create unused templates, components, folders, or placeholder files.
- Do not modify or write into the source plugin folders.

## Source material

Read-only source locations:

- `C:\Progetti\NeonSunAccentMB`
- `C:\Progetti\NeonSunMeierCrossFeed`

These folders contain the NeonSun logo, the draft Accent manual, the MeierCrossFeed `README.md`, and potentially useful UI assets.

Before building product pages:
1. Inventory usable files in both folders.
2. Record findings in `docs/asset-inventory.md`.
3. Identify logo files, screenshots, icons, manuals, README content, supported formats, and any factual product information.
4. Do not alter, move, rename, or overwrite anything in those source folders.

Content rules:
- Use only facts explicitly present in the local source material.
- Do not infer unsupported claims about CPU use, sound quality, compatibility, versions, awards, reviews, users, downloads, or performance.
- If a fact is unavailable, write `Details coming soon` or leave a clearly marked placeholder.
- Rewrite manual/README material into concise website copy. Do not paste long source text.
- Preserve exact product names: `NeonSun Accent` and `NeonSun MeierCrossFeed`.

## Brand direction

Create a premium, technical, dark, precise pro-audio identity.

- Use the existing NeonSun logo from the source folders.
- Derive the `NeonSun` wordmark treatment from the branding visible in the plugin assets. Do not invent a different brand name.
- Use a dark interface with restrained accent color and strong readability.
- Favor clean grids, clear hierarchy, generous spacing, and focused product presentation.
- Take general inspiration from FabFilter, Plugin Alliance, Acon Digital, and Kazrog, but do not copy their layouts, copy, assets, or visual identity.
- Avoid gimmicks: no autoplay audio, parallax, heavy video, 3D scenes, excessive gradients, or decorative animations.
- Motion must be subtle, purposeful, and disabled safely for users who prefer reduced motion.

## Design system

Before building pages, define these in `assets/css/styles.css`:

- Color tokens: background, surface, border, primary text, secondary text, accent, success, warning, error.
- Type scale: display, h1, h2, h3, body, small, label.
- Spacing scale.
- Radius, border, shadow, and focus-ring tokens.
- Button variants: primary, secondary, ghost, external link.
- Card, section, badge, feature-list, and CTA patterns.
- Responsive breakpoints.

Requirements:
- Use CSS custom properties.
- Use a system font stack unless the user supplies a licensed web font.
- Ensure body text has at least 4.5:1 contrast; large text at least 3:1.
- Ensure visible focus styles for all interactive elements.
- Ensure the layout works from 320 px to wide desktop screens.
- Do not use color as the only indicator of state.

## Site information architecture

Global navigation must contain, in this order:

1. Home
2. NeonSun Accent
3. NeonSun MeierCrossFeed
4. About
5. Contact

The footer must include:
- Product links.
- About link.
- Contact link.
- Copyright: `© <current year> NeonSun. All rights reserved.`
- No social links unless the user provides real URLs.

Every page must have:
- Unique `<title>`.
- Unique meta description, maximum 155 characters.
- One `h1`.
- Canonical URL left as a clearly marked placeholder if the final domain is unknown.
- Open Graph basic tags.
- A skip-to-content link.
- Consistent header and footer.

## Page specifications

### `index.html` — Home

Sections, in this order:
1. Hero: concise value proposition, primary CTA to products, secondary CTA to About.
2. Products: two equal product cards with name, one-line benefit, short description, and CTA.
3. Why NeonSun: three concise value points, no unsupported claims.
4. Free plugins: clearly state that both products are currently free.
5. Final CTA: direct users to the two product pages.

Copy limits:
- Hero headline: maximum 10 words.
- Hero subheadline: maximum 25 words.
- Product descriptions: maximum 35 words each.
- No fake testimonials, ratings, download counts, or urgency tactics.

### `accent.html` — NeonSun Accent

Required sections:
1. Product hero: name, one-sentence positioning, primary download CTA.
2. What it does: concise high-level explanation.
3. Key features: 4 to 6 concise benefit-led bullets.
4. Visual / UI screenshot: existing asset if usable, otherwise labeled placeholder.
5. How it works: only content supported by the draft manual.
6. Download: free download CTA and external link placeholder.
7. Related product: link to MeierCrossFeed.

### `meiercrossfeed.html` — NeonSun MeierCrossFeed

Required sections:
1. Product hero: name, one-sentence positioning, primary download CTA.
2. What it does: concise high-level explanation.
3. Key features: 4 to 6 concise benefit-led bullets.
4. Visual / UI screenshot: existing asset if usable, otherwise labeled placeholder.
5. How it works: only content supported by the README.
6. Download: free download CTA and external link placeholder.
7. Related product: link to Accent.

### `about.html` — About

Include:
- Short NeonSun introduction.
- Focus on useful, high-quality audio tools.
- Current product direction.
- No fabricated company history, team details, locations, or claims.

### `contact.html` — Contact

Include:
- A simple contact introduction.
- A real email address if available; otherwise a clearly marked placeholder.
- No backend form, third-party form service, or newsletter signup.

### `404.html` — Not found

Include:
- Clear message.
- Link to Home.
- Links to both product pages.
- Consistent header and footer.

## Downloads

Both plugins are currently free.

- Each product page must have one prominent download CTA.
- Use this placeholder pattern:

```html
<!-- REPLACE: final Gumroad or Ko-fi download URL -->
<a class="button button-primary"
   href="[https://example.com/neonsun-accent-download](https://example.com/neonsun-accent-download)"
   target="_blank"
   rel="noopener noreferrer">
   Download NeonSun Accent free
</a>
```

- Use the same pattern for MeierCrossFeed.
- Do not label a placeholder as “Buy”.
- Do not create local installer files or fake download behavior.
- Do not claim a specific marketplace until the user provides the final URL.

## Images and placeholders

- Prefer existing local assets: logo, UI screenshots, product visuals.
- Use responsive images where appropriate.
- Provide meaningful `alt` text for informative images.
- Use empty `alt=""` only for decorative images.
- If an image is missing, create a clean branded placeholder block, not a random unrelated photo.
- Mark every replacement point:

```html
<!-- REPLACE: NeonSun Accent UI screenshot -->
```

- Do not hotlink images from arbitrary websites.
- Do not use copyrighted imagery without permission.
- Do not commit large source images when optimized web versions can be created.

## Accessibility requirements

Every page must pass these checks:

- Semantic landmarks: `header`, `nav`, `main`, `footer`.
- Logical heading order.
- Descriptive link text; no “click here”.
- Keyboard-operable navigation and CTAs.
- Visible focus indicator.
- Adequate contrast.
- Responsive layout without horizontal scrolling at 320 px.
- Content remains readable with JavaScript disabled.
- External links use `rel="noopener noreferrer"` when opening in a new tab.
- Respect `prefers-reduced-motion`.

## Performance rules

- No render-blocking third-party scripts.
- No web fonts unless explicitly supplied and approved.
- Keep initial JavaScript under 10 KB minified; preferably zero JavaScript.
- Use `loading="lazy"` and explicit `width`/`height` for below-the-fold raster images.
- Use SVG for logos, icons, and simple graphics where appropriate.
- Avoid duplicate CSS rules and unused CSS.
- Do not add libraries for functionality achievable with native HTML/CSS.

## Verification

After every meaningful change, verify:

```text
1. Open each changed page in a browser.
2. Confirm no console errors.
3. Confirm all internal links resolve.
4. Confirm all local images and CSS/JS assets load.
5. Resize from 320 px to desktop width.
6. Tab through header, main content, CTAs, and footer.
7. Confirm the page remains usable with JavaScript disabled.
8. Confirm no unsupported factual claims were added.
```

Before declaring an increment complete, provide:
- Files changed.
- What was implemented.
- Acceptance criteria met.
- Known placeholders.
- Any blocked decision or missing asset.

## Delivery phases

Work in four large, sequential phases. Do not stop after trivial sub-tasks.

A phase is complete only when every acceptance criterion is met and you provide:
- Files created or modified.
- What was implemented.
- Verification results.
- Remaining placeholders or user decisions.

Do not proceed to the next phase until the user explicitly approves the completed phase.

### Phase 1 — Foundation and home

Create:
- `docs/asset-inventory.md`
- `docs/content-plan.md`
- `assets/css/styles.css`
- `assets/js/main.js`, only if needed
- `index.html`
- `accent.html`, `meiercrossfeed.html`, `about.html`, `contact.html`, `404.html` as complete structural stubs
- Shared header and footer
- Global navigation
- Design tokens and reusable components
- Complete Home page

Acceptance criteria:
- All six pages exist and are reachable through navigation.
- Header, footer, typography, colors, buttons, cards, and section patterns are consistent.
- Home page is complete according to its specification.
- Product pages contain correct product names, positioning, feature sections, visual placeholder, and download CTA.
- Site is responsive from 320 px upward.
- Core navigation and content work without JavaScript.
- No broken internal links or missing assets.

### Phase 2 — Product pages

Complete:
- `accent.html`
- `meiercrossfeed.html`

Use only verified facts from the local source material.

Acceptance criteria:
- Each page has hero, description, key features, visual or labeled placeholder, supported how-it-works section, download CTA, and related-product link.
- Download CTAs use clearly replaceable external placeholders.
- No unsupported claims, specifications, compatibility statements, or invented details.
- Product pages are visually consistent with the Home page and design system.

### Phase 3 — Completion and deployment

Complete:
- `about.html`
- `contact.html`
- `404.html`
- SEO metadata
- Accessibility improvements
- Responsive refinement
- `netlify.toml`
- `README.md`

Acceptance criteria:
- Every page has unique title, meta description, one h1, canonical placeholder if needed, and Open Graph tags.
- Contact page contains no backend form.
- 404 page is styled consistently.
- Site can be deployed to Netlify as a static site.
- README explains structure, local preview, replacement points, and deployment.

### Phase 4 — Final audit and polish

Perform a full site review. Do not add new features.

Check and correct:
- Visual consistency.
- Copy clarity and factual accuracy.
- Internal links.
- Image alt text.
- Heading structure.
- Keyboard navigation.
- Color contrast.
- Responsive behavior.
- JavaScript-disabled usability.
- Unused CSS/JS.
- Placeholder coverage.
- Netlify deployment readiness.

Acceptance criteria:
- Complete the Definition of Done checklist.
- Report every remaining placeholder and required user decision.
- Do not declare completion unless all checklist items pass.

## Definition of done

The project is complete only when all items are true:

- [ ] All six pages exist and are reachable from global navigation.
- [ ] Every page has a unique title, meta description, and one `h1`.
- [ ] Header, footer, navigation, typography, colors, and components are consistent.
- [ ] Home clearly presents both products and their free status.
- [ ] Each product page has positioning, features, visual or placeholder, and download CTA.
- [ ] Download links are clearly replaceable external placeholders.
- [ ] About and Contact contain no fabricated information.
- [ ] 404 page exists and is styled consistently.
- [ ] Site is responsive from 320 px upward.
- [ ] Core navigation and content work without JavaScript.
- [ ] All meaningful images have useful alt text.
- [ ] No broken internal links or missing local assets.
- [ ] No unsupported technical or marketing claims.
- [ ] No unnecessary dependencies, build steps, or configuration files.
- [ ] `netlify.toml` is minimal and valid for static deployment.
- [ ] `README.md` explains local preview, structure, asset replacement points, and Netlify deployment.

## Communication

- Be concise and factual.
- Do not claim work is complete without verification.
- Do not use vague phrases such as “modern”, “robust”, “comprehensive”, or “best practices” without a concrete implementation detail.
- When asking for a decision, present one recommended option and the exact alternatives.
- Do not make irreversible or unrequested changes.