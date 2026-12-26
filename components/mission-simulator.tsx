'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { RobotMarker } from '@/components/robots';
import { getMission, isMissionCompatible, missionsForSector, missionSteps, sectors, sectorIds, type SectorId } from '@/data/missions';
import { getPathCurve, nextStep, pointOnPath, progressForStep } from '@/lib/simulation';

type Props = { initialSector: SectorId; initialMission: string | null; incompatibleMission: boolean };
type JournalEntry = { id: number; step: number; text: string };

export function MissionSimulator({ initialSector, initialMission, incompatibleMission }: Props) {
  const router = useRouter();
  const reduced = Boolean(useReducedMotion());
  const compatibleInitial = initialMission && isMissionCompatible(initialMission, initialSector) ? initialMission : null;
  const [sector, setSector] = useState<SectorId>(initialSector);
  const [missionId, setMissionId] = useState<string>(compatibleInitial ?? '');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(Boolean(compatibleInitial));
  const [journal, setJournal] = useState<JournalEntry[]>([]);
  const [validated, setValidated] = useState(false);
  const [urlWarning, setUrlWarning] = useState(incompatibleMission);
  const journalId = useRef(0);
  const mission = getMission(missionId);
  const sectorMissions = missionsForSector(sector);
  const progress = progressForStep(step);

  const appendLog = useCallback((atStep: number) => {
    if (!mission) return;
    journalId.current += 1;
    setJournal((entries) => [...entries, { id: journalId.current, step: atStep, text: mission.logs[atStep] }]);
  }, [mission]);

  const showFinalState = useCallback(() => {
    if (!mission) return;
    journalId.current = mission.logs.length;
    setJournal(mission.logs.map((text, index) => ({ id: index + 1, step: index, text })));
    setStep(4);
    setStarted(true);
    setPlaying(false);
    setValidated(false);
  }, [mission]);

  useEffect(() => {
    if (reduced && started && mission) showFinalState();
  }, [reduced, started, mission, showFinalState]);

  useEffect(() => {
    if (!playing || reduced || !mission) return;
    const timer = window.setTimeout(() => {
      const following = nextStep(step);
      setStep(following);
      appendLog(following);
      if (following === 4) setPlaying(false);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [playing, step, mission, reduced, appendLog]);

  function updateUrl(nextSector: SectorId, nextMission: string) {
    const query = nextMission ? '?secteur=' + nextSector + '&mission=' + nextMission : '?secteur=' + nextSector;
    router.replace('/missions' + query + '#simulateur', { scroll: false });
  }

  function changeSector(nextSector: SectorId) {
    setSector(nextSector);
    setMissionId('');
    resetMission();
    setUrlWarning(false);
    updateUrl(nextSector, '');
  }

  function changeMission(nextMission: string) {
    setMissionId(nextMission);
    resetMission();
    setStarted(Boolean(nextMission));
    setUrlWarning(false);
    updateUrl(sector, nextMission);
  }

  function resetMission() {
    setStep(0);
    setPlaying(false);
    setStarted(false);
    setJournal([]);
    setValidated(false);
    journalId.current = 0;
  }

  function start() {
    if (!mission) return;
    resetMission();
    if (reduced) {
      showFinalState();
      return;
    }
    setStarted(true);
    setPlaying(true);
    appendLog(0);
  }

  function togglePlayback() {
    if (!mission || !started) return;
    if (reduced || step === 4) {
      replay();
      return;
    }
    setPlaying((value) => !value);
  }

  function replay() {
    start();
  }

  function stop() {
    if (reduced) return;
    setPlaying(false);
    if (!mission) return;
    journalId.current += 1;
    setJournal((entries) => [...entries, { id: journalId.current, step, text: 'Animation interrompue localement. Aucun robot réel n’est connecté.' }]);
  }

  function validateReport() {
    setValidated(true);
    if (!mission) return;
    journalId.current += 1;
    setJournal((entries) => [...entries, { id: journalId.current, step: 4, text: 'Rapport fictif marqué comme validé dans cette session locale. Aucune donnée transmise.' }]);
  }

  return (
    <div className="border border-line bg-surface">
      <div className="flex flex-col gap-3 border-b border-line bg-elevated px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent">Environnement de simulation</p>
          <p className="mt-1 text-sm text-muted">Aucun robot connecté. Tous les événements sont générés localement.</p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 border border-line px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-paper"><span className={'h-2 w-2 ' + (playing ? 'bg-accent' : 'bg-muted')} aria-hidden="true" />{reduced ? 'État final sans animation' : playing ? 'Simulation en cours' : 'Simulation en pause'}</span>
      </div>

      <div className="grid gap-6 border-b border-line p-4 sm:p-6 lg:grid-cols-2">
        <div>
          <label htmlFor="mission-sector" className="field-label">1. Choisir un secteur</label>
          <select id="mission-sector" className="field" value={sector} onChange={(event) => changeSector(event.target.value as SectorId)}>
            {sectorIds.map((id) => <option key={id} value={id}>{sectors[id].label} — {sectors[id].description}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="mission-type" className="field-label">2. Choisir une mission compatible</label>
          <select id="mission-type" className="field" value={missionId} onChange={(event) => changeMission(event.target.value)} aria-describedby="mission-compatibility">
            <option value="">Sélectionner une mission…</option>
            {sectorMissions.map((item) => <option key={item.id} value={item.id}>{item.title} — {item.robots.map((robot) => robot.toUpperCase()).join(' + ')}</option>)}
          </select>
          <p id="mission-compatibility" className="mt-2 text-sm text-muted">Seules les missions du secteur sélectionné sont proposées. Changer de secteur réinitialise la carte et le journal.</p>
        </div>
      </div>

      {urlWarning && <div role="alert" className="mx-4 mt-5 border-l-4 border-error bg-night p-4 text-sm text-error sm:mx-6">La mission demandée dans l’URL n’est pas compatible avec ce secteur. Elle a été retirée ; sélectionnez une mission proposée pour continuer.</div>}
      {!mission && <div className="m-4 border border-dashed border-line bg-night p-8 text-center sm:m-6"><h3 className="font-display text-xl font-bold text-paper">Aucune mission sélectionnée</h3><p className="mx-auto mt-2 max-w-lg text-sm text-muted">La carte, le journal et le rapport resteront vides jusqu’au choix d’une combinaison cohérente.</p></div>}

      {mission && (
        <>
          <div className="grid xl:grid-cols-5">
            <div className="border-b border-line p-4 sm:p-6 xl:col-span-3 xl:border-b-0 xl:border-r">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div><p className="tech-label text-accent">{sectors[sector].label} / {mission.robots.map((robot) => robot.toUpperCase()).join(' + ')}</p><h3 className="mt-2 font-display text-2xl font-bold text-paper">{mission.title}</h3></div>
                <span className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">Carte SVG fictive</span>
              </div>
              <p className="mb-5 max-w-2xl text-sm leading-relaxed text-muted"><strong className="text-paper">Consigne :</strong> {mission.command}</p>
              <svg viewBox="0 0 760 320" className="h-auto w-full border border-subtle bg-night" role="img" aria-labelledby="sim-map-title sim-map-desc">
                <title id="sim-map-title">{mission.title} — carte de simulation</title>
                <desc id="sim-map-desc">Secteur {sectors[sector].label}. Robots {mission.robots.join(', ')}. {mission.paths.map((path) => path.label).join(' ; ')}. Obstacles : {mission.obstacles.map((item) => item.label).join(', ')}. Zones : {mission.zones.map((item) => item.label).join(', ')}. Étape {step + 1} sur 5 : {missionSteps[step]}.</desc>
                <defs>
                  <pattern id="sim-zone-pattern" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="#666B62" strokeWidth="2" /></pattern>
                  <pattern id="sim-obstacle-pattern" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#343832" strokeWidth="1" /></pattern>
                </defs>
                {[80, 160, 240, 320, 400, 480, 560, 640].map((x) => <path key={'x' + x} d={'M' + x + ' 0V320'} stroke="#242720" />)}
                {[80, 160, 240].map((y) => <path key={'y' + y} d={'M0 ' + y + 'H760'} stroke="#242720" />)}
                {mission.zones.map((zone) => <g key={zone.label}><rect x={zone.x} y={zone.y} width={zone.width} height={zone.height} fill="url(#sim-zone-pattern)" stroke="#B9BBB2" strokeDasharray="5 4" /><text x={zone.x + 7} y={zone.y + 18} fill="#F2EFE6" fontSize="11" fontFamily="monospace">{zone.label}</text></g>)}
                {mission.obstacles.map((obstacle) => <g key={obstacle.label}><rect x={obstacle.x} y={obstacle.y} width={obstacle.width} height={obstacle.height} fill="url(#sim-obstacle-pattern)" stroke="#B9BBB2" /><path d={'M' + obstacle.x + ' ' + obstacle.y + 'L' + (obstacle.x + obstacle.width) + ' ' + (obstacle.y + obstacle.height) + 'M' + (obstacle.x + obstacle.width) + ' ' + obstacle.y + 'L' + obstacle.x + ' ' + (obstacle.y + obstacle.height)} stroke="#666B62" /><text x={obstacle.x + 6} y={obstacle.y + 18} fill="#F2EFE6" fontSize="11" fontFamily="monospace">{obstacle.label}</text></g>)}
                {mission.paths.map((path, index) => {
                  const point = pointOnPath(path, started ? progress : 0);
                  return <g key={path.robot}>
                    <path d={getPathCurve(path).d} fill="none" stroke={index === 0 ? '#FFD21F' : '#B9BBB2'} strokeWidth="2" strokeDasharray="7 6" />
                    <g style={{ transform: 'translate(' + point.x + 'px,' + point.y + 'px)', transition: reduced ? 'none' : playing ? 'transform 1.4s linear' : 'transform 240ms ease-out' }}><RobotMarker product={path.robot} x={0} y={0} /></g>
                  </g>;
                })}
                <text x="14" y="308" fill="#B9BBB2" fontSize="10" fontFamily="monospace">── TRAJECTOIRE 1   ┅ TRAJECTOIRE 2   ▨ ZONE / OBSTACLE</text>
              </svg>
              <details className="mt-4 border border-subtle p-4">
                <summary className="min-h-11 cursor-pointer font-mono text-xs font-bold uppercase tracking-wider text-paper">Alternative textuelle de la carte</summary>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{mission.paths.map((path) => <li key={path.robot}>{path.label}</li>)}<li>Obstacles : {mission.obstacles.map((item) => item.label).join(', ')}.</li><li>Zones délimitées : {mission.zones.map((item) => item.label).join(', ')}.</li></ul>
              </details>
            </div>

            <div className="p-4 sm:p-6 xl:col-span-2">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-paper">Déroulement de la mission</h3>
                <span className="font-mono text-xs text-accent" aria-live="polite">Étape {step + 1} sur 5</span>
              </div>
              <ol className="mt-4 space-y-1">
                {missionSteps.map((label, index) => <li key={label} aria-current={index === step && started ? 'step' : undefined} className={'flex min-h-11 items-center gap-3 border-l-2 px-3 py-2 text-sm ' + (index === step && started ? 'border-accent bg-elevated text-paper' : index < step && started ? 'border-line text-muted' : 'border-subtle text-muted')}><span className="font-mono text-xs">0{index + 1}</span>{label}</li>)}
              </ol>
              <div className="mt-5 flex flex-wrap gap-2" aria-label="Contrôles de la simulation">
                {!started ? <button type="button" className="btn-primary" onClick={start}>{reduced ? 'Afficher l’état final' : 'Lancer la simulation'}</button> : <button type="button" className="btn-primary" onClick={togglePlayback}>{reduced ? 'Réafficher le résultat' : playing ? 'Pause' : step === 4 ? 'Rejouer' : 'Reprendre'}</button>}
                <button type="button" className="btn-secondary" onClick={replay}>Replay</button>
                <button type="button" className="btn-secondary" onClick={stop} disabled={!started || step === 4 || reduced}>Arrêter</button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">{reduced ? 'Mouvement réduit : le rapport final est affiché directement, sans animation.' : '« Arrêter » interrompt uniquement cette animation. Aucun ordre n’est transmis à un équipement.'}</p>
            </div>
          </div>

          <div className="grid border-t border-line lg:grid-cols-2">
            <section className="border-b border-line p-4 sm:p-6 lg:border-b-0 lg:border-r" aria-labelledby="journal-title">
              <h3 id="journal-title" className="font-mono text-xs font-bold uppercase tracking-wider text-paper">Journal d’exécution simulé</h3>
              {journal.length === 0 ? <p className="mt-4 border border-dashed border-subtle p-4 text-sm text-muted">Le journal est vide. Lancez la simulation pour afficher les événements fictifs.</p> : <ol className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-2" aria-live="polite" aria-relevant="additions">{journal.map((entry) => <li key={entry.id} className="border-l-2 border-line pl-3 text-sm leading-relaxed text-muted"><span className="mr-2 font-mono text-[10px] text-accent">0{entry.step + 1}</span>{entry.text}</li>)}</ol>}
            </section>
            <section className="p-4 sm:p-6" aria-labelledby="report-title">
              <h3 id="report-title" className="font-mono text-xs font-bold uppercase tracking-wider text-paper">Rapport final et validation humaine</h3>
              {step < 4 || !started ? <p className="mt-4 border border-dashed border-subtle p-4 text-sm text-muted">Le rapport apparaîtra à l’étape 5. Il restera lisible sans animation.</p> : <div className="mt-4 border border-line bg-night p-4"><p className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">Résultat fictif — à valider</p><p className="mt-3 text-sm leading-relaxed text-paper">{mission.report}</p><dl className="mt-4 grid grid-cols-2 gap-3 border-t border-subtle pt-4 text-xs"><div><dt className="text-muted">Robots simulés</dt><dd className="mt-1 font-mono text-paper">{mission.robots.map((robot) => robot.toUpperCase()).join(', ')}</dd></div><div><dt className="text-muted">Transmission</dt><dd className="mt-1 font-mono text-paper">Aucune</dd></div></dl>{!validated ? <button type="button" className="btn-secondary mt-5 w-full" onClick={validateReport}>Valider ce rapport fictif</button> : <p role="status" className="mt-5 border border-success p-3 text-sm text-success">✓ Rapport marqué comme validé localement. Cette action ne certifie aucune opération réelle.</p>}</div>}
              <Link href={'/flotte?modeles=' + mission.robots.join(',') + '&environnement=' + (sector === 'hopital' ? 'tertiaire' : sector === 'site-industriel' ? 'industriel' : sector)} className="text-link mt-5">Reprendre ces modèles dans le configurateur <span aria-hidden="true">→</span></Link>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
