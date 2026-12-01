# Content plan — NeonSun website

Source-grounded copy outline for all six pages. Every factual statement must trace to a source listed in `docs/asset-inventory.md`. Anything else is a placeholder.

## Global elements

### Navigation (order fixed by AGENTS.md)
1. Home → `index.html`
2. NeonSun Accent → `accent.html`
3. NeonSun MeierCrossFeed → `meiercrossfeed.html`
4. About → `about.html`
5. Contact → `contact.html`

### Footer
- Product links (Accent, MeierCrossFeed), About, Contact.
- Copyright: `© 2026 NeonSun. All rights reserved.` (year generated at build/authoring time).
- No social links.

### Per-page head (all six pages)
- Unique `<title>` and meta description (≤ 155 chars).
- Single `<h1>` per page.
- Canonical: placeholder comment `<!-- REPLACE: canonical URL (domain unknown) -->`.
- Basic Open Graph tags (`og:title`, `og:description`, `og:type`, `og:url` placeholder).
- Skip-to-content link.

### Shared placeholder patterns
- Download: AGENTS.md button pattern with `<!-- REPLACE: final Gumroad or Ko-fi download URL -->`.
- Screenshots: `<!-- REPLACE: ... -->` comments plus visible branded placeholder blocks where no asset exists.
- Contact email: `<!-- REPLACE: contact email -->`.
- Unknown facts: literal `Details coming soon`.

---

## `index.html` — Home

Title: `NeonSun — Free audio plugins for mixing and mastering` (draft; verify ≤ 60 chars)
Meta description: draft ≤ 155 chars: "Free NeonSun audio plugins: NeonSun Accent, a multiband transient shaper, and NeonSun MeierCrossFeed, stereo crossfeed for headphone mixing."

| Section | Content | Source / rule |
|---|---|---|
| 1. Hero | H1 (≤ 10 words): e.g. "Precision audio tools. Free." Subheadline (≤ 25 words) naming both product categories: multiband transient shaper + stereo crossfeed for headphones. Primary CTA → products section; secondary CTA → About. `home_banner.png` (2172 × 724) is the full-bleed background of this section, darkened and blurred behind the copy; no separate banner block. | Categories from AGENTS.md + both READMEs. No performance claims. |
| 2. Products | Heading only; no subtitle. Two equal cards, each a single link to its product page. Card A: **NeonSun Accent** — `Accent_main.png` preview shown contained at full height, one-line benefit, description ≤ 35 words, → `accent.html`. Card B: **NeonSun MeierCrossFeed** — `Meier_main.png` preview shown contained at full height, one-line benefit, description ≤ 35 words, → `meiercrossfeed.html`. No “Visit…” buttons. | Accent manual §1; Meier README intro. |
| 3. Why NeonSun | Three value points, factual only: (a) focused, single-purpose tools; (b) transparent design goals stated by the products themselves (Accent: direct Attack/Sustain control; Meier: no comb filtering on mono, no adaptation period); (c) free to download. | No awards, no download counts, no testimonials. |
| 4. Free plugins | Explicit statement: both products are currently free. | AGENTS.md ("Both plugins are currently free"). |
| 5. Final CTA | Two buttons → product pages. | — |

Copy limits: hero ≤ 10 words; subhead ≤ 25; product descriptions ≤ 35 each; no testimonials/ratings/urgency.

---

## `accent.html` — NeonSun Accent

Title: `NeonSun Accent — Multiband transient shaper` (draft)
Meta description: draft — "NeonSun Accent is a free multiband transient shaper with direct Attack and Sustain control, per-band shaping, Mix, Output, and an input spectrum display."

| Section | Content | Source |
|---|---|---|
| 1. Hero banner | H1: `NeonSun Accent`. Exact positioning: "A multiband transient shaper with advanced algorithm". Primary download CTA (placeholder URL). Layered banner: blurred/darkened `Accent_main.png` background plus sharp `Accent_main.png` foreground, centered and not upscaled. | Manual title + §1; supplied screenshot direction. |
| 2. What it does | Short explanation: transient shaping adjusts the initial hit and the body/decay; Accent adds up-to-four-band splitting so each region gets its own amount; usable on tracks, buses, master. | Manual §1, §7. |
| 3. How it works | Attack shapes start, Sustain shapes body; percentage normalization (Attack +100 % = +15 dB, Sustain +100 % = +24 dB); per-band controls; Mix blends dry/wet; multiband crossovers added via circled +, drag to move, double-click to remove, max four bands. Includes `Accent_band_controls.png` (444 × 99) immediately before the per-band controls subsection. | Manual §3, §6, §7. |
| 4. Key features (4–6 bullets) | Direct Attack/Sustain percentage controls; per-band Bypass, Solo/Mute, Aggressive; Mix (parallel) + Output level matching; input spectrum with crossover placement; typed value entry; GR readout. | Manual §2, §3, §4, §5, §6, §7. |
| 5. Spectrum settings | `Accent_settings.png` (498 × 512) with the input-only spectrum note. Sits immediately before Specifications. | Manual §8; inventory. |
| 6. Specifications | Spec table only. Placed last before Download. | Manual §8; inventory. |
| 7. Download | Free download CTA, external placeholder link, `target="_blank" rel="noopener noreferrer"`. Placed last. | AGENTS.md download pattern. |

