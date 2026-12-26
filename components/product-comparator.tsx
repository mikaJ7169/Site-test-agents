import { productIds, products } from '@/data/products';

const criteria = [
  { label: 'Mobilité', get: (id: (typeof productIds)[number]) => products[id].mobility },
  { label: 'Missions principales', get: (id: (typeof productIds)[number]) => products[id].missions.slice(0, 3).join(' · ') },
  { label: 'Environnements', get: (id: (typeof productIds)[number]) => products[id].environments.join(' · ') },
  { label: 'Apport dans la flotte', get: (id: (typeof productIds)[number]) => ({ h1: 'Geste et assistance de proximité', r1: 'Flux récurrents et charges au sol', air: 'Observation et relevé en hauteur' })[id] },
  { label: 'Supervision du concept', get: (id: (typeof productIds)[number]) => products[id].supervision }
];

export function ProductComparator() {
  return (
    <div>
      <div className="hidden overflow-x-auto border border-line md:block" tabIndex={0} role="region" aria-label="Comparateur des trois robots, tableau défilable">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Comparaison fictive des missions, environnements, capacités et supervision de H1, R1 et Air</caption>
          <thead>
            <tr className="bg-elevated">
              <th scope="col" className="w-1/5 border-b border-r border-line p-5 font-mono text-xs uppercase tracking-wider text-muted">Critère</th>
              {productIds.map((id) => <th key={id} scope="col" className="border-b border-r border-line p-5 font-display text-lg text-paper last:border-r-0">{products[id].name}<span className="mt-1 block font-mono text-[10px] font-normal uppercase tracking-wider text-accent">{products[id].role}</span></th>)}
            </tr>
          </thead>
          <tbody>
            {criteria.map((criterion) => (
              <tr key={criterion.label}>
                <th scope="row" className="border-b border-r border-subtle bg-surface p-5 align-top font-mono text-xs uppercase leading-relaxed tracking-wider text-paper">{criterion.label}</th>
                {productIds.map((id) => <td key={id} className="max-w-sm border-b border-r border-subtle p-5 align-top text-sm leading-relaxed text-muted last:border-r-0">{criterion.get(id)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-5 md:hidden">
        {criteria.map((criterion) => (
          <section key={criterion.label} className="border border-line bg-surface p-4" aria-labelledby={'criteria-' + criterion.label.replaceAll(' ', '-')}>
            <h3 id={'criteria-' + criterion.label.replaceAll(' ', '-')} className="border-b border-subtle pb-3 font-mono text-xs font-bold uppercase tracking-wider text-accent">{criterion.label}</h3>
            <dl className="divide-y divide-subtle">
              {productIds.map((id) => (
                <div key={id} className="grid gap-1 py-4 min-[420px]:grid-cols-5 min-[420px]:gap-3">
                  <dt className="font-mono text-xs font-bold text-paper min-[420px]:col-span-1">{id.toUpperCase()}</dt>
                  <dd className="text-sm leading-relaxed text-muted min-[420px]:col-span-4">{criterion.get(id)}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">Comparateur de concept — les différences décrivent des rôles fictifs, pas des performances certifiées.</p>
    </div>
  );
}
