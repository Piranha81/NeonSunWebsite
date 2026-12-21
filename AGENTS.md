# AGENTS.md — NeonSun website

Maintain the existing static showcase for two free audio plugins: **NeonSun Accent**, a multiband transient shaper, and **NeonSun MeierCrossFeed**, a stereo crossfeed plugin for headphone mixing and mastering. Use these exact names in full product headings and labels where space permits. Short product names work well in compact controls.

## Working in the repository

- Inspect the working tree, existing pages, CSS, JS, assets, deployment settings, documentation and any checks before changing code. Preserve user changes and established URLs, section anchors and verified download destinations.
- Share a short plan covering likely files, source material and verification. Proceed through implementation and review in the same task. Ask only when a decision blocks work or changes its scope.
- Keep the existing six pages: `index.html`, `accent.html`, `meiercrossfeed.html`, `about.html`, `contact.html` and `404.html`. Use the shared visual system across all six. Let Netlify serve the 404 page for missing routes.
- Update the existing README, content plan or asset inventory where the change makes them inaccurate. Keep edits scoped to the website and its documentation.
- Use English for plans, updates, questions, implementation notes and handoff. Write the site's public copy in clear English.

## Stack and deployment

- Use semantic HTML, the existing `assets/css/styles.css` and small native JavaScript in `assets/js/main.js` where progressive enhancement calls for it. Keep static Netlify deployment and its existing configuration unless a verified issue requires a fix.
- Use CSS custom properties for shared colors, typography, spacing, surfaces and focus styles. Use the existing system font stack or a supplied, licensed local font.
- Keep the restyle free of new dependencies, build steps, external CSS or JavaScript, remote fonts, analytics, tracking, cookies, forms with server processing, and backend services. Use native browser capabilities for the carousel and motion.
- Keep initial JavaScript under 10 KB minified. Give raster images intrinsic dimensions, preserve their aspect ratios, and lazy-load below-the-fold images. Load the initial hero visual promptly and check the second slide for visible loading delays.

## Visual direction

