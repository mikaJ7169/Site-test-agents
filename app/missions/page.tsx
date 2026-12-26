import type { Metadata } from 'next';
import Link from 'next/link';
import { MissionSimulator } from '@/components/mission-simulator';
import { Reveal } from '@/components/motion-primitives';
import { SectionHeading } from '@/components/section-heading';
import { getMission, isMissionCompatible, isSectorId, missions, sectors, sectorIds } from '@/data/missions';

export const metadata: Metadata = {
  title: 'Missions et simulateur',
  description: 'Choisissez un secteur et une mission compatible, puis explorez une simulation SVG fictive en cinq étapes avec journal et validation humaine.',
  alternates: { canonical: '/missions' },
  openGraph: { title: 'Simulateur de missions Robostral', description: 'Un concept de flotte coordonnée à explorer localement.', url: '/missions' }
};

type Props = { searchParams: { secteur?: string | string[]; mission?: string | string[] } };
function first(value: string | string[] | undefined) { return Array.isArray(value) ? value[0] ?? null : value ?? null; }

export default function MissionsPage({ searchParams }: Props) {
  const requestedSector = first(searchParams.secteur);
  const sector = isSectorId(requestedSector) ? requestedSector : 'entrepot';
  const requestedMission = first(searchParams.mission);
  const mission = getMission(requestedMission);
  const compatible = requestedMission ? Boolean(mission && isMissionCompatible(requestedMission, sector)) : true;

  return (
    <>
      <section className="border-b border-subtle pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="site-container">
          <p className="tech-label mb-5"><span className="text-accent">02</span> / Missions / Simulation locale</p>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end"><h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-paper sm:text-6xl lg:col-span-8">Une consigne.<br />Un scénario lisible.</h1><p className="max-w-xl leading-relaxed text-muted lg:col-span-4">Sélectionnez un environnement et une mission cohérente. Observez les rôles, les trajectoires et les points de contrôle — sans connexion à de véritables robots.</p></div>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="sectors-title">
        <div className="site-container">
          <Reveal><SectionHeading index="01" eyebrow="Secteurs" title="Quatre contextes, des combinaisons encadrées." id="sectors-title"><p>Le simulateur ne propose que les missions compatibles avec le secteur choisi. Une URL incohérente est signalée et ne lance aucune trajectoire.</p></SectionHeading></Reveal>
          <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {sectorIds.map((id, index) => <article key={id} className="bg-surface p-6"><div className="flex items-center justify-between"><span className="font-mono text-xs text-accent">0{index + 1}</span><span className="font-mono text-[10px] uppercase text-muted">{missions.filter((mission) => mission.sectorId === id).length} missions</span></div><h2 className="mt-8 font-display text-xl font-bold text-paper">{sectors[id].label}</h2><p className="mt-2 text-sm text-muted">{sectors[id].description}</p><Link href={'/missions?secteur=' + id + '#simulateur'} className="text-link mt-5">Explorer ce secteur →</Link></article>)}
          </div>
        </div>
      </section>

      <section id="simulateur" className="section-pad border-y border-subtle bg-elevated" aria-labelledby="simulator-title">
        <div className="site-container">
          <Reveal><SectionHeading index="02" eyebrow="Simulateur interactif" title="Composez, lancez, inspectez." id="simulator-title"><p>La mission suit toujours cinq étapes séquentielles : consigne, perception, planification, exécution coordonnée, puis rapport et validation humaine.</p></SectionHeading></Reveal>
          <MissionSimulator initialSector={sector} initialMission={compatible ? requestedMission : null} incompatibleMission={Boolean(requestedMission && !compatible)} />
          <noscript><p className="mt-4 border border-error p-4 text-error">Le simulateur interactif nécessite JavaScript. Les descriptions des secteurs et des missions restent consultables sur cette page.</p></noscript>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="mission-index-title">
        <div className="site-container">
          <Reveal><SectionHeading index="03" eyebrow="Index des scénarios" title="Le détail reste accessible sans animation." id="mission-index-title"><p>Chaque scénario indique les robots mobilisés et son objectif fictif. Ces contenus ne dépendent pas du simulateur.</p></SectionHeading></Reveal>
          <div className="grid gap-5 md:grid-cols-2">{missions.map((item) => <article key={item.id} className="panel p-6"><p className="tech-label text-accent">{sectors[item.sectorId].label} / {item.robots.map((robot) => robot.toUpperCase()).join(' + ')}</p><h3 className="mt-3 font-display text-xl font-bold text-paper">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p><Link href={'/missions?secteur=' + item.sectorId + '&mission=' + item.id + '#simulateur'} className="text-link mt-4">Ouvrir cette simulation →</Link></article>)}</div>
        </div>
      </section>
    </>
  );
}
