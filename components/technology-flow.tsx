'use client';

import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

const flowSteps = [
  { title: 'Consigne', label: 'Entrée', text: 'Une instruction en langage naturel définit l’objectif de démonstration.', status: 'Interface du concept' },
  { title: 'Compréhension', label: 'Interprétation', text: 'Le prototype reformule la consigne en objectif et contraintes de mission.', status: 'Fonction fictive' },
  { title: 'Navigate', label: 'Navigation RGB', text: 'Le modèle réel de Mistral navigate à partir d’une caméra RGB et d’une consigne.', status: 'Capacité documentée' },
  { title: 'Planification flotte', label: 'Coordination', text: 'Le concept attribue des rôles et des trajectoires à H1, R1 et Air.', status: 'Fonction fictive' },
  { title: 'Exécution', label: 'Mission', text: 'Les mouvements sont simulés localement, jamais envoyés à des machines.', status: 'Simulation fictive' },
  { title: 'Supervision', label: 'Contrôle', text: 'L’opérateur peut interrompre l’animation et examiner les zones restreintes.', status: 'Interface fictive' },
  { title: 'Rapport', label: 'Validation', text: 'Le rapport final reste à valider par une personne avant clôture du scénario.', status: 'Validation humaine' }
] as const;

const layers = [
  {
    id: 'perception', label: 'Perception', title: 'Observer avant d’agir',
    text: 'Dans le concept, la couche Perception rassemble les indices visuels nécessaires à la mission : repère au sol, obstacle, zone et position des robots.',
    facts: ['Entrée documentée de Navigate : une caméra RGB.', 'Aucune donnée de profondeur ou LiDAR n’est nécessaire au modèle présenté par Mistral.', 'La détection d’obstacles affichée dans nos cartes est une visualisation fictive.']
  },
  {
    id: 'navigation', label: 'Navigation', title: 'Le socle réel de Mistral',
    text: 'Robostral Navigate est un modèle 8B présenté par Mistral pour la navigation autonome à partir d’une caméra RGB et d’une consigne en langage naturel.',
    facts: ['Mistral annonce 76,6 % de réussite sur R2R-CE validation unseen.', 'Le modèle est entraîné en simulation et testé sur des robots roulants, à jambes et volants.', 'Cette page ne revendique aucune intégration effective de Navigate aux robots fictifs H1, R1 et Air.']
  },
  {
    id: 'flotte', label: 'Flotte', title: 'Coordonner est un choix de concept',
    text: 'La planification de flotte, l’attribution des missions et les trajectoires coordonnées sont imaginées pour rendre la promesse commerciale tangible.',
    facts: ['H1, R1 et Air sont des produits fictifs.', 'L’orchestration n’est pas une capacité documentée de Navigate.', 'Le simulateur calcule uniquement des animations et un journal dans le navigateur.']
  },
  {
    id: 'supervision', label: 'Supervision', title: 'Garder une décision humaine',
    text: 'La couche Supervision rend les points de contrôle visibles : consigne, zones, interruption, journal et validation du rapport.',
    facts: ['Les boutons agissent uniquement sur la démonstration locale.', 'Aucun mécanisme présenté ici ne constitue une certification.', 'Aucune télémétrie, image ou configuration n’est transmise à un serveur.']
  }
] as const;

type LayerId = (typeof layers)[number]['id'];

