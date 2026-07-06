# 3D App Icon Generator Skill for Manus AI

## Overview

This repository hosts the **3D App Icon Generator Skill**, designed for Manus AI. This skill empowers Manus to create premium, stylized 3D app icons with transparent backgrounds, optimized for various application needs. It ensures visual consistency and adherence to specific aesthetic and technical requirements, making it ideal for developers and designers seeking high-quality icon assets.

## Features

- **High-Quality 3D Rendering:** Generates icons with subtle depth, clean edges, and soft highlights for a modern 3D aesthetic.
- **Consistent Styling:** Adheres to a specified color palette (e.g., Ubuntu-inspired flat shading with orange, charcoal, slate, white accents) to maintain visual harmony across multiple icons.
- **Transparent Backgrounds:** Outputs icons in PNG format with transparent backgrounds, facilitating seamless integration into diverse UI designs.
- **File Size Optimization:** Icons are optimized to be within a manageable file size range (typically 100 KB - 300 KB) for efficient loading and storage.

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

### Example 1: Generating a File Manager Icon

```
Generate a premium 3D app icon for File Manager, a stylized folder with subtle depth and clean edges, Ubuntu-inspired flat shading with soft highlights, consistent palette of orange, charcoal, slate, white accents, transparent background PNG, centered composition, high contrast, 1:1, optimized for 100 KB to 300 KB.
```

### Example 2: Generating a Terminal Icon with a Reference

To maintain consistency, you can generate a reference icon first and then use it for subsequent generations:

1. **Generate Reference Icon (e.g., File Manager):**
   ```
   Generate a premium 3D app icon for File Manager, a stylized folder with subtle depth and clean edges, Ubuntu-inspired flat shading with soft highlights, consistent palette of orange, charcoal, slate, white accents, centered composition, high contrast, 3D render style with soft lighting, transparent background PNG.
   ```
   *(Manus will save this as `/home/ubuntu/file_manager_icon.png` or similar)*

2. **Generate Terminal Icon using Reference:**
   ```
   Generate a premium 3D app icon for Terminal, a sleek command window with a cursor prompt and minimal shell glyph, Ubuntu-inspired flat shading with soft highlights, consistent palette of orange, charcoal, slate, white accents, centered composition, high contrast, 3D render style with soft lighting, transparent background PNG, using the style from `/home/ubuntu/file_manager_icon.png` as a reference.
   ```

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

### v1.0.0 (2026-07-07)
- Initial release of the 3D App Icon Generator Skill.
- Supports generation of 3D app icons with transparent backgrounds.
- Implements consistent styling and file size optimization.

## Keywords

`Manus AI`, `Skill`, `3D Icons`, `App Icons`, `Icon Generator`, `PNG`, `Transparent Background`, `Ubuntu Style`, `AI Art`, `Image Generation`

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

**Title:** Manus AI Skill: 3D App Icon Generator - Create Stunning Transparent PNG Icons

**Summary:** A powerful Manus AI skill to effortlessly generate premium 3D app icons with transparent backgrounds, consistent styling, and optimized file sizes. Perfect for developers and designers.
