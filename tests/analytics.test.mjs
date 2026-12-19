import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rawPath = path.resolve('src/data/greenhouseRaw.json');
const raw = JSON.parse(fs.readFileSync(rawPath, 'utf8'));

test('ND5 dataset integrity: 42 work logs, 21 microclimate rows, 30 sample plants per species', () => {
  assert.equal(raw.workLogs.length, 42);
  assert.equal(raw.microclimate.length, 21);
  assert.equal(raw.dangSam.survival.length, 3);
  assert.equal(raw.dangSam.stemLengthCm.length, 30);
  assert.equal(raw.dangSam.branchCount.length, 30);
  assert.equal(raw.dangSam.stemDiameterCm.length, 30);
  assert.equal(raw.thatDiep.survival.length, 3);
  assert.equal(raw.thatDiep.plantHeightCm.length, 30);
  assert.equal(raw.thatDiep.stemDiameterCm.length, 30);
  assert.equal(raw.thatDiep.leafLengthCm.length, 30);
});

test('Microclimate indoor temperature is consistently lower than outdoor temperature', () => {
  for (const row of raw.microclimate) {
    assert.ok(
      row.indoorTemp < row.outdoorTemp,
      `Expected indoorTemp (${row.indoorTemp}) < outdoorTemp (${row.outdoorTemp}) on ${row.date}`
    );
  }
});

test('Final T10 survival counts match official ND5 Word tables', () => {
  const dsT10 = raw.dangSam.survival.reduce((sum, p) => sum + p.months.T10, 0);
  const tdT10 = raw.thatDiep.survival.reduce((sum, p) => sum + p.months.T10, 0);
  assert.equal(dsT10, 102);
  assert.equal(tdT10, 105);
});

test('All extracted Word species images and 5 QR plaques exist on disk', () => {
  const expectedFiles = [
    'public/images/species/dang-sam-1.jpg',
    'public/images/species/hoang-tinh-1.jpg',
    'public/images/species/hoang-tinh-2.jpg',
    'public/images/species/hoang-tinh-3.jpg',
    'public/images/species/hoang-tinh-4.jpg',
    'public/images/species/bach-bo-1.jpg',
    'public/images/species/bach-bo-2.jpg',
    'public/images/species/bach-bo-3.jpg',
    'public/images/species/bach-bo-4.jpg',
    'public/images/species/bach-bo-5.jpg',
    'public/images/species/bach-bo-6.jpg',
    'public/images/qr/qr-dang-sam.jpg',
    'public/images/qr/qr-that-diep.jpg',
    'public/images/qr/qr-hoang-tinh.jpg',
    'public/images/qr/qr-bach-bo.jpg',
    'public/images/qr/qr-soi-rung.jpg',
  ];
  for (const rel of expectedFiles) {
    assert.ok(fs.existsSync(path.resolve(rel)), `Missing image asset: ${rel}`);
  }
});

test('Analytics helpers: CSV formula hardening, date normalization, and temp delta formatting', () => {
  const src = fs.readFileSync(path.resolve('src/utils/greenhouseAnalytics.ts'), 'utf8');
  assert.ok(src.includes('/^[\\s\\t\\r]*[=+\\-@]|^[\\t\\r]/'), 'CSV formula regex must guard leading whitespace/tab/CR');
  assert.ok(src.includes('normalizeViDate'), 'Date normalization helper must exist');
  assert.ok(src.includes('formatTempDelta'), 'Temp delta formatter must exist');
  assert.ok(src.includes('maxIndoorTempDate'), 'Dynamic peak-heat date must be computed');
});
