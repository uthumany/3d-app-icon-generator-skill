---
name: 3d-app-icon-generator
description: Generates premium 3D app icons with transparent backgrounds in PNG format, optimized for file size, supporting a wide range of 3D styles. Use this skill when you need high-quality, stylized app icons for various applications, adhering to specific aesthetic and technical requirements.
---

# 3D App Icon Generator

## Overview

This skill enables the creation of premium 3D app icons with a consistent style, transparent backgrounds, and optimized file sizes. It is ideal for generating visually appealing icons for applications, ensuring a professional and cohesive look. This skill now supports a comprehensive list of 120 distinct 3D icon styles, allowing for highly customized visual outputs.

## Core Capabilities

### 1. High-Quality 3D Rendering

Generates icons with subtle depth, clean edges, and soft highlights, providing a modern 3D aesthetic.

### 2. Consistent Styling

Adheres to a specified color palette and shading style (e.g., Ubuntu-inspired flat shading) to maintain visual consistency across multiple icons.

### 3. Transparent Backgrounds

Outputs icons in PNG format with transparent backgrounds, allowing for seamless integration into various UI designs.

### 4. File Size Optimization

Icons are optimized to be within a specified file size range (e.g., 100 KB - 300 KB) for efficient loading and storage.

### 5. Extensive Style Library

Access to 120 unique 3D styles, from Flat 3D to Luxury Glass 3D, enabling diverse aesthetic choices.

## Usage

To generate icons, use the `generate_image` tool with the following considerations. When working outside Manus, use the bundled npm CLI to build a provider-neutral prompt and pass it to the image provider available in that agent or IDE.

- **Prompt:** Provide a detailed description of the desired icon, including the subject, chosen 3D style, and any specific elements. Emphasize the 3D aspect, shading, and color palette.
- **Aspect Ratio:** Always set to `1:1` for app icons.
- **Path:** Specify the absolute path and filename for the output PNG file (e.g., `/home/ubuntu/my_app_icon.png`).
- **Transparent Background:** Request a true transparent/alpha background from the image tool. Do not use a chroma-key color unless the provider has no alpha support; chroma-key removal can create halos.
- **References:** For consistency across multiple icons, generate a reference icon first and then use its path in the `references` parameter for subsequent icon generations.
- **Quality check:** Confirm the output is PNG, square, RGBA, and between 100 KB and 300 KB when that target is required. The CLI checks the PNG signature, pixel dimensions and squareness, alpha channel, and file-size range with `3d-app-icon validate <file.png>`; it exits `0` on pass, `2` when any check fails, and `1` when the file is missing or not a readable file.

### Example Prompt Structure:

```
A [Chosen 3D Style] app icon for [App Name], a [description of icon subject] with [stylistic details], [shading style] with soft highlights, consistent palette of orange, charcoal, slate, white accents, centered composition, high contrast, 3D render style with soft lighting.
```

### Choosing a Style

Start from the app category, then pair one primary style with at most one finish modifier instead of picking at random.

| App category | Recommended styles | Finish to pair |
| --- | --- | --- |
| Productivity, utilities, calendar | Flat 3D, Minimalist 3D, Claymorphism, Neumorphism 3D | Soft Body 3D, Glassmorphism 3D |
| Finance, crypto, enterprise | Metallic 3D, Luxury 3D, Luxury Glass 3D | Chrome 3D, Gold-Plated 3D |
| Social, messaging, lifestyle | Cute 3D, Puffy 3D, Kawaii 3D, Vinyl Toy 3D | Glossy 3D, Jelly 3D |
| Games, media, entertainment | Cartoon 3D, Anime 3D, Emoji 3D, Cyberpunk 3D, Neon Glow 3D | Holographic 3D, Cell-Shaded 3D |
| Health, nature, wellness | Organic 3D, Nature-Inspired 3D, Ceramic 3D, Paper Craft 3D | Frosted Glass 3D, Matte 3D |
| Developer tools, terminal, AI | Sci-Fi 3D, Futuristic 3D, Low-Poly 3D, PBR 3D | Server-room palette (charcoal, slate, accent light) |

