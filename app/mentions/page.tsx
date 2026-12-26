import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Mentions du prototype',
  description: 'Notice sur le caractère fictif du concept Robostral, les sources du modèle Navigate et l’absence de collecte de données.',
  alternates: { canonical: '/mentions' }
};

export default function LegalPage() {
  return (
    <article className="section-pad"><div className="site-container max-w-5xl"><p className="tech-label text-accent">Notice / Mentions du prototype</p><h1 className="mt-5 font-display text-4xl font-bold leading-tight text-paper sm:text-6xl">Un concept démonstratif.<br />Des limites explicites.</h1>
      <div className="mt-12 space-y-10 text-muted">
        <section className="border-l-2 border-accent bg-surface p-6 sm:p-8" aria-labelledby="fiction-title"><h2 id="fiction-title" className="font-display text-2xl font-bold text-paper">Caractère fictif</h2><p className="mt-4 leading-relaxed">Robostral H1, R1 et Air sont fictifs. Les missions, visuels, fonctions de flotte et de sécurité, simulations, caractéristiques, tarifs et disponibilités sont des éléments de démonstration. Ce prototype ne commercialise aucun produit et ne transmet aucune configuration.</p></section>
        <section aria-labelledby="navigate-title"><h2 id="navigate-title" className="font-display text-2xl font-bold text-paper">Robostral Navigate</h2><p className="mt-4 leading-relaxed">Robostral Navigate est un modèle Mistral réel, documenté dans <a className="text-link" href="https://mistral.ai/news/robostral-navigate/" target="_blank" rel="noreferrer">l’annonce officielle Mistral ↗</a>. Mistral le présente comme un modèle 8B utilisant une caméra RGB et une consigne en langage naturel. Aucune intégration effective aux robots fictifs n’est affirmée. La manipulation, l’orchestration de flotte et la supervision ne lui sont pas attribuées.</p></section>
        <section aria-labelledby="data-title"><h2 id="data-title" className="font-display text-2xl font-bold text-paper">Données et exports</h2><p className="mt-4 leading-relaxed">Les simulateurs et le configurateur fonctionnent localement dans le navigateur. Aucun robot n’est connecté. Le site ne comporte pas de backend de devis : les coordonnées saisies ne sont ni envoyées ni enregistrées par cette application. Les actions Copier et Télécharger traitent uniquement le récapitulatif affiché. L’hébergeur du site peut néanmoins traiter des journaux techniques selon ses propres mentions.</p></section>
        <section aria-labelledby="ip-title"><h2 id="ip-title" className="font-display text-2xl font-bold text-paper">Identité et propriété</h2><p className="mt-4 leading-relaxed">Les illustrations SVG H1, R1 et Air sont originales et créées pour ce prototype. Aucun logo client, témoignage, asset Mistral ou certification n’est reproduit. Mistral et Robostral Navigate appartiennent à leurs propriétaires respectifs ; cette démonstration ne revendique aucune affiliation commerciale.</p></section>
        <section aria-labelledby="contact-title"><h2 id="contact-title" className="font-display text-2xl font-bold text-paper">Éditeur et hébergeur</h2><p className="mt-4 leading-relaxed">Prototype de démonstration sans identité commerciale ni coordonnées légales fournies dans le brief. Avant toute publication réelle, l’éditeur doit ajouter ses informations légales, celles de l’hébergeur, la politique de confidentiality applicable et le domaine canonical de production.</p></section>
        <Link href="/" className="btn-secondary inline-flex">Retour à l’accueil</Link>
      </div>
    </div></article>
  );
}
