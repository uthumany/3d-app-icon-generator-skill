# 3D App Icon Generator

[![npm version](https://img.shields.io/npm/v/3d-app-icon-generator?logo=npm)](https://www.npmjs.com/package/3d-app-icon-generator)
[![CI](https://github.com/uthumany/3d-app-icon-generator-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/uthumany/3d-app-icon-generator-skill/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![120 styles](https://img.shields.io/badge/styles-120-ff7a00.svg)](#120-supported-3d-icon-styles)

**Cross-platform 3D app icon generator CLI and Manus AI skill for transparent PNG icon workflows.** Build consistent prompts, select from 120 3D styles, validate PNG deliverables, and install the skill into agent workspaces from npm, Yarn, pnpm, Bun, Deno, cnpm, Rush, Lerna, Volta, or npx.

![Example 3D app icon](docs/assets/file-manager.png)

## What it does

This package is the interoperability layer for 3D app icon creation. It does not lock users into one image model: the CLI produces provider-neutral prompts that can be sent to the image-generation capability available in Manus, an AI agent, an IDE extension, or a web platform. The bundled Manus skill adds the execution guidance for transparent-background PNG generation, reference consistency, and 100–300 KB output checks.

- 120 named 3D styles with case-insensitive lookup.
- Deterministic prompts for app subjects, palettes, materials, composition, and output constraints.
- JSON output for scripts, agents, CI jobs, and IDE tasks.
- PNG signature, pixel dimensions and squareness, alpha-channel, and 100–300 KB target validation.
- Portable Node.js CLI with no runtime dependencies.
- Bundled `SKILL.md` installer for Manus-compatible skill directories.
- MIT licensed, open source, and suitable for local or CI use.

## Install

```bash
npm install -g 3d-app-icon-generator
# or run without installing
npx 3d-app-icon-generator styles
```

Equivalent package-manager commands:

```bash
yarn global add 3d-app-icon-generator
pnpm add --global 3d-app-icon-generator
bun add --global 3d-app-icon-generator
cnpm install --global 3d-app-icon-generator
volta install 3d-app-icon-generator
```

Deno can invoke the npm package directly:

```bash
deno run --allow-read npm:3d-app-icon-generator styles
```

Rush and Lerna work through their normal workspace package installation flows:

```bash
rush add --package 3d-app-icon-generator --global
lerna add 3d-app-icon-generator --scope your-package
```

## CLI usage

```bash
3d-app-icon styles
3d-app-icon prompt --subject "File Manager" --style "Claymorphism"
3d-app-icon prompt --subject "Terminal" --style "Glassmorphism 3D" --palette "Ubuntu orange, charcoal, slate" --details "a command prompt glyph and rounded beveled shell"
3d-app-icon validate ./file-manager.png
3d-app-icon install-skill ./skills/3d-app-icon-generator
```

Use `--json` for machine-readable output:

```bash
3d-app-icon prompt --subject "Calendar" --style "Luxury Glass 3D" --json
3d-app-icon styles --json > styles.json
```

The CLI creates prompts; the host agent or image provider renders the image. Ask the provider for true alpha transparency, square PNG output, no text or watermark, and the required file-size target. Use `validate` after generation: it checks the PNG signature, square dimensions, alpha channel, and size range, exiting `0` on pass, `2` when any check fails, and `1` on errors.

## API

```js
const { getStyles, resolveStyle, buildPrompt, validatePng, installSkill } = require('3d-app-icon-generator/package/lib');

const prompt = buildPrompt({
  subject: 'Settings',
  style: 'Neumorphism 3D',
  palette: 'deep purple, silver, and soft white',
  details: 'a centered gear with subtle inner shadows'
});
```

`getStyles()` returns all 120 `{ id, name }` records. `resolveStyle(value)` returns the closest matching style or `null`. `validatePng(path, { minKB, maxKB })` returns PNG signature, pixel dimensions, squareness, color type and alpha, byte and target-range metadata, a `problems` list, and an overall `valid` flag. `installSkill(directory)` copies the bundled `SKILL.md` into the supplied directory.

## Manus AI skill

Copy or install `3d-app-icon-generator/SKILL.md` into the Manus skills directory. The skill instructs Manus how to select styles, write image prompts, preserve visual consistency with references, request true alpha transparency, and verify PNG output. The npm CLI and the Manus skill are complementary: one is a portable command-line interface, the other is agent execution guidance.

## Agent, CLI, IDE, and web compatibility

The package is designed for tools that can run npm/npx commands, read JSON, or load Markdown skills. This includes Google Antigravity, Manus, Hermes Agent, OpenManus, Open-Agent, agenticSeek, Open Human, OWL, OpenHands, Lemon AI, GWL, Oclai, AiPy, Pi.dev, Codex, Gemini CLI, OpenCLI, OpenClaw, OpenCode, QWEN Code, Aider, Warp, Claude Code, Crush, Amp, Goose, Droid, Codex CLI, VS Code, Cline, OpenHands, OpenCode IDE, QWEN Code Studio, Codex IDE, Gemini Code Assist, DeepSeek IDE, Warp IDE, Amp IDE, Crush IDE, Goose IDE, Droid Studio, lovable.dev, DeepSeek GUI, Pi.dev, OpenManus Web, Open-Agent Web, agenticSeek Web, Lemon AI Web, Oclai Web, Open Human Web, OWL Web, OpenHands Web, browser-use, GWL Web, Manus Web, and Google Antigravity Web. Native plugin support varies by product; the universal integration surface is the CLI, JSON mode, and `SKILL.md`.

## 120 supported 3D icon styles

Flat 3D, Isometric 3D, Perspective 3D, Realistic 3D, Semi-Realistic 3D, Photorealistic 3D, Cartoon 3D, Claymorphism, Neumorphism 3D, Glassmorphism 3D, Liquid Glass 3D, Crystal Glass 3D, Frosted Glass 3D, Glossy 3D, Matte 3D, Metallic 3D, Chrome 3D, Gold-Plated 3D, Silver-Plated 3D, Copper 3D, Platinum 3D, Titanium 3D, Aluminum 3D, Wooden 3D, Marble 3D, Stone 3D, Ceramic 3D, Porcelain 3D, Leather 3D, Fabric 3D, Felt 3D, Rubber 3D, Plastic 3D, Acrylic 3D, Resin 3D, Paper Craft 3D, Origami 3D, Low-Poly 3D, High-Poly 3D, Polygonal 3D, Voxel 3D, Pixel 3D, Cubic 3D, Blocky 3D, Geometric 3D, Minimalist 3D, Premium 3D, Luxury 3D, Elegant 3D, Modern 3D, Futuristic 3D, Cyberpunk 3D, Sci-Fi 3D, Holographic 3D, Hologram 3D, Neon Glow 3D, LED Glow 3D, RGB Glow 3D, Gradient 3D, Iridescent 3D, Pearlescent 3D, Opalescent 3D, Transparent 3D, Translucent 3D, Ice 3D, Water 3D, Gel 3D, Jelly 3D, Bubble 3D, Inflatable 3D, Balloon 3D, Soft Body 3D, Puffy 3D, Plush 3D, Cute 3D, Chibi 3D, Mascot 3D, Toy 3D, Vinyl Toy 3D, Kawaii 3D, Emoji 3D, Playful 3D, Luxury Jewelry 3D, Diamond-Cut 3D, Gemstone 3D, Engraved 3D, Embossed 3D, Debossed 3D, Carved 3D, Beveled 3D, Extruded 3D, Wireframe 3D, Skeleton 3D, Abstract 3D, Organic 3D, Biomorphic 3D, Steampunk 3D, Industrial 3D, Brutalist 3D, Handcrafted 3D, Sculpted 3D, CGI Rendered 3D, Studio Render 3D, PBR 3D, HDRI-Lit 3D, Ambient Occlusion 3D, Cell-Shaded 3D, Toon-Shaded 3D, Anime 3D, Ghibli-Inspired 3D, Comic 3D, Pop Art 3D, Retro 3D, Vintage 3D, Y2K 3D, Synthwave 3D, Vaporwave 3D, Nature-Inspired 3D, Fruit-Inspired 3D, Luxury Glass 3D.

## Development

```bash
npm test
npm run lint
npm run pack:check
```

## Contributing and community growth

Contributions are welcome. Open an issue before large changes, add tests for CLI behavior, keep the style registry synchronized with `SKILL.md`, and describe provider-specific assumptions in documentation. Community growth should be earned through useful examples, transparent release notes, responsive issue triage, and shareable icon showcases—not automated stars, spam, or misleading claims.

See [CONTRIBUTING.md](CONTRIBUTING.md), [CHANGELOG.md](CHANGELOG.md), and the templates in `.github/`.

## License

MIT © Uthuman. See [LICENSE](LICENSE).
