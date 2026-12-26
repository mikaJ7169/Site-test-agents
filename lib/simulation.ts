import type { MissionPath, Point } from '@/data/missions';

export function getPathCurve(path: MissionPath) {
  const direction = path.robot === 'air' ? -1 : path.from.y > 200 ? -1 : 1;
  const control: Point = {
    x: (path.from.x + path.to.x) / 2,
    y: (path.from.y + path.to.y) / 2 + direction * 42
  };
  return {
    control,
    d: 'M ' + path.from.x + ' ' + path.from.y + ' Q ' + control.x + ' ' + control.y + ' ' + path.to.x + ' ' + path.to.y
  };
}

export function pointOnPath(path: MissionPath, progress: number): Point {
  const t = Math.max(0, Math.min(1, progress));
  const { control } = getPathCurve(path);
  const inverse = 1 - t;
  return {
    x: inverse * inverse * path.from.x + 2 * inverse * t * control.x + t * t * path.to.x,
    y: inverse * inverse * path.from.y + 2 * inverse * t * control.y + t * t * path.to.y
  };
}

export function progressForStep(step: number) {
  if (step <= 2) return 0;
  if (step === 3) return 0.58;
  return 1;
}

export function nextStep(step: number) {
  return Math.max(0, Math.min(4, step + 1));
}
