'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { RobotMarker } from '@/components/robots';
import { missions, missionSteps } from '@/data/missions';
import { getPathCurve, nextStep, pointOnPath, progressForStep } from '@/lib/simulation';

const mission = missions[0];

export function HomeMissionPreview() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(reduced ? 4 : 0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (reduced) {
      setPlaying(false);
      setStep(4);
      return;
    }
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const following = nextStep(step);
      setStep(following);
      if (following === 4) setPlaying(false);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [playing, step, reduced]);

  function replay() {
    setStep(reduced ? 4 : 0);
    setPlaying(!reduced);
  }

  return (
    <div className="panel-elevated overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-paper">Démo / préparation de commande</p>
        <div className="flex gap-2">
          <button type="button" className="btn-quiet" onClick={() => reduced ? setStep(4) : setPlaying((value) => !value)} disabled={!reduced && step === 4 && !playing}>
            {reduced ? 'État final' : playing ? 'Pause' : step > 0 && step < 4 ? 'Reprendre' : 'Lecture'}
          </button>
          <button type="button" className="btn-quiet" onClick={replay}>Replay</button>
        </div>
      </div>
      <div className="grid lg:grid-cols-5">
        <div className="border-b border-line p-4 sm:p-6 lg:col-span-3 lg:border-b-0 lg:border-r">
          <svg viewBox="0 0 760 320" className="h-auto w-full bg-night" role="img" aria-labelledby="home-mission-title home-mission-desc">
            <title id="home-mission-title">Simulation de préparation de commande</title>
            <desc id="home-mission-desc">Carte fictive avec trajectoires de R1 et H1, racks, chariot immobile et zone opérateur. Étape {step + 1} sur 5 : {missionSteps[step]}.</desc>
            <defs>
              <pattern id="home-zone-pattern" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="#666B62" strokeWidth="2" /></pattern>
            </defs>
            {[80, 160, 240, 320, 400, 480, 560, 640].map((x) => <path key={x} d={'M' + x + ' 0V320'} stroke="#242720" />)}
            {mission.obstacles.map((obstacle) => <g key={obstacle.label}><rect {...obstacle} fill="#1D201C" stroke="#B9BBB2" /><text x={obstacle.x + 8} y={obstacle.y + 20} fill="#B9BBB2" fontSize="11" fontFamily="monospace">{obstacle.label}</text></g>)}
            {mission.zones.map((zone) => <g key={zone.label}><rect {...zone} fill="url(#home-zone-pattern)" stroke="#B9BBB2" strokeDasharray="5 4" /><text x={zone.x + 8} y={zone.y + 20} fill="#F2EFE6" fontSize="11" fontFamily="monospace">{zone.label}</text></g>)}
            {mission.paths.map((path, index) => {
              const progress = reduced ? 1 : progressForStep(step);
              const point = pointOnPath(path, progress);
              return <g key={path.robot}>
                <path d={getPathCurve(path).d} fill="none" stroke={index === 0 ? '#FFD21F' : '#B9BBB2'} strokeWidth="2" strokeDasharray="7 6" />
                <motion.g initial={false} animate={{ x: point.x, y: point.y }} transition={{ duration: reduced ? 0 : 0.8 }}>
                  <RobotMarker product={path.robot} x={0} y={0} />
                </motion.g>
              </g>;
            })}
          </svg>
          <p className="mt-3 text-sm text-muted">Carte schématique animée localement. Les trajectoires et événements sont fictifs.</p>
        </div>
        <div className="p-4 sm:p-6 lg:col-span-2">
          <ol className="space-y-1" aria-label="Progression de la mission">
            {missionSteps.map((label, index) => (
              <li key={label} className={'flex min-h-11 items-center gap-3 border-l-2 px-3 py-2 ' + (index === step ? 'border-accent bg-elevated text-paper' : index < step ? 'border-line text-muted' : 'border-subtle text-muted')} aria-current={index === step ? 'step' : undefined}>
                <span className="font-mono text-xs">0{index + 1}</span><span className="text-sm">{label}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 min-h-12 text-sm leading-relaxed text-muted" aria-live="polite">{step === 4 ? mission.report : mission.logs[step]}</p>
        </div>
      </div>
    </div>
  );
}
