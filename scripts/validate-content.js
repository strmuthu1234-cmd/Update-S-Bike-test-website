#!/usr/bin/env node
// Lightweight content-integrity check for the content-driven architecture.
// Run with: npm run validate-content
// Exits non-zero if any check fails, so it can be wired into CI later.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CONTENT_EN = path.join(ROOT, 'src/content/en');
const CONTENT_DE = path.join(ROOT, 'src/content/de');
const DATA = path.join(ROOT, 'src/data');

let errors = 0;
let warnings = 0;

function readJSON(p) {
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function keyPaths(obj, prefix = '') {
  if (obj === null || typeof obj !== 'object') return [prefix];
  if (Array.isArray(obj)) return [prefix]; // treat arrays as leaves - length/order differences are expected
  return Object.keys(obj).flatMap((k) => keyPaths(obj[k], prefix ? `${prefix}.${k}` : k));
}

// 1. EN/DE content files must have matching key structure.
console.log('Checking EN/DE content key parity...');
const enFiles = fs.readdirSync(CONTENT_EN).filter((f) => f.endsWith('.json'));
for (const file of enFiles) {
  const dePath = path.join(CONTENT_DE, file);
  if (!fs.existsSync(dePath)) {
    console.error(`  ERROR: ${file} exists in content/en but not content/de`);
    errors++;
    continue;
  }
  const en = readJSON(path.join(CONTENT_EN, file));
  const de = readJSON(dePath);
  const enKeys = new Set(keyPaths(en));
  const deKeys = new Set(keyPaths(de));
  for (const k of enKeys) {
    if (!deKeys.has(k)) {
      console.warn(`  WARN: ${file} - key "${k}" present in EN but missing in DE`);
      warnings++;
    }
  }
  for (const k of deKeys) {
    if (!enKeys.has(k)) {
      console.warn(`  WARN: ${file} - key "${k}" present in DE but missing in EN`);
      warnings++;
    }
  }
}

// 2. Every product referenced by a comparison must exist in products.json.
console.log('Checking comparisons.json product references...');
const products = readJSON(path.join(DATA, 'products.json'));
const comparisons = readJSON(path.join(DATA, 'comparisons.json'));
for (const [comparisonId, comparison] of Object.entries(comparisons)) {
  for (const productId of comparison.productIds || []) {
    if (!products[productId]) {
      console.error(`  ERROR: comparisons.json "${comparisonId}" references unknown product "${productId}"`);
      errors++;
    }
  }
}

// 3. Every imageId referenced in products.json / brands.json must resolve in image-map.json.
console.log('Checking image ID references resolve...');
const imageMap = readJSON(path.join(DATA, 'image-map.json'));
function checkImageIds(obj, sourceLabel) {
  if (!obj || typeof obj !== 'object') return;
  if (Array.isArray(obj)) { obj.forEach((v) => checkImageIds(v, sourceLabel)); return; }
  for (const [key, value] of Object.entries(obj)) {
    if (key.toLowerCase().includes('imageid') && typeof value === 'string') {
      if (!imageMap[value]) {
        console.warn(`  WARN: ${sourceLabel} references unknown imageId "${value}"`);
        warnings++;
      }
    } else {
      checkImageIds(value, sourceLabel);
    }
  }
}
checkImageIds(products, 'products.json');
const brands = readJSON(path.join(DATA, 'brands.json'));
checkImageIds(brands, 'brands.json');

console.log(`\nDone. ${errors} error(s), ${warnings} warning(s).`);
process.exit(errors > 0 ? 1 : 0);
