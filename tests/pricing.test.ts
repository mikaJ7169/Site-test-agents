import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateEstimate } from '../data/pricing';

const environment = 'entrepot' as const;

test('calcule les modèles, les options flotte et la formation par robot', () => {
  const estimate = calculateEstimate({
    quantities: { h1: 2, r1: 1, air: 0 },
    environment,
    options: ['supervision', 'formation']
  });
  assert.equal(estimate.totalRobots, 3);
  assert.equal(estimate.total, 2 * 48000 + 24000 + 4900 + 3 * 1200);
  assert.equal(estimate.lines.length, 4);
});

test('ne facture ni modèle non sélectionné ni quantité nulle', () => {
  const estimate = calculateEstimate({
    quantities: { h1: 0, r1: 0, air: 1 },
    environment: 'tertiaire',
    options: ['cartographie']
  });
  assert.equal(estimate.totalRobots, 1);
  assert.equal(estimate.total, 16000 + 1800 + 3500);
  assert.equal(estimate.lines.some((line) => line.label.includes('H1') || line.label.includes('R1')), false);
});

test('applique le forfait environnement et refuse les quantités invalides', () => {
  assert.equal(calculateEstimate({ quantities: {}, environment: 'industriel', options: [] }).total, 3200);
  assert.throws(() => calculateEstimate({ quantities: { h1: -1 }, environment, options: [] }), /Quantité invalide/);
  assert.throws(() => calculateEstimate({ quantities: { h1: 1.5 }, environment, options: [] }), /Quantité invalide/);
  assert.throws(() => calculateEstimate({ quantities: { h1: Number.NaN }, environment, options: [] }), /Quantité invalide/);
});
