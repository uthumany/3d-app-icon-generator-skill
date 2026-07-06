---
name: 3d-app-icon-generator
description: Generates premium 3D app icons with transparent backgrounds in PNG format, optimized for file size. Use this skill when you need high-quality, stylized app icons for various applications, adhering to specific aesthetic and technical requirements.
---

# 3D App Icon Generator

## Overview

This skill enables the creation of premium 3D app icons with a consistent style, transparent backgrounds, and optimized file sizes. It is ideal for generating visually appealing icons for applications, ensuring a professional and cohesive look.

## Core Capabilities

### 1. High-Quality 3D Rendering

Generates icons with subtle depth, clean edges, and soft highlights, providing a modern 3D aesthetic.

### 2. Consistent Styling

Adheres to a specified color palette and shading style (e.g., Ubuntu-inspired flat shading) to maintain visual consistency across multiple icons.

### 3. Transparent Backgrounds

Outputs icons in PNG format with transparent backgrounds, allowing for seamless integration into various UI designs.

### 4. File Size Optimization

Icons are optimized to be within a specified file size range (e.g., 100 KB - 300 KB) for efficient loading and storage.

## Usage

To generate icons, use the `generate_image` tool with the following considerations:

- **Prompt:** Provide a detailed description of the desired icon, including the subject, style, and any specific elements. Emphasize the 3D aspect, shading, and color palette.
- **Aspect Ratio:** Always set to `1:1` for app icons.
- **Path:** Specify the absolute path and filename for the output PNG file (e.g., `/home/ubuntu/my_app_icon.png`).
- **Transparent Background:** Set `transparent_background` to a hex color code (e.g., `#00FF00`) that is not present in the main subject of the icon. This color will be removed to create transparency.
- **References:** For consistency across multiple icons, generate a reference icon first and then use its path in the `references` parameter for subsequent icon generations.

### Example Prompt Structure:

```
A premium 3D app icon for [App Name], a [description of icon subject] with [stylistic details], [shading style] with soft highlights, consistent palette of orange, charcoal, slate, white accents, centered composition, high contrast, 3D render style with soft lighting.
```

## Resources

This skill primarily leverages the `generate_image` tool for its core functionality. No additional scripts, references, or templates are bundled with this skill beyond the `SKILL.md` itself, as the `generate_image` tool handles the complex generation process directly.
