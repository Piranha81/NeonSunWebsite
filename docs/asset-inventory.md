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

### Website image assets

The following files are under `assets/img/`. Preserve exact case.

| File | Dimensions | Use |
| --- | --- | --- |
| neonsun-logo.svg | vector | 39 px header mark and favicon |
| Accent_main.png | 997 × 615 | Home and product introduction |
| Accent_band_controls.png | 444 × 99 | Solo, Attack and Sustain |
| Accent_settings.png | 498 × 512 | Spectrum display |
| Meier_main.png | 276 × 337 | Home and product introduction |
| Meier_advanced.png | 277 × 338 | Trim, filters and bass compensation |
| home_banner.png | 2172 × 724 | Unused, retained |
| Screenshot.png | 1906 × 874 | Reference only |

The homepage uses inline SVG and native Web Animations. The large banner and
reference image are never requested. Images in docs/screenshots predate the restyle.

## Product evidence reviewed 2026-12-21

- Accent `docs/MANUAL.md` covers four bands, solo, Attack, Sustain,
  Aggressive, Mix, Output and analyzer controls.
- MeierCrossFeed `README.md` describes off-center crossfeed, mono behavior,
  the Depth and Advanced settings, defaults and Meier Audio attribution.
- Both project READMEs identify stable Windows and Linux x64 targets and
  experimental macOS Universal builds. Local distribution.json files under
  `C:/Progetti/_DevTools/pre-ci-review/first-official-releases/` list VST3
  and CLAP on all three platforms, plus LV2 on Linux and AU on macOS.
  These are build formats, not proof of publication.
- The GitHub API releases/tags/v1.0.0 records supply 11 browser_download_url values per plugin. Recheck all packages and the experimental macOS installation notes on version changes. Keep the listings for future releases.
  - https://github.com/Piranha81/NeonSunMeierCrossFeed/releases
  - https://github.com/Piranha81/NeonSunAccentMB/releases
- About links to https://github.com/Piranha81. No direct support address
  or production domain is confirmed.
