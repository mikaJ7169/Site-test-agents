import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/motion-primitives';
import { SectionHeading } from '@/components/section-heading';
import { TechnologyFlow } from '@/components/technology-flow';

export const metadata: Metadata = {
  title: 'Technologie et sécurité',
  description: 'Explorez la chaîne consigne-navigation-rapport, le modèle réel Robostral Navigate et les fonctions de supervision fictives du concept Robostral.',
  alternates: { canonical: '/technologie' },
  openGraph: { title: 'Technologie Robostral — Navigate et supervision', description: 'Un socle de navigation documenté, un concept de flotte explicitement fictif.', url: '/technologie' }
};

const safetyPrinciples = [
  { number: '01', title: 'Supervision humaine', text: 'Un opérateur reste associé à la définition de la mission, à son exécution simulée et à la clôture du rapport.', control: 'Validation explicite du rapport dans le simulateur.' },
  { number: '02', title: 'Arrêt d’urgence', text: 'Le principe de concept prévoit une interruption immédiatement accessible depuis l’écran de mission.', control: 'Dans ce prototype, « Arrêter » interrompt seulement l’animation locale.' },
  { number: '03', title: 'Zones restreintes', text: 'Des zones d’exclusion et des obstacles sont représentés par des motifs et des libellés, pas par la couleur seule.', control: 'Alternative textuelle et journal décrivent chaque zone de la carte.' },
  { number: '04', title: 'Missions critiques', text: 'Le concept soumettrait les opérations sensibles à une validation préalable et à des habilitations humaines.', control: 'Aucune habilitation réelle n’est vérifiée ou simulée comme acquise.' },
  { number: '05', title: 'Reprise après incident', text: 'Après une interruption, le scénario prévoit un diagnostic, une nouvelle validation puis une reprise contrôlée.', control: 'Le journal conserve localement la mention d’interruption et de reprise.' }
];

export default function TechnologyPage() {
  return (
    <>
      <section className="border-b border-subtle pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="site-container"><p className="tech-label mb-5"><span className="text-accent">03</span> / Technologie / Sources et concept</p><div className="grid gap-6 lg:grid-cols-12 lg:items-end"><h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-paper sm:text-6xl lg:col-span-8">De la consigne au rapport.<br /><span className="text-accent">Sans boîte noire.</span></h1><p className="max-w-xl leading-relaxed text-muted lg:col-span-4">Distinguez le modèle de navigation réel présenté par Mistral des robots, de l’orchestration et des interfaces imaginés pour cette démonstration.</p></div></div>
      </section>

      <section className="section-pad" aria-labelledby="flow-title">
        <div className="site-container">
          <Reveal><SectionHeading index="01" eyebrow="Architecture du concept" title="Chaque transformation est identifiable." id="flow-title"><p>Explorez les sept maillons de la chaîne. Les mentions « documenté » et « fictif » indiquent le statut de chaque fonction.</p></SectionHeading></Reveal>
          <TechnologyFlow />
        </div>
      </section>

      <section className="section-pad border-y border-subtle bg-surface" aria-labelledby="navigate-fact-title">
        <div className="site-container grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7"><p className="tech-label text-accent">Fait documenté / source primaire</p><h2 id="navigate-fact-title" className="mt-4 font-display text-3xl font-bold leading-tight text-paper sm:text-4xl">Robostral Navigate est un modèle Mistral réel.</h2><p className="mt-6 max-w-2xl leading-relaxed text-muted">Mistral le présente comme un modèle 8B de navigation autonome utilisant une seule caméra RGB et une consigne en langage naturel, sans LiDAR ni capteur de profondeur. L’annonce indique un entraînement en simulation, des essais sur plusieurs morphologies et 76,6 % de réussite sur R2R-CE validation unseen.</p><a href="https://mistral.ai/news/robostral-navigate/" target="_blank" rel="noreferrer" className="text-link mt-6">Consulter l’annonce officielle Mistral ↗</a></Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}><aside className="border-2 border-accent bg-night p-6 sm:p-8" aria-labelledby="navigate-limit-title"><p className="font-mono text-xs font-bold uppercase tracking-widest text-accent">Limite essentielle</p><h3 id="navigate-limit-title" className="mt-4 font-display text-2xl font-bold text-paper">Navigate ne fait pas toute la flotte.</h3><p className="mt-4 text-sm leading-relaxed text-muted">La manipulation, la planification de flotte, l’orchestration, la supervision et les fonctions de sécurité du site sont des éléments du concept fictif. Aucune intégration effective aux robots H1, R1 et Air n’est affirmée.</p></aside></Reveal>
        </div>
      </section>

      <section id="securite" className="section-pad" aria-labelledby="security-title">
        <div className="site-container">
          <Reveal><SectionHeading index="02" eyebrow="Sécurité" title="La décision humaine reste centrale." id="security-title"><p>Ces principes décrivent le prototype. Ils ne démontrent aucune certification, conformité réglementaire ou sécurité opérationnelle.</p></SectionHeading></Reveal>
          <div className="border-l border-t border-subtle">{safetyPrinciples.map((principle) => <article key={principle.number} className="grid gap-4 border-b border-r border-subtle bg-surface p-5 sm:p-7 lg:grid-cols-12 lg:items-start"><span className="font-mono text-xs text-accent lg:col-span-1">{principle.number}</span><h3 className="font-display text-xl font-bold text-paper lg:col-span-3">{principle.title}</h3><p className="text-sm leading-relaxed text-muted lg:col-span-4">{principle.text}</p><p className="border-l-2 border-line pl-4 font-mono text-xs leading-relaxed text-paper lg:col-span-4">{principle.control}</p></article>)}</div>
          <div className="mt-8 flex flex-col gap-4 border border-line bg-elevated p-5 sm:flex-row sm:items-center sm:justify-between"><p className="max-w-3xl text-sm leading-relaxed text-muted">Pour voir ces principes dans un scénario, ouvrez le simulateur et utilisez ses contrôles Lecture, Pause, Replay et Arrêter.</p><Link href="/missions#simulateur" className="btn-secondary shrink-0">Ouvrir le simulateur →</Link></div>
        </div>
      </section>
    </>
  );
}
