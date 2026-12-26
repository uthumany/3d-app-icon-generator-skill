# Changelog

## Unreleased

- `validate` now checks pixel dimensions, squareness, and the alpha channel in addition to the PNG signature and file-size range, returning a `problems` list and overall `valid` flag.
- Unknown CLI commands now fail with exit code 1 instead of printing help and succeeding; `help`, `--help`, and `-h` print usage.
- Missing flag values fall back to defaults instead of consuming the next flag, and passing a directory to `validate` reports a clear error.
- Expanded the Manus skill with a style-selection guide, a worked end-to-end example, a validation troubleshooting table, icon-set workflow guidance, and transparency/negative-constraint rules.

## 2.0.0 — 2026-12-11

- Added a dependency-free cross-platform Node.js CLI.
- Added JSON output for agent and IDE automation.
- Added the canonical 120-style registry and style lookup.
- Added prompt generation, PNG validation, and Manus skill installation commands.
- Added npm package metadata, CI, tests, API documentation, and compatibility guidance.
- Corrected the skill guidance to request true alpha transparency instead of relying on chroma-key removal.

## 1.1.0 — 2026-07-14

- Added support for 120 distinct 3D icon styles.
- Updated the Manus skill and README with the expanded style library.

## 1.0.0 — 2026-07-07

- Initial Manus AI skill release for transparent 3D app icons.