- Pass exact style names. The CLI resolves a style case-insensitively and then falls back to a substring match, so a partial name such as `"Glass 3D"` resolves to `Luxury Glass 3D` rather than the style you may have meant.
- Combining a base style with a finish keeps a clear focal look, for example `Claymorphism` with a `Glassmorphism 3D` highlight.

### Worked Example (End to End)

1. Build the prompt with the CLI:
   `npx 3d-app-icon-generator prompt --subject "File Manager" --style "Claymorphism" --palette "Ubuntu orange, charcoal, slate" --details "a folder glyph with a soft beveled edge"`
2. The CLI prints the resolved style and the prompt, e.g.
   `Create a centered Claymorphism app icon for File Manager. Ubuntu orange, charcoal, slate. Use clean 3D form, readable silhouette, controlled highlights, soft studio lighting, subtle contact shadow, and polished production-quality materials. Include a folder glyph with a soft beveled edge. Transparent background with true alpha, no text, no watermark, no border, square 1024x1024 PNG composition. Preserve the subject's identity while applying the selected style.`
3. Send that prompt to the image provider and save the output as `ic_file-manager_claymorphism.png`.
4. Validate the file: `npx 3d-app-icon-generator validate ic_file-manager_claymorphism.png --json`.

`validate` reads the PNG header and reports `isPng`, `width`, `height`, `square`, `colorTypeName`, `hasAlpha`, `kilobytes`, `withinTarget`, a `problems` list, and an overall `valid` flag.

| Problem reported | Fix to request from the provider |
| --- | --- |
| `File is ... below the 100 KB minimum` | Ask for more surface detail or texture, or render at 1024x1024 instead of a smaller size. |
| `File is ... above the 300 KB maximum` | Ask for flatter shading or fewer textures, or re-render at a smaller resolution. |
| `Image is WxH; app icons must be square` | Regenerate with a 1:1 aspect ratio and equal width and height. |
| `No alpha channel (color type RGB)` | Re-request true alpha transparency; the provider flattened the background. |
| `File is not a PNG` | Convert the output to PNG before delivering, then validate again. |
| Visible checkerboard, halos, or a grid around the icon | Regenerate with true alpha; never accept rasterized fake transparency. |

### Building a Consistent Icon Set

1. Generate the anchor icon first (the simplest, most representative subject) and validate it.
2. Lock the style, palette, lighting, and camera wording into one shared preamble, then swap only the subject and glyph details for each remaining icon.
3. Pass the anchor icon's path as the `references` parameter of every later `generate_image` call so the whole set shares one material and lighting setup.
4. Use a deterministic filename: `ic_<subject>_<style>.png`, with a lowercase hyphenated subject.
5. Keep the glyph inside roughly the central 80% of the canvas so platform masks (iOS squircle, Android adaptive icons, macOS rounded rectangles) never clip it. Do not bake in corner rounding or a background plate; the platform applies those.
6. Ship the 1024x1024 master and downscale it for platform sizes (512, 256, 128, 64, 32) with a high-quality resampler; do not regenerate each size from the prompt.

### Transparency and Negative Constraints

Always request a true transparent background with an alpha channel. Append this block to any image prompt:

```
Transparent background with true alpha channel only: no checkerboard or grid, no matte or gradient backdrop, no baked-in corner rounding or border, no text or letters, no watermark, no signature, no logo overlay, no frame, no drop shadow spilling outside the canvas.
```

- Reject outputs showing a rendered checkerboard or flat colored backdrop; that is fake transparency, not alpha.
- If a provider has no alpha support, render on a flat background chroma-keyed to a color that does not appear in the icon, remove that color afterward, and inspect the edges for halos before validating.
- Keep highlights and shadows inside the silhouette so nothing spills beyond the canvas bounds.

