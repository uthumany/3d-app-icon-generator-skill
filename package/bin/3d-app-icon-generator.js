#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { getStyles, resolveStyle, buildPrompt, validatePng, installSkill } = require('../lib');

const args = process.argv.slice(2);
const command = args[0] || 'help';
const json = args.includes('--json');
const valueAfter = (flag, fallback) => {
  const index = args.indexOf(flag);
  const value = index >= 0 ? args[index + 1] : undefined;
  return value && !value.startsWith('--') ? value : fallback;
};
const output = (value) => console.log(json ? JSON.stringify(value, null, 2) : value);

function usage() {
  console.log(`3D App Icon Generator CLI\n\nCommands:\n  styles                         List all 120 supported styles\n  prompt --subject <name>       Build a provider-neutral generation prompt\n        --style <style>          Select any supported 3D style\n        --palette <text>         Describe colors/materials\n        --details <text>         Add composition details\n        --size <WxH>             Output dimensions (default 1024x1024)\n  validate <file.png>            Check PNG, square, alpha, and 100–300 KB target\n  install-skill [directory]      Install SKILL.md into a Manus-compatible folder\n  help                           Show this help\n\nUse --json with any command for agent-friendly output.`);
}

try {
  if (command === 'styles') {
    output(getStyles());
  } else if (command === 'prompt') {
    const result = { style: resolveStyle(valueAfter('--style', 'Flat 3D')), prompt: buildPrompt({
      subject: valueAfter('--subject'),
      style: valueAfter('--style', 'Flat 3D'),
      palette: valueAfter('--palette'),
      details: valueAfter('--details'),
      size: valueAfter('--size', '1024x1024')
    }) };
    output(result);
  } else if (command === 'validate') {
    const file = args.find((arg, index) => index > 0 && !arg.startsWith('--'));
    if (!file || !fs.existsSync(file)) throw new Error('Provide an existing PNG file, for example: 3d-app-icon validate icon.png');
    const result = validatePng(file);
    output(result);
    if (!result.valid) process.exitCode = 2;
  } else if (command === 'install-skill') {
    const destination = args.find((arg, index) => index > 0 && !arg.startsWith('--')) || path.join(process.cwd(), 'skills', '3d-app-icon-generator');
    output({ installed: installSkill(destination) });
  } else if (command === 'help' || command === '--help' || command === '-h') {
    usage();
  } else {
    throw new Error(`Unknown command: ${command}. Run '3d-app-icon help' to list available commands.`);
  }
} catch (error) {
  if (json) console.error(JSON.stringify({ error: error.message }));
  else console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
