'use strict';

const fs = require('node:fs');
const path = require('node:path');

const styles = require('../data/styles.json');
const styleMap = new Map(styles.map((style) => [style.name.toLowerCase(), style]));

function getStyles() {
  return styles.map((style) => ({ ...style }));
}

function resolveStyle(value) {
  if (!value) return null;
  const normalized = String(value).trim().toLowerCase();
  return styleMap.get(normalized) || styles.find((style) => style.name.toLowerCase().includes(normalized)) || null;
}

function buildPrompt({ subject, style = 'Flat 3D', palette, details, size = '1024x1024' }) {
  if (!subject || !String(subject).trim()) throw new Error('subject is required');
  const resolved = resolveStyle(style);
  if (!resolved) throw new Error(`Unknown style: ${style}. Run \'3d-app-icon styles\' to list all 120 styles.`);
  const colors = palette || 'a restrained, high-contrast palette with clear focal color and neutral accents';
  const extra = details ? ` Include ${details}.` : '';
  return `Create a centered ${resolved.name} app icon for ${subject.trim()}. ${colors}. Use clean 3D form, readable silhouette, controlled highlights, soft studio lighting, subtle contact shadow, and polished production-quality materials.${extra} Transparent background with true alpha, no text, no watermark, no border, square ${size} PNG composition. Preserve the subject's identity while applying the selected style.`;
}

function validatePng(file, { minKB = 100, maxKB = 300 } = {}) {
  const stat = fs.statSync(file);
  const buffer = fs.readFileSync(file);
  const isPng = buffer.length >= 24 && buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const result = { file: path.resolve(file), bytes: stat.size, kilobytes: Number((stat.size / 1024).toFixed(1)), isPng, withinTarget: false };
  result.withinTarget = isPng && result.kilobytes >= minKB && result.kilobytes <= maxKB;
  return result;
}

function installSkill(destination) {
  const source = path.resolve(__dirname, '../../3d-app-icon-generator/SKILL.md');
  const targetDir = path.resolve(destination);
  fs.mkdirSync(targetDir, { recursive: true });
  const target = path.join(targetDir, 'SKILL.md');
  fs.copyFileSync(source, target);
  return target;
}

module.exports = { getStyles, resolveStyle, buildPrompt, validatePng, installSkill };