Use [Temecula DSP CORE](https://www.temeculadsp.com/core) as a reference for a compact logo-and-navigation header, strong typographic hierarchy and a hero that puts plugin interfaces in view immediately. Develop an original NeonSun composition, using its logo, screenshot palette, spacing, type and two-product scale. Use only NeonSun or otherwise authorized assets and original copy, styling and animation.

- Build a compact shared top bar with the NeonSun logo linking home and navigation for Home, MeierCrossFeed, Accent and About. Keep contact.html unlisted and noindex until restored. Keep the current page clear with visible styling and `aria-current="page"`. At narrow widths, keep the same destinations accessible by touch and keyboard, including with JavaScript disabled.
- Use dark, readable surfaces, restrained accent colors sampled from the NeonSun assets, and generous space around product visuals. Favor a simple two-column relationship between copy and screenshot on wide screens and a stacked layout at narrow widths. Keep product screenshots large, straight-on and uncropped.
- Keep the homepage focused on the hero and direct access to both products. Fold useful information about the free downloads into the product presentation. Remove repeated value statements, headings, cards or CTAs when their content or action is already covered nearby.
- Carry the same visual language through product pages and supporting pages. Give each product page a clear introduction, one prominent download action, and screenshots paired with useful workflow detail.

## Homepage hero

- Present exactly two manually selected slides, one per plugin. Give each slide a main UI screenshot, a concise use case or benefit and a clear link to the matching product page. Open on MeierCrossFeed. List MeierCrossFeed before Accent in selectors, product listings, navigation and footers. Keep the section heading and controls stable as slides change.
- Use semantic HTML for both product entries and their links. With JavaScript disabled or initialization incomplete, both entries and links are visible and usable in a simple layout. Expose carousel controls after successful initialization.
- Make the selectors native keyboard-operable controls with a visible and programmatic selected state. Keep keyboard focus predictable when changing slides. In the enhanced view, hide inactive content from the tab order and accessibility tree. Provide one concise announcement on user-initiated slide changes if the chosen control pattern does not already communicate the change. Avoid autoplay.
- Frame the active screenshot with a continuous ribbon of fine flowing curves. Fade the edges and keep the copy clear. Keep the ribbon decorative, non-interactive and independent of slide changes. Use a seamless, slow gold loop without a manual playback control. Suspend it offscreen or in hidden tabs. Show a static frame without JavaScript or with reduced motion.
- Move both screenshots on a shared reversible timeline with sideways travel, depth and vertical-axis rotation. Keep both visible during the exchange without fading. Indicate the selected control with its border, surface and pressed state. Keep the selection, image, copy and CTA synchronized through rapid changes. Enlarge slightly on fine-pointer hover. Respect live reduced-motion changes and switch instantly when enabled.

## Product content and assets

Use current repository content, release metadata already available to the project, and the Accent manual or MeierCrossFeed README if accessible. The original source locations are read-only: `C:\Progetti\NeonSunAccentMB` and `C:\Progetti\NeonSunMeierCrossFeed`. When the source folders are unavailable, proceed with verified repository material and record any gaps. Substantiate claims about controls, formats, supported platforms, versions and availability before publishing them.

Inspect the images in `assets/img/` and verify their exact case for Netlify:

| Asset | Suggested use |
| --- | --- |
| `neonsun-logo.svg` | Shared header brand mark and footer if useful |
| `Accent_main.png` | Accent hero slide and primary product view |
| `Meier_main.png` | MeierCrossFeed hero slide and primary product view |
| `Accent_band_controls.png` | Accent detail where the copy explains a band-level workflow |
| `Accent_settings.png` | Accent settings detail when the surrounding content gives it context |
| `Meier_advanced.png` | MeierCrossFeed detail where the copy explains a documented advanced control |
| `home_banner.png` | Optional asset. Inspect its content and use it only if it supports the new composition |

Preserve original assets and exact paths unless an intentional rename updates every reference. Verify legibility against the site's background and at narrow widths. Pair product-page screenshots with short workflow captions. Give informative screenshots useful alt text, label decorative images appropriately, and avoid captions that merely list visible controls. Use the most relevant screenshots where they answer a reader's question.

### Copy and downloads

- Rewrite generic or repetitive text across the site. Each paragraph should answer a practical question: What problem does the plugin solve? When would I reach for it? What changes if I use a documented control?
- For Accent, explain a documented use of shaping transients in a selected band. For MeierCrossFeed, explain why a mixer might use crossfeed while working on headphones. Treat these as editorial directions and verify the details against product sources.
- Prefer one concrete use case or setting-to-outcome explanation over a list of broad benefits. Eliminate filler, repetition between headings and body text, captions that restate the UI, and claims that lack a source.
- Introduce the developer in first person on About and link to https://github.com/Piranha81. Keep Contact brief and factual. Use an existing verified contact method. Keep the site free of invented company history, testimonials, download counts, addresses and compatibility claims.
- Group direct package links by platform using exact browser_download_url values from each public GitHub release. Keep notes, checksums and release listings linked. Document macOS limitations beside the packages. Preserve supported formats and platforms. Use an honest availability message when a public download destination is missing. Keep draft releases, example domains and guessed installer URLs out of public download links.

## Verification and handoff

- Preview the affected pages at 320 px, a typical phone width, and desktop width. Check text and screenshot legibility, horizontal overflow, header wrapping, focus visibility and contrast. Check that the hero stays stable as images load and slides change.
- Test both slide selections with pointer and keyboard. Confirm selection, screenshot, product name and CTA stay in sync. Check inactive slide focus behavior, a complete ribbon cycle, the reduced-motion fallback and the JavaScript-disabled layout.
- Check every changed route, navigation target, asset path and download destination that can be verified. Test the 404 page by requesting a missing route where the preview supports it. Check the browser console. Preserve landmarks, the skip link, logical headings, one main H1, unique page titles and descriptions, and existing canonical and Open Graph metadata backed by real URLs.
- If automated tests already exist, improve weak or redundant assertions relevant to the restyle. Favor observable user outcomes such as keyboard switching, destination links and the no-JavaScript fallback over CSS-class snapshots or simple assertions that static copy exists. Use the repository's existing tooling. If there is no suite, use targeted browser verification.
- Report changed files, behavior verified, checks you could not run, and any missing source, asset, or public download URL. Keep the repository ready for static deployment.