**No Related product section** on this page; the other plugin remains reachable from the global nav and footer.

**Do not claim:** OS support, version, AAX/CLAP, CPU usage, awards. OS/version → `Details coming soon` if a spec row is included.

---

## `meiercrossfeed.html` — NeonSun MeierCrossFeed

Title: `NeonSun MeierCrossFeed — Stereo crossfeed for headphones` (draft)
Meta description: draft — "NeonSun MeierCrossFeed is a free VST3 stereo crossfeed plugin for headphone mixing and mastering, based on Meier's natural crossfeed."

| Section | Content | Source |
|---|---|---|
| 1. Hero banner | H1: `NeonSun MeierCrossFeed`. Exact positioning: "Natural stereo crossfeed for headphones". Primary download CTA (placeholder URL). Layered banner: blurred/darkened `Meier_main.png` background plus sharp `Meier_main.png` foreground, centered and not upscaled. | Meier README intro; supplied screenshot direction. |
| 2. What it does | Applies Jan Meier's extended natural crossfeed: crosstalk cues for off-center content only; mono passes through unaltered; no room simulation, no reverb, no adaptation period. | README "How it works". |
| 3. How it works | Conventional crossfeed comb-filters mono; Meier's approach crossfeeds only off-center content, with stronger/longer delay the more off-center; extended filter reaches ~3 kHz cues (−6 dB at ~2.9 kHz, delay ~300→250 µs). Includes `Meier_advanced.png` (277 × 338) under Advanced controls. | README "How it works" + credit block. |
| 4. Key features (4–6 bullets) | Natural transparent crossfeed; no comb filtering on centered content; no adaptation period; adjustable Depth, Crossfeed Gain, Mid/High Frequency, Bass Compensation; VST3 for modern DAWs; subtle by design. | README Features. Avoid "low CPU" bullet unless user approves. |
| 5. Specifications | Spec table plus Meier Audio credit and non-affiliation statement. Placed last before Download. | README compatibility + credit block. |
| 6. Download | Free download CTA, external placeholder link. Placed last. | AGENTS.md pattern. |

**No Related product section** on this page; NeonSun Accent remains reachable from the global nav and footer.

**Spec facts allowed:** VST3, 64-bit, Windows 64-bit. Version → omit.

**Attribution required:** Meier Audio concept credit with link to `https://www.meier-audio.de/crossfeed.html` (user-provided URL from source README; safe to include) and explicit non-affiliation statement.

---

## `about.html` — About

Title: `About NeonSun` (draft)
Meta description: draft — "NeonSun builds focused, free audio plugins: a multiband transient shaper and a stereo crossfeed for headphone mixing and mastering."

| Element | Content | Rule |
|---|---|---|
| H1 | `About NeonSun` | — |
| Introduction | NeonSun develops focused audio tools for mixing and mastering. Current products: NeonSun Accent and NeonSun MeierCrossFeed, both currently free. | Only product-direction facts. |
| Direction | Quality, single-purpose processors with direct controls and transparent design goals drawn from the products themselves. | No history, team, location, founding date, or awards — none exist in sources. |

---

## `contact.html` — Contact

Title: `Contact NeonSun` (draft)
Meta description: draft — "Contact NeonSun about NeonSun Accent and NeonSun MeierCrossFeed audio plugins."

| Element | Content |
|---|---|
| H1 | `Contact NeonSun` |
| Intro | Short line inviting product questions and feedback. |
| Email | Placeholder: `<!-- REPLACE: contact email -->` + visible `Details coming soon` until a real address is supplied. **No email exists in any source file.** |
| Form | Accessible Netlify Forms form: Name, Email, Subject, Message, Submit. `method="POST"`, `data-netlify="true"`, `name="contact"`, hidden `form-name`, and `netlify-honeypot="bot-field"` honeypot. Zero JavaScript. Email notifications are configured in the Netlify dashboard (Forms → Form notifications → Email notification). |

---

## `404.html` — Not found

Title: `Page not found — NeonSun` (draft)
Meta description: draft — "The page you requested does not exist on the NeonSun website."

- Clear `h1` message.
- Link to Home; links to both product pages.
- Same header/footer as every other page (works without JS).

---

## Copy safety checklist (applies to every page)

- [ ] Every claim traces to `docs/asset-inventory.md` sources.
- [ ] Product names exactly `NeonSun Accent` and `NeonSun MeierCrossFeed`.
- [ ] No invented: versions, OS support (except Meier: Windows 64-bit), CPU claims, awards, reviews, download counts, testimonials.
- [ ] Meier page carries Meier-Audio credit + non-affiliation.
- [ ] "Free" statements only where AGENTS.md allows (both products currently free).
- [ ] All placeholders marked with `<!-- REPLACE: ... -->` comments.
- [ ] Hero/product word limits on Home respected.
