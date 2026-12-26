import Link from 'next/link';

export const fictionNotice = 'Concept fictif créé pour une démonstration. H1, R1, Air, leurs caractéristiques, leurs prix et leurs disponibilités sont imaginaires. Robostral Navigate est un modèle Mistral réel. Ce site n’est pas une offre commerciale officielle.';

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-night">
      <div className="mx-auto grid max-w-site gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-16 lg:py-16">
        <div>
          <p className="font-display text-xl font-bold text-paper">ROBOSTRAL</p>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">Trois robots. Une seule intelligence.</p>
        </div>
        <nav aria-label="Navigation de pied de page" className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
          <Link className="footer-link" href="/gamme">Gamme</Link>
          <Link className="footer-link" href="/missions#simulateur">Simulateur</Link>
          <Link className="footer-link" href="/flotte">Configurer</Link>
          <Link className="footer-link" href="/mentions">Mentions du prototype</Link>
          <a className="footer-link" href="https://mistral.ai/news/robostral-navigate/" target="_blank" rel="noreferrer">Source Navigate ↗</a>
        </nav>
        <p className="max-w-4xl text-sm leading-relaxed text-muted md:col-span-2">{fictionNotice}</p>
        <p className="font-mono text-xs uppercase tracking-wider text-muted md:col-span-2">Prototype local — aucun robot connecté — aucune donnée transmise</p>
      </div>
    </footer>
  );
}
