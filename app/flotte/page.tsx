import type { Metadata } from 'next';
import { FleetConfigurator } from '@/components/fleet-configurator';
import { isValidProductList, parseEnvironment, parseOptionList } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Configurer ma flotte',
  description: 'Composez une flotte fictive H1, R1 et Air, estimez son coût de démonstration et copiez ou téléchargez le récapitulatif sans envoi de données.',
  alternates: { canonical: '/flotte' },
  openGraph: { title: 'Configurateur Robostral — estimation fictive', description: 'Composez votre flotte de démonstration et exportez-la localement.', url: '/flotte' }
};

type Props = { searchParams: { modeles?: string | string[]; environnement?: string | string[]; options?: string | string[] } };
const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] ?? null : value ?? null;

export default function FleetPage({ searchParams }: Props) {
  const models = isValidProductList(first(searchParams.modeles));
  const environment = parseEnvironment(first(searchParams.environnement));
  const options = parseOptionList(first(searchParams.options));

  return (
    <>
      <section className="border-b border-subtle pb-14 pt-14 sm:pb-20 sm:pt-20"><div className="site-container"><p className="tech-label mb-5"><span className="text-accent">04</span> / Flotte / Configurateur local</p><div className="grid gap-6 lg:grid-cols-12 lg:items-end"><h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-paper sm:text-6xl lg:col-span-8">Composez votre flotte.<br /><span className="text-accent">Gardez le contrôle.</span></h1><p className="max-w-xl leading-relaxed text-muted lg:col-span-4">Choisissez les rôles, les quantités et l’environnement. Obtenez une estimation imaginaire à copier ou télécharger, sans transmission de données.</p></div></div></section>
      <section className="section-pad" aria-label="Configurateur de flotte fictive"><div className="site-container"><div className="mb-8 border-l-4 border-accent bg-surface p-5 text-sm leading-relaxed text-muted"><strong className="text-paper">Prototype sans backend.</strong> Aucun devis n’est envoyé. Les coordonnées servent uniquement à personnaliser le texte exporté dans votre navigateur.</div><FleetConfigurator initialModels={models} initialEnvironment={environment} initialOptions={options} /></div></section>
    </>
  );
}
