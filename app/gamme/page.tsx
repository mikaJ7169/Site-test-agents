import type { Metadata } from 'next';
import Link from 'next/link';
import { ProductComparator } from '@/components/product-comparator';
import { ProductExplorer } from '@/components/product-explorer';
import { Reveal } from '@/components/motion-primitives';
import { SectionHeading } from '@/components/section-heading';
import { isProductId } from '@/data/products';

export const metadata: Metadata = {
  title: 'Gamme H1, R1 et Air',
  description: 'Comparez les rôles fictifs de Robostral H1, R1 et Air : assistance humanoïde, transport roulant et inspection aérienne dans une flotte coordonnée.',
  alternates: { canonical: '/gamme' },
  openGraph: { title: 'Gamme Robostral — H1, R1 et Air', description: 'Trois rôles complémentaires dans un concept de flotte fictif.', url: '/gamme' }
};

type Props = { searchParams: { produit?: string | string[] } };

export default function RangePage({ searchParams }: Props) {
  const raw = Array.isArray(searchParams.produit) ? searchParams.produit[0] : searchParams.produit;
  const parsed = raw ?? null;
  const valid = isProductId(parsed);
  const active = isProductId(parsed) ? parsed : 'h1';

  return (
    <>
      <section className="border-b border-subtle pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="site-container">
          <p className="tech-label mb-5"><span className="text-accent">01</span> / Gamme / Concept fictif</p>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-paper sm:text-6xl lg:col-span-8">Trois mobilités.<br />Des missions qui se complètent.</h1>
            <p className="max-w-xl leading-relaxed text-muted lg:col-span-4">H1 agit à hauteur d’opérateur, R1 fluidifie les flux au sol et Air observe les hauteurs. Explorez leurs rôles avant de composer une flotte de démonstration.</p>
          </div>
        </div>
      </section>

      <section className="section-pad" aria-label="Explorer les modèles">
        <div className="site-container">
          {!valid && raw && <p role="status" className="mb-5 border border-error bg-surface p-4 text-sm text-error">Le modèle « {raw} » n’existe pas dans ce prototype. H1 est affiché à la place.</p>}
          <ProductExplorer initialProduct={active} />
        </div>
      </section>

      <section className="section-pad border-t border-subtle bg-surface" aria-labelledby="comparator-title">
        <div className="site-container">
          <Reveal>
            <SectionHeading index="02" eyebrow="Comparateur" title="Comparer les rôles dans la flotte." id="comparator-title">
              <p>Les différences de mobilité, de mission et de supervision sont mises en avant pour éviter trois fiches interchangeables.</p>
            </SectionHeading>
          </Reveal>
          <ProductComparator />
        </div>
      </section>

      <section className="section-pad" aria-labelledby="range-cta-title">
        <div className="site-container flex flex-col gap-8 border-y border-line py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="tech-label text-accent">Prochaine étape</p>
            <h2 id="range-cta-title" className="mt-3 font-display text-2xl font-bold text-paper sm:text-3xl">Voyez ces rôles travailler dans un même scénario.</h2>
          </div>
          <div className="flex flex-col gap-3 min-[420px]:flex-row">
            <Link href="/missions#simulateur" className="btn-secondary">Voir une mission</Link>
            <Link href="/flotte" className="btn-primary">Configurer ma flotte →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