export function TechnologyFlow() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [activeLayer, setActiveLayer] = useState<LayerId>('perception');

  useEffect(() => {
    if (!playing || reduced) return;
    const timer = window.setTimeout(() => {
      const following = Math.min(activeStep + 1, flowSteps.length - 1);
      setActiveStep(following);
      if (following === flowSteps.length - 1) setPlaying(false);
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [activeStep, playing, reduced]);

  function playPause() {
    if (reduced) {
      setActiveStep(flowSteps.length - 1);
      setPlaying(false);
      return;
    }
    if (activeStep === flowSteps.length - 1) {
      setActiveStep(0);
      setPlaying(true);
    } else {
      setPlaying((value) => !value);
    }
  }

  function replay() {
    setActiveStep(reduced ? flowSteps.length - 1 : 0);
    setPlaying(!reduced);
  }

  function selectLayer(id: LayerId, focus = false) {
    setActiveLayer(id);
    if (focus) tabRefs.current[layers.findIndex((layer) => layer.id === id)]?.focus();
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % layers.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + layers.length) % layers.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = layers.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    selectLayer(layers[nextIndex].id, true);
  }

  const layer = layers.find((item) => item.id === activeLayer) ?? layers[0];

  return (
    <div ref={containerRef}>
      <div className="border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
          <div><p className="font-mono text-xs font-bold uppercase tracking-wider text-paper">Chaîne de bout en bout</p><p className="mt-1 text-xs text-muted">Lecture facultative — le défilement fait aussi progresser le repère.</p></div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-quiet" onClick={playPause}>{playing ? 'Pause' : activeStep === flowSteps.length - 1 ? 'Rejouer' : 'Lecture'}</button>
            <button type="button" className="btn-quiet" onClick={replay}>Replay</button>
          </div>
        </div>
        <div className="p-4 sm:p-6">
          <svg viewBox="0 0 1120 100" className="h-20 w-full" role="img" aria-labelledby="flow-svg-title flow-svg-desc">
            <title id="flow-svg-title">Flux d’information de la consigne au rapport</title>
            <desc id="flow-svg-desc">Sept étapes reliées : {flowSteps.map((step) => step.title).join(', ')}. Étape active {activeStep + 1} : {flowSteps[activeStep].title}.</desc>
            <path d="M40 50H1080" stroke="#343832" strokeWidth="4" />
            <motion.path d="M40 50H1080" stroke="#FFD21F" strokeWidth="4" style={{ pathLength: reduced ? 1 : scrollYProgress }} />
            {flowSteps.map((step, index) => <g key={step.title}><circle cx={40 + index * (1040 / 6)} cy="50" r="12" fill={index <= activeStep ? '#FFD21F' : '#151714'} stroke={index === activeStep ? '#F2EFE6' : '#666B62'} strokeWidth="2" /><text x={40 + index * (1040 / 6)} y="82" textAnchor="middle" fill="#B9BBB2" fontSize="12" fontFamily="monospace">{String(index + 1).padStart(2, '0')}</text></g>)}
            <motion.g initial={false} animate={{ x: activeStep * (1040 / 6) }} transition={{ duration: reduced ? 0 : 0.48 }}><circle cx="40" cy="50" r="5" fill="#0C0D0C" /></motion.g>
          </svg>
          <ol className="mt-2 grid border-l border-t border-subtle sm:grid-cols-2 lg:grid-cols-7">
            {flowSteps.map((step, index) => (
              <li key={step.title} className={'min-w-0 border-b border-r border-subtle p-4 transition-colors ' + (index === activeStep ? 'bg-elevated' : 'bg-night')} aria-current={index === activeStep ? 'step' : undefined}>
                <span className={'font-mono text-[10px] font-bold uppercase tracking-wider ' + (index === activeStep ? 'text-accent' : 'text-muted')}>{step.label}</span>
                <h3 className="mt-3 font-display text-base font-bold leading-snug text-paper">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{step.text}</p>
                <span className="mt-4 block font-mono text-[9px] uppercase leading-relaxed tracking-wider text-muted">{step.status}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted" aria-live="polite">Étape {activeStep + 1} sur {flowSteps.length} : {flowSteps[activeStep].title}. Toutes les étapes restent lisibles sans animation.</p>
        </div>
      </div>

      <div className="mt-12">
        <div className="grid border border-line sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Couches techniques">
          {layers.map((item, index) => {
            const selected = item.id === activeLayer;
            return <button key={item.id} ref={(element) => { tabRefs.current[index] = element; }} id={'layer-tab-' + item.id} type="button" role="tab" aria-selected={selected} aria-controls={'layer-panel-' + item.id} tabIndex={selected ? 0 : -1} onClick={() => selectLayer(item.id)} onKeyDown={(event) => onTabKeyDown(event, index)} className={'min-h-14 border-b border-line px-4 py-4 text-left font-mono text-xs font-bold uppercase tracking-wider last:border-b-0 sm:border-r lg:border-b-0 ' + (selected ? 'bg-accent text-night' : 'bg-surface text-paper hover:bg-elevated')}>{item.label}</button>;
          })}
        </div>
        {layers.map((item) => <div key={item.id} id={'layer-panel-' + item.id} role="tabpanel" aria-labelledby={'layer-tab-' + item.id} hidden={item.id !== activeLayer} tabIndex={0} className="border-b border-l border-r border-line bg-surface p-6 focus-visible:outline-accent sm:p-8">{item.id === activeLayer && <div className="grid gap-8 lg:grid-cols-2"><div><p className="tech-label text-accent">Couche / {item.label}</p><h3 className="mt-3 font-display text-2xl font-bold text-paper sm:text-3xl">{item.title}</h3><p className="mt-4 leading-relaxed text-muted">{item.text}</p></div><ul className="space-y-3">{item.facts.map((fact) => <li key={fact} className="flex gap-3 border-l-2 border-line pl-4 text-sm leading-relaxed text-muted"><span className="text-accent" aria-hidden="true">■</span>{fact}</li>)}</ul></div>}</div>)}
        <p className="mt-3 font-mono text-[11px] text-muted">Clavier : flèches gauche/droite, Accueil et Fin pour parcourir les couches.</p>
      </div>
    </div>
  );
}
