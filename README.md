# 3D App Icon Generator Skill for Manus AI

## Overview

This repository hosts the **3D App Icon Generator Skill**, designed for Manus AI. This skill empowers Manus to create premium, stylized 3D app icons with transparent backgrounds, optimized for various application needs. It ensures visual consistency and adherence to specific aesthetic and technical requirements, making it ideal for developers and designers seeking high-quality icon assets. This skill now supports a comprehensive list of 120 distinct 3D icon styles, allowing for highly customized visual outputs.

## Features

- **High-Quality 3D Rendering:** Generates icons with subtle depth, clean edges, and soft highlights for a modern 3D aesthetic.
- **Consistent Styling:** Adheres to a specified color palette (e.g., Ubuntu-inspired flat shading with orange, charcoal, slate, white accents) to maintain visual harmony across multiple icons.
- **Transparent Backgrounds:** Outputs icons in PNG format with transparent backgrounds, facilitating seamless integration into diverse UI designs.
- **File Size Optimization:** Icons are optimized to be within a manageable file size range (typically 100 KB - 300 KB) for efficient loading and storage.
- **Extensive Style Library:** Access to 120 unique 3D styles, from Flat 3D to Luxury Glass 3D, enabling diverse aesthetic choices.

## Installation

To install and use this skill with your Manus AI instance, follow these steps:

1. **Clone the Repository:**
   ```bash
   gh repo clone uthumany/3d-app-icon-generator-skill
   ```

2. **Integrate with Manus AI:**
   Copy the `3d-app-icon-generator` directory into your Manus AI's `skills` directory:
   ```bash
   cp -r 3d-app-icon-generator /home/ubuntu/skills/
   ```

   Alternatively, you can provide the `SKILL.md` file directly to your Manus AI instance, which will then guide you through the installation process.

## Usage Examples

Once the skill is installed, you can instruct Manus AI to generate icons using natural language prompts. The skill leverages the `generate_image` tool internally.

### Example 1: Generating a File Manager Icon with a specific style

```
A Flat 3D app icon for File Manager, a stylized folder with subtle depth and clean edges, Ubuntu-inspired flat shading with soft highlights, consistent palette of orange, charcoal, slate, white accents, transparent background PNG, centered composition, high contrast, 1:1, optimized for 100 KB to 300 KB.
```

### Example 2: Generating a Terminal Icon with a Reference and a different style

To maintain consistency, you can generate a reference icon first and then use it for subsequent generations:

1. **Generate Reference Icon (e.g., File Manager with Flat 3D style):**
   ```
   Generate a Flat 3D app icon for File Manager, a stylized folder with subtle depth and clean edges, Ubuntu-inspired flat shading with soft highlights, consistent palette of orange, charcoal, slate, white accents, centered composition, high contrast, 3D render style with soft lighting, transparent background PNG.
   ```
   *(Manus will save this as `/home/ubuntu/file_manager_icon.png` or similar)*

2. **Generate Terminal Icon using Reference with Isometric 3D style:**
   ```
   Generate an Isometric 3D app icon for Terminal, a sleek command window with a cursor prompt and minimal shell glyph, Ubuntu-inspired flat shading with soft highlights, consistent palette of orange, charcoal, slate, white accents, centered composition, high contrast, 3D render style with soft lighting, transparent background PNG, using the style from `/home/ubuntu/file_manager_icon.png` as a reference.
   ```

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

## Contribution Guide

We welcome contributions to improve this skill! Please follow these steps:

1. Fork the repository.
2. Create a new branch for your features or bug fixes.
3. Make your changes and ensure they adhere to the existing code style.
4. Write clear commit messages.
5. Submit a pull request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Changelog

### v1.1.0 (2026-07-14)
- Added support for 120 distinct 3D icon styles.
- Updated `SKILL.md` and `README.md` to reflect new style options.

### v1.0.0 (2026-07-07)
- Initial release of the 3D App Icon Generator Skill.
- Supports generation of 3D app icons with transparent backgrounds.
- Implements consistent styling and file size optimization.

## Keywords

`Manus AI`, `Skill`, `3D Icons`, `App Icons`, `Icon Generator`, `PNG`, `Transparent Background`, `Ubuntu Style`, `AI Art`, `Image Generation`, `3D Styles`, `Customizable Icons`

## Folder Structure

```
3d-app-icon-generator-skill/
├── 3d-app-icon-generator/  # The actual Manus AI skill directory
│   └── SKILL.md            # Skill definition and instructions
├── .github/                # GitHub specific configurations (e.g., issue templates, PR templates)
│   ├── ISSUE_TEMPLATE.md
│   └── PULL_REQUEST_TEMPLATE.md
├── LICENSE                 # Project license file
└── README.md               # Project overview and documentation
```

## API/Docs Reference

This skill primarily interfaces with the `generate_image` tool within the Manus AI environment. For detailed API documentation on `generate_image`, please refer to the Manus AI internal tool documentation.

## SEO-Friendly Title and Summary

**Title:** Manus AI Skill: 3D App Icon Generator - Create Stunning Transparent PNG Icons with 120+ Styles

**Summary:** A powerful Manus AI skill to effortlessly generate premium 3D app icons with transparent backgrounds, consistent styling, optimized file sizes, and a vast library of 120+ customizable 3D styles. Perfect for developers and designers.
