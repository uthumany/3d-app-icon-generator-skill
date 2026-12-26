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

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const PNG_COLOR_TYPES = { 0: 'Grayscale', 2: 'RGB', 3: 'Indexed', 4: 'Grayscale + alpha', 6: 'RGBA' };
const PNG_ALPHA_COLOR_TYPES = new Set([4, 6]);
const PNG_HEADER_BYTES = 29;

function readPngHeader(file) {
  const buffer = Buffer.alloc(PNG_HEADER_BYTES);
  const fd = fs.openSync(file, 'r');
  try {
    fs.readSync(fd, buffer, 0, buffer.length, 0);
  } finally {
    fs.closeSync(fd);
  }
  const isPng = buffer.subarray(0, 8).equals(PNG_SIGNATURE);
  if (!isPng || buffer.toString('ascii', 12, 16) !== 'IHDR') return { isPng, hasIhdr: false };
  return {
    isPng,
    hasIhdr: true,
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
    bitDepth: buffer.readUInt8(24),
    colorType: buffer.readUInt8(25)
  };
}

function validatePng(file, { minKB = 100, maxKB = 300 } = {}) {
  const stat = fs.statSync(file);
  if (!stat.isFile()) throw new Error(`Not a file: ${file}`);
  const header = readPngHeader(file);
  const kilobytes = Number((stat.size / 1024).toFixed(1));
  const result = {
    file: path.resolve(file),
    bytes: stat.size,
    kilobytes,
    isPng: header.isPng,
    width: null,
    height: null,
    square: false,
    colorType: null,
    colorTypeName: null,
    bitDepth: null,
    hasAlpha: false,
    withinTarget: false,
    problems: [],
    valid: false
  };
  if (!header.isPng) {
    result.problems.push('File is not a PNG (signature mismatch).');
  } else if (!header.hasIhdr) {
    result.problems.push('PNG is missing an IHDR header chunk.');
  } else {
    result.width = header.width;
    result.height = header.height;
    result.bitDepth = header.bitDepth;
    result.colorType = header.colorType;
    result.colorTypeName = PNG_COLOR_TYPES[header.colorType] || `Unknown (${header.colorType})`;
    result.square = header.width === header.height;
    result.hasAlpha = PNG_ALPHA_COLOR_TYPES.has(header.colorType);
    result.withinTarget = result.kilobytes >= minKB && result.kilobytes <= maxKB;
    if (!result.square) result.problems.push(`Image is ${header.width}x${header.height}; app icons must be square.`);
    if (!result.hasAlpha) result.problems.push(`No alpha channel (color type ${result.colorTypeName}); true transparency requires RGBA.`);
    if (result.kilobytes < minKB) result.problems.push(`File is ${result.kilobytes} KB, below the ${minKB} KB minimum.`);
    if (result.kilobytes > maxKB) result.problems.push(`File is ${result.kilobytes} KB, above the ${maxKB} KB maximum.`);
  }
  result.valid = result.problems.length === 0;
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