## Available 3D Icon Styles

Choose one of the following styles to incorporate into your prompt:

1. Flat 3D
2. Isometric 3D
3. Perspective 3D
4. Realistic 3D
5. Semi-Realistic 3D
6. Photorealistic 3D
7. Cartoon 3D
8. Claymorphism
9. Neumorphism 3D
10. Glassmorphism 3D
11. Liquid Glass 3D
12. Crystal Glass 3D
13. Frosted Glass 3D
14. Glossy 3D
15. Matte 3D
16. Metallic 3D
17. Chrome 3D
18. Gold-Plated 3D
19. Silver-Plated 3D
20. Copper 3D
21. Platinum 3D
22. Titanium 3D
23. Aluminum 3D
24. Wooden 3D
25. Marble 3D
26. Stone 3D
27. Ceramic 3D
28. Porcelain 3D
29. Leather 3D
30. Fabric 3D
31. Felt 3D
32. Rubber 3D
33. Plastic 3D
34. Acrylic 3D
35. Resin 3D
36. Paper Craft 3D
37. Origami 3D
38. Low-Poly 3D
39. High-Poly 3D
40. Polygonal 3D
41. Voxel 3D
42. Pixel 3D
43. Cubic 3D
44. Blocky 3D
45. Geometric 3D
46. Minimalist 3D
47. Premium 3D
48. Luxury 3D
49. Elegant 3D
50. Modern 3D
51. Futuristic 3D
52. Cyberpunk 3D
53. Sci-Fi 3D
54. Holographic 3D
55. Hologram 3D
56. Neon Glow 3D
57. LED Glow 3D
58. RGB Glow 3D
59. Gradient 3D
60. Iridescent 3D
61. Pearlescent 3D
62. Opalescent 3D
63. Transparent 3D
64. Translucent 3D
65. Ice 3D
66. Water 3D
67. Gel 3D
68. Jelly 3D
69. Bubble 3D
70. Inflatable 3D
71. Balloon 3D
72. Soft Body 3D
73. Puffy 3D
74. Plush 3D
75. Cute 3D
76. Chibi 3D
77. Mascot 3D
78. Toy 3D
79. Vinyl Toy 3D
80. Kawaii 3D
81. Emoji 3D
82. Playful 3D
83. Luxury Jewelry 3D
84. Diamond-Cut 3D
85. Gemstone 3D
86. Engraved 3D
87. Embossed 3D
88. Debossed 3D
89. Carved 3D
90. Beveled 3D
91. Extruded 3D
92. Wireframe 3D
93. Skeleton 3D
94. Abstract 3D
95. Organic 3D
96. Biomorphic 3D
97. Steampunk 3D
98. Industrial 3D
99. Brutalist 3D
100. Handcrafted 3D
101. Sculpted 3D
102. CGI Rendered 3D
103. Studio Render 3D
104. PBR 3D
105. HDRI-Lit 3D
106. Ambient Occlusion 3D
107. Cell-Shaded 3D
108. Toon-Shaded 3D
109. Anime 3D
110. Ghibli-Inspired 3D
111. Comic 3D
112. Pop Art 3D
113. Retro 3D
114. Vintage 3D
115. Y2K 3D
116. Synthwave 3D
117. Vaporwave 3D
118. Nature-Inspired 3D
119. Fruit-Inspired 3D
120. Luxury Glass 3D

## CLI companion

The repository also ships a cross-platform npm CLI. Use `npx 3d-app-icon-generator styles` to list styles, `npx 3d-app-icon-generator prompt --subject "File Manager" --style "Claymorphism"` to create a prompt, and `npx 3d-app-icon-generator install-skill ./skills/3d-app-icon-generator` to install this skill into another agent workspace. The CLI does not pretend to render images itself; it interoperates with the image-generation provider exposed by the host agent.
