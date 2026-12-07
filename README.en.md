<div align="center">

# shalr's little laboratory · Cat Badges

**Parametric, auto-sizing pure SVG cat badges for GitHub READMEs**

A lightweight vector badge generator built from hand-crafted Illustrator paths—featuring 16 muted pastel presets, custom HEX support, zero external dependencies, and native Cloudflare Pages static & dynamic delivery.

<p>
  <a href="./LICENSE"><img src="https://assets.shalr.asia/badges/mit.svg" alt="License: MIT" height="44"></a>
  <img src="https://assets.shalr.asia/badges/stable.svg" alt="Status: Stable" height="44">
  <img src="https://assets.shalr.asia/badges/javascript.svg" alt="Language: JavaScript" height="44">
  <img src="https://assets.shalr.asia/badges/version-1.0.0.svg" alt="Version: v1.0.0" height="44">
</p>

<p>
  <a href="./README.md">简体中文</a> · English
</p>

<p>
  <a href="#quick-usage">Quick Usage</a> ·
  <a href="#preset-gallery">Preset Gallery</a> ·
  <a href="#16-color-palette">Palette</a> ·
  <a href="#preview-studio--cli">Preview &amp; CLI</a> ·
  <a href="#deploy-on-cloudflare-pages">Cloudflare Pages</a> ·
  <a href="#compatibility--known-limitations">Limitations</a>
</p>

<p>
  Live Preview Studio: <a href="https://assets.shalr.asia">https://assets.shalr.asia</a>
</p>

</div>

---

## Features

- **Faithful Vector Craft**: Cat silhouette, ears, eyes, smile, and sparkle star are extracted directly from the original vector artwork and stay fixed in proportion at every width.
- **Auto-Sizing & Unstretched Wave**: The right capsule expands cleanly based on estimated text width, while the bottom wave uses a continuous fixed-wavelength path clipped by an SVG `<clipPath>` so it never stretches horizontally.
- **Unified Muted Color Engine**: Ships with 16 low-saturation preset colors plus arbitrary 3- or 6-digit HEX input. A single derivation algorithm generates the accent, translucent wave, soft off-white body, and high-contrast ink targeting `>= 7.0:1` on the body and `>= 6.2:1` over the wave (verified across all 16 presets and 7 extreme custom HEX cases).
- **Lightweight, Zero-Dependency & Safe**: Outputs pure vector SVG (~`2.3 KB` each) with no rasters, external fonts, or client-side scripts. Control characters are stripped, overly long strings are truncated, and all XML special characters are escaped.
- **Single Core, Static & Dynamic**: One dependency-free ES module powers batch static exports, the offline HTML preview studio, and the Cloudflare Pages dynamic SVG endpoint.

---

## Quick Usage

### 1. Static Presets (Recommended)

29 ready-to-use static SVGs are hosted under `/badges/`:

```markdown
![MIT](https://assets.shalr.asia/badges/mit.svg)
![Stable](https://assets.shalr.asia/badges/stable.svg)
![React](https://assets.shalr.asia/badges/react.svg)
```

### 2. Dynamic Endpoint

For custom text, version numbers, or custom colors, call `GET /badges/badge.svg`:

```markdown
![React 19](https://assets.shalr.asia/badges/badge.svg?label=FRAMEWORK&value=React%2019&color=sky)
![Version](https://assets.shalr.asia/badges/badge.svg?label=VERSION&value=v2.0.0&color=lavender)
![Custom](https://assets.shalr.asia/badges/badge.svg?label=SHALR&value=Cat%20Lab&color=FF6B9D)
```

### Query Parameters

| Parameter | Type | Default & Fallback | Description |
| --- | --- | --- | --- |
| `label` | `string` | Empty; falls back to `BADGE` (API) or `LICENSE` (CLI) when both fields are empty | Top subtitle, up to 48 characters (truncated & XML-escaped) |
| `value` | `string` | Empty; falls back to `Cat` (API) or `MIT` (CLI) when both fields are empty | Primary text, up to 80 characters; vertically centered when single-line |
| `color` | `string` | `lavender` (invalid values fall back to `lavender`) | Any of the 16 preset names (case-insensitive) or 3/6-digit HEX (omit `#` or use `%23` in URLs) |
| `scale` | `number` | `1` (`48px` height); invalid or non-positive values fall back to `1` | Uniform scale factor clamped to `0.25–4` (`12px–192px` height) |

