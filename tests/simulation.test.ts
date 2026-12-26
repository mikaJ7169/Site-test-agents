import test from 'node:test';
import assert from 'node:assert/strict';
import { isMissionCompatible, missions, missionsForSector, sectorIds } from '../data/missions';
import { nextStep, pointOnPath, progressForStep } from '../lib/simulation';

test('chaque secteur propose des missions compatibles et des étapes complètes', () => {
  assert.ok(missions.length >= sectorIds.length);
  for (const sector of sectorIds) {
    const compatible = missionsForSector(sector);
    assert.ok(compatible.length > 0);
    for (const mission of compatible) {
      assert.equal(isMissionCompatible(mission.id, sector), true);
      assert.equal(mission.logs.length, 5);
      assert.ok(mission.paths.length > 0);
      assert.equal(isMissionCompatible(mission.id, sectorIds.find((id) => id !== sector) ?? sector), false);
    }
  }
  assert.equal(isMissionCompatible('mission-inconnue', 'entrepot'), false);
});

test('borne les étapes et les progressions entre zéro et un', () => {
  assert.equal(nextStep(-2), 0);
  assert.equal(nextStep(0), 1);
  assert.equal(nextStep(4), 4);
  assert.equal(nextStep(99), 4);
  assert.equal(progressForStep(0), 0);
  assert.equal(progressForStep(2), 0);
  assert.equal(progressForStep(3), 0.58);
  assert.equal(progressForStep(4), 1);
});

test('interpole des points finis et borne les valeurs hors intervalle', () => {
  for (const mission of missions) {
    for (const path of mission.paths) {
      assert.deepEqual(pointOnPath(path, -10), path.from);
      assert.deepEqual(pointOnPath(path, 10), path.to);
      for (const progress of [0, 0.25, 0.58, 1]) {
        const point = pointOnPath(path, progress);
        assert.ok(Number.isFinite(point.x) && Number.isFinite(point.y));
      }
    }
  }
});
