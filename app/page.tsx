import type { Metadata } from 'next';
import Link from 'next/link';
import { HomeHero } from '@/components/home-hero';
import { HomeMissionPreview } from '@/components/home-mission-preview';
import { Reveal } from '@/components/motion-primitives';
import { RobotIllustration } from '@/components/robots';
import { SectionHeading } from '@/components/section-heading';
import { productIds, products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Robostral — Trois robots. Une seule intelligence.',
  description: 'Concept fictif de flotte robotique pour la logistique et l’industrie : découvrez H1, R1 et Air, simulez une mission et composez une estimation locale.',
  alternates: { canonical: '/' }
};

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="section-pad" aria-labelledby="fleet-title">
        <div className="site-container">
          <Reveal>
            <SectionHeading index="01" eyebrow="La flotte" title="Une flotte, des rôles complémentaires." id="fleet-title">
              <p>Chaque robot occupe une place distincte dans le scénario. La coordination et la supervision sont des fonctions du concept, démontrées uniquement dans nos simulations.</p>
            </SectionHeading>
          </Reveal>
          <div className="grid border-l border-t border-subtle md:grid-cols-3">
            {productIds.map((id, index) => {
              const product = products[id];
              return (
                <Reveal key={id} delay={index * 0.08} className="h-full">
                  <article className="group flex h-full flex-col border-b border-r border-subtle bg-surface p-5 transition-colors hover:bg-eleved sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div><p className="tech-label">0{index + 1} / {product.mobility}</p><h3 className="mt-2 font-display text-2xl font-bold text-paper">{product.name}</h3></div>
                      <span className="font-mono text-xs text-accent" aria-hidden="true">↗</span>
                    </div>
                    <RobotIllustration product={id} className="my-6 w-full" />
                    <p className="font-display text-lg font-bold leading-snug text-paper">{product.tagline}</p>
                    <p className="mb-6 mt-3 flex-1 text-sm leading-relaxed text-muted">{product.description}</p>
                    <Link href={'/gamme?produit=' + id} className="text-link" aria-label={'Découvrir ' + product.name}>Découvrir {id.toUpperCase()} <span aria-hidden="true">→</span></Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-subtle bg-surface" aria-labelledby="mission-title">
        <div className="site-container">
          <Reveal>
            <SectionHeading index="02" eyebrow="Mission animée" title="De la consigne au rapport, sans perdre la main.">
              <p>Une séquence en cinq temps rend le déroulement lisible. Lancez, mettez en pause ou rejouez la démonstration ; le rapport final reste soumis à validation humaine.</p>
            </SectionHeading>
          </Reveal>
          <Reveal><HomeMissionPreview /></Reveal>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-2xl text-sm text-muted">Besoin d’un autre contexte ? Choisissez un secteur et une mission compatible dans le simulateur complet.</p>
            <Link href="/missions#simulateur" className="btn-secondary">Ouvrir le simulateur <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="navigate-title">
        <div className="site-container grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <div className="panel-elevated relative overflow-hidden p-6 sm:p-8">
              <p className="tech-label">Socle documenté / Mistral</p>
              <div className="my-10 border-y border-line py-8 text-center">
                <span className="font-display text-5xl font-bold tracking-tight text-paper sm:text-6xl">Navigate</span>
                <span className="mt-3 block font-mono text-xs uppercase tracking-[0.2em] text-accent">Caméra RGB → consigne → navigation</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10px] uppercase tracking-wider text-muted">
                <span className="border border-subtle p-3">Modèle 8B</span><span className="border border-subtle p-3">RGB seule</span><span className="border border-subtle p-3">Sans LiDAR</span>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <p className="tech-label mb-4"><span className="text-accent">03</span> / Technologie</p>
            <h2 id="navigate-title" className="font-display text-3xl font-bold leading-tight tracking-tight text-paper sm:text-4xl lg:text-5xl">Un socle de navigation réel. Un concept de flotte explicitement fictif.</h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">Mistral présente Robostral Navigate comme un modèle 8B de navigation autonome à partir d’une caméra RGB et d’une consigne en langage naturel, sans LiDAR ni capteur de profondeur.</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">La manipulation, la planification de flotte, l’orchestration et les fonctions de supervision présentées sur ce site appartiennent au concept fictif. Elles ne sont pas attribuées à Navigate.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/technologie" className="btn-primary">Explorer la technologie <span aria-hidden="true">→</span></Link>
              <a href="https://mistral.ai/news/robostral-navigate/" target="_blank" rel="noreferrer" className="btn-secondary">Lire la source Mistral ↗</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="securite" className="section-pad border-y border-subtle bg-elevated" aria-labelledby="safety-title">
        <div className="site-container">
          <Reveal><SectionHeading index="04" eyebrow="Sécurité du concept" title="La décision humaine reste centrale.">
            <p>Les mécanismes ci-dessous décrivent des écrans de prototype. Ils ne démontrent aucune certification, conformité réglementaire ou sécurité opérationnelle.</p>
          </SectionHeading></Reveal>
          <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Supervision humaine', 'Validation avant exécution et clôture du rapport par un opérateur.'],
              ['02', 'Arrêt d’urgence', 'Dans le simulateur, le bouton interrompt uniquement l’animation locale.'],
              ['03', 'Zones restreintes', 'Des exclusions visibles structurent les trajectoires fictives.'],
              ['04', 'Reprise contrôlée', 'Après interruption, la reprise est journalisée et reste simulée.']
            ].map(([number, title, text]) => (
              <article key={number} className="bg-night p-6 sm:p-7">
                <span className="font-mono text-xs text-accent">{number}</span>
                <h3 className="mt-8 font-display text-xl font-bold text-paper">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
          <Link href="/technologie#securite" className="text-link mt-8">Comprendre les principes de supervision <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="cta-title">
        <div className="site-container">
          <Reveal>
            <div className="relative overflow-hidden border-2 border-accent bg-accent px-6 py-12 text-night sm:px-10 lg:px-16 lg:py-16">
              <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest">05 / Composez votre scénario</p>
                  <h2 id="cta-title" className="mt-4 max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Quelle flotte pour votre prochaine mission ?</h2>
                </div>
                <div className="lg:col-span-4">
                  <p className="mb-6 max-w-md text-sm leading-relaxed">Choisissez les modèles, les quantités et les options. Obtain une estimation fictive à copier ou télécharger, sans envoi de données.</p>
                  <Link href="/flotte" className="inline-flex min-h-11 items-center justify-center border-2 border-night bg-night px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-paper hover:bg-elevated">Configurer ma flotte →</Link>
                </div>
              </div>
              <span className="pointer-events-none absolute -bottom-10 -right-2 font-display text-[10rem] font-bold leading-none text-night opacity-10" aria-hidden="true">R/</span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