---

## Preset Gallery

All **29 static badges** live in [`badges/`](./badges/) and are built from the same generator:

**LICENSE**

<p>
  <img src="./badges/mit.svg" alt="MIT" height="40">
  <img src="./badges/apache-2.0.svg" alt="Apache 2.0" height="40">
  <img src="./badges/gpl-3.0.svg" alt="GPL 3.0" height="40">
  <img src="./badges/bsd.svg" alt="BSD" height="40">
  <img src="./badges/agpl.svg" alt="AGPL" height="40">
</p>

**STATUS**

<p>
  <img src="./badges/stable.svg" alt="Stable" height="40">
  <img src="./badges/beta.svg" alt="Beta" height="40">
  <img src="./badges/alpha.svg" alt="Alpha" height="40">
  <img src="./badges/preview.svg" alt="Preview" height="40">
  <img src="./badges/archived.svg" alt="Archived" height="40">
  <img src="./badges/wip.svg" alt="WIP" height="40">
</p>

**LANGUAGE**

<p>
  <img src="./badges/javascript.svg" alt="JavaScript" height="40">
  <img src="./badges/typescript.svg" alt="TypeScript" height="40">
  <img src="./badges/python.svg" alt="Python" height="40">
  <img src="./badges/swift.svg" alt="Swift" height="40">
  <img src="./badges/c.svg" alt="C" height="40">
  <img src="./badges/cpp.svg" alt="C++" height="40">
  <img src="./badges/rust.svg" alt="Rust" height="40">
  <img src="./badges/go.svg" alt="Go" height="40">
</p>

**FRAMEWORK**

<p>
  <img src="./badges/react.svg" alt="React" height="40">
  <img src="./badges/vue.svg" alt="Vue" height="40">
  <img src="./badges/swiftui.svg" alt="SwiftUI" height="40">
  <img src="./badges/nextjs.svg" alt="Next.js" height="40">
</p>

**PLATFORM & VERSION**

<p>
  <img src="./badges/macos.svg" alt="macOS" height="40">
  <img src="./badges/windows.svg" alt="Windows" height="40">
  <img src="./badges/linux.svg" alt="Linux" height="40">
  <img src="./badges/android.svg" alt="Android" height="40">
  <img src="./badges/ios.svg" alt="iOS" height="40">
  <img src="./badges/version-1.0.0.svg" alt="v1.0.0" height="40">
</p>

<details>
<summary>View all 29 static preset filenames</summary>

| Category | Filenames (`https://assets.shalr.asia/badges/<file>`) |
| --- | --- |
| **LICENSE** | `mit.svg` · `apache-2.0.svg` · `gpl-3.0.svg` · `bsd.svg` · `agpl.svg` |
| **STATUS** | `stable.svg` · `beta.svg` · `alpha.svg` · `preview.svg` · `archived.svg` · `wip.svg` |
| **LANGUAGE** | `javascript.svg` · `typescript.svg` · `python.svg` · `swift.svg` · `c.svg` · `cpp.svg` · `rust.svg` · `go.svg` |
| **FRAMEWORK** | `react.svg` · `vue.svg` · `swiftui.svg` · `nextjs.svg` |
| **PLATFORM** | `macos.svg` · `windows.svg` · `linux.svg` · `android.svg` · `ios.svg` |
| **VERSION** | `version-1.0.0.svg` |

</details>

---

## 16-Color Palette

