# Asset inventory — NeonSun website

Read-only scan of the source plugin folders. Nothing in the source folders was altered.
Scan date: 2026-11-06.

## Source locations

| Source | Path |
|---|---|
| NeonSun Accent | `C:\Progetti\NeonSunAccentMB` |
| NeonSun MeierCrossFeed | `C:\Progetti\NeonSunMeierCrossFeed` |

Both folders contain full CMake/JUCE project trees (including `build/` and, for MeierCrossFeed, a vendored `JUCE/` copy). Those are code, not website assets, and are excluded below.

## Usable image assets

| Asset | Path | Size | Dimensions | Notes |
|---|---|---|---|---|
| NeonSun logo (SVG) | `C:\Progetti\NeonSunAccentMB\resources\NS_logo.svg` | 6.6 KB | viewBox 171.42 × 171.10 | Identical file (same SHA-256) exists at `C:\Progetti\NeonSunMeierCrossFeed\resources\NS_logo.svg`. Square mark, no wordmark text — the `NeonSun` wordmark must be set as styled text next to it. |
| MeierCrossFeed UI screenshot (source) | `C:\Progetti\NeonSunMeierCrossFeed\plugin_ui.png` | 14.2 KB | 289 × 338 px | Small raster; superseded by `Meier_main.png` on the website. File `assets/img/meiercrossfeed-ui.png` removed. |

### Website image assets (`assets/img/`)

| Asset | Path | Size | Dimensions | Notes |
|---|---|---|---|---|
| NeonSun logo (SVG) | `assets/img/neonsun-logo.svg` | 6.8 KB | 37 × 37 (displayed) | Re-copied from `NeonSunAccentMB\resources\NS_logo.svg`; byte-identical (same SHA-256) to the MeierCrossFeed copy. The plugins draw this same file at 37 px in their header bar (`logoSize = 37`), so the site matches that size. Graphic logo only, no wordmark text; the `NEONSUN` wordmark and subscript `Audio` are styled text. Used in the header and favicon on all six pages. Old `ns-logo.svg` removed. |
| Home banner | `assets/img/home_banner.png` | 1.7 MB | 2172 × 724 px | Full-bleed background of the Home hero section, darkened by a gradient overlay and blurred in CSS. Edge to edge, no separate banner block. |
| Accent main UI | `assets/img/Accent_main.png` | 133 KB | 997 × 615 px | Primary Accent visual: blurred background layer and sharp foreground image in the `accent.html` hero; also the Home Accent card preview, shown contained at full-UI height (no crop). |
| Accent band controls | `assets/img/Accent_band_controls.png` | 8.2 KB | 444 × 99 px | Single-band strip in the How it works section on `accent.html`, immediately before the per-band controls subsection. |
| Accent settings panel | `assets/img/Accent_settings.png` | 19.7 KB | 498 × 512 px | Spectrum analyzer settings, in the Spectrum settings section on `accent.html`, immediately before Specifications. |
| MeierCrossFeed main UI | `assets/img/Meier_main.png` | 32.8 KB | 276 × 337 px | Primary MeierCrossFeed visual: blurred background layer and sharp foreground image in the `meiercrossfeed.html` hero; also the Home MeierCrossFeed card preview, shown contained at full-UI height (no crop). |
| MeierCrossFeed advanced controls | `assets/img/Meier_advanced.png` | 19.7 KB | 277 × 338 px | Advanced panel (Bass Comp, Trim, Mid Freq, High Freq), placed in the How it works section on `meiercrossfeed.html`. |
| Acustica hero reference | `assets/img/Screenshot.png` | 1.8 MB | 1906 × 874 px | Supplied visual reference for the layered product hero treatment. Not referenced by any page; retained as a design reference only. |

## Documentation / text sources

| Source | Path | Size | Use for |
|---|---|---|---|
| Accent README | `C:\Progetti\NeonSunAccentMB\README.md` | 3.3 KB | Product positioning (milestone 1 scope), parameter ranges, UI description. |
| Accent draft manual | `C:\Progetti\NeonSunAccentMB\docs\MANUAL.md` | 12.6 KB | "What it does", key features, "How it works", typical uses, control reference. Contains its own screenshot placeholders (none shipped). |
| MeierCrossFeed README | `C:\Progetti\NeonSunMeierCrossFeed\README.md` | 8.6 KB | Positioning, algorithm explanation, features, parameter table, compatibility (VST3, Windows 64-bit), credit to Meier Audio. |
| Accent handoff notes | `C:\Progetti\NeonSunAccentMB\docs\analyzer-handoff.md`, `docs\multiband-handoff.md` | 2.5 KB / 227.6 KB | Internal engineering notes — **not used** for website copy. |

## Factual product information available

### NeonSun Accent
- Positioning: multi-band transient shaper (manual title, README).
- Controls: Attack, Sustain (percentage display, ±100 %), Mix (0–100 %), Output (−24…+12 dB), per-band Bypass, Solo/Mute, Aggressive, global Bypass, spectrum settings gear.
- Bands: up to four bands process audio at once; crossover nodes on the spectrum display; `kMaxBands=6` reserved in code (README) — do not advertise six bands.
- Typical uses (manual): drums/percussion, guitars/bass, synths/loops; insert on tracks, buses, or master.
- Spectrum: input-only display, settings panel (FFT size, average time, smoothing, tilt, range, overlap, window, lookahead).
- Format: VST3 (README shows pluginval validation of `Accent.vst3`).
- OS: **Not stated in sources** → placeholder.
- License: not stated in sources; do not imply open source.
- Version number: not stated → omit.

### NeonSun MeierCrossFeed
- Positioning: lightweight VST3 stereo crossfeed for headphone mixing/mastering (README).
- Algorithm: Jan Meier's extended "natural crossfeed"; independent, unaffiliated implementation; credit link to meier-audio.de.
- Behavior: crossfeed only for off-center content; mono passes unaltered; no comb filtering on centered content; subtle by design.
- Parameters: Depth (0–100 %), Crossfeed Gain (−24…0 dB, default −6), Mid Frequency (300–1500 Hz, default 700), High Frequency (1500–6000 Hz, default 2900), Bass Compensation (0–6 dB), Bypass.
- Format/OS: VST3, 64-bit only, Windows 64-bit.
- Version number: not stated → omit.
- README claims "low CPU usage" from a lightweight header-only DSP core — this is a source-stated fact but borders on a performance claim; if used, keep it attributed to the README's wording or omit. Recommended: omit from marketing copy.

## Not available (placeholders required)

| Missing item | Where needed | Placeholder approach |
|---|---|---|
| Final download URLs (both products) | product pages | `<!-- REPLACE: final Gumroad or Ko-fi download URL -->` pattern from AGENTS.md |
| Contact email | `contact.html` | Clearly marked placeholder (`<!-- REPLACE: contact email -->`) — no email found in any source file |
| Final production domain | all pages' canonical/OG tags | Marked placeholder |
| Social media URLs | footer | Omit entirely (none provided) |
| Accent OS/system requirements | `accent.html` | `Details coming soon` |

## Asset rules for the build

- Copy (do not move) `NS_logo.svg` into `assets/img/`; source folders stay untouched.
- New product screenshots are stored in `assets/img/`; source folders stay untouched.
- All replacement points get an HTML comment as specified in AGENTS.md.
- No images may be hotlinked from external sites.