| Name | Key | Primary HEX | Name | Key | Primary HEX |
| --- | --- | --- | --- | --- | --- |
| Lavender | `lavender` | `#967BB6` | Mint | `mint` | `#65AA91` |
| Lilac | `lilac` | `#B39DDB` | Forest | `forest` | `#548673` |
| Berry | `berry` | `#C77D9D` | Teal | `teal` | `#62A6AB` |
| Coral | `coral` | `#D99090` | Sky | `sky` | `#649FBC` |
| Peach | `peach` | `#D99D78` | Mist | `mist` | `#8097B8` |
| Amber | `amber` | `#C5A05C` | Indigo | `indigo` | `#777FB5` |
| Cream | `cream` | `#C8B878` | Latte | `latte` | `#AB9180` |
| Olive | `olive` | `#9BA66D` | Gray | `gray` | `#92939F` |

---

## Preview Studio & CLI

### Online & Offline Preview Studio

Open [https://assets.shalr.asia](https://assets.shalr.asia) directly in your browser, or double-click [`preview/index.html`](./preview/index.html) locally (works completely offline):

- Edit `label`, `value`, and `scale` with real-time width adaptation and a multi-badge README row preview.
- Pick from the 16 muted presets or any custom HEX color while inspecting derived colors and contrast ratios.
- Toggle GitHub Light, GitHub Dark, and checkerboard backgrounds; copy Markdown / HTML / SVG snippets or download `.svg` files.

### CLI & JavaScript API

Requires **Node.js >= 18.0.0** (zero runtime dependencies, no `npm install` needed).

```bash
# Regenerate all 29 presets, refresh preview/index.html, and build dist/ with headers
npm run build

# Generate a single custom badge (prints to stdout unless --out is provided)
npm run badge -- --label VERSION --value "v1.2.0" --color sky --scale 1 --out v1.2.0.svg

# Run the automated unit & security test suite
npm test
```

```js
import { generateBadgeSvg } from './src/badge.mjs';

const svg = generateBadgeSvg({
  label: 'FRAMEWORK',
  value: 'React 19',
  color: 'sky',
  scale: 1
});
```

---

## Deploy on Cloudflare Pages

This repository is structured for **Cloudflare Pages** out of the box, serving static badges, the preview studio, and the dynamic `/badges/badge.svg` Pages Function from one deployment:

| Setting | Value | Notes |
| --- | --- | --- |
| **Production branch** | `main` | Default production branch |
| **Build command** | `npm run build` | Builds `dist/` and `dist/_headers` with zero npm installs |
| **Build output directory** | `dist` | Static output directory |
| **Root directory** | *(leave blank)* | Keeps repo root so `functions/badges/badge.svg.js` is auto-mounted |
| **Custom domain** | `assets.shalr.asia` | Optional custom domain binding |

Verify both static and dynamic endpoints with `GET` requests after deployment:

```bash
curl -sD - -o /dev/null https://assets.shalr.asia/badges/mit.svg
curl -sD - -o /dev/null "https://assets.shalr.asia/badges/badge.svg?label=FRAMEWORK&value=React%2019&color=sky"
```

---

## Compatibility & Known Limitations

- **Cross-platform font metrics**: SVGs intentionally avoid external fonts and rely on system sans-serif fallbacks with built-in glyph width estimation; complex multi-codepoint emojis or non-Latin fonts may vary slightly across operating systems.
- **Preview studio controls**: The range slider spans `0.5–2.5`, while the numeric input supports the full `0.25–4` range. Clipboard copy depends on browser permissions. Static Markdown snippets generated for custom (non-preset) text require exporting and hosting that `.svg` file first.
- **Permissive dynamic fallback**: Invalid colors, oversized text, or out-of-range scales are clamped or defaulted while still returning HTTP `200` so embedded README images do not break.

---

## License

Released under the [MIT License](./LICENSE).

---

## About shalr's little laboratory

Maintained by **shalr's little laboratory**:

- Lab Home: [https://www.shalr.asia](https://www.shalr.asia)
- Works (opus): [https://opus.shalr.asia](https://opus.shalr.asia)
- Error Archive (error): [https://error.shalr.asia](https://error.shalr.asia)
- Cat Badges Service: [https://assets.shalr.asia](https://assets.shalr.asia)
