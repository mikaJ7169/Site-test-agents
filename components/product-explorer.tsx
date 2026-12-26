'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { RobotIllustration } from '@/components/robots';
import { productIds, products, type ProductId } from '@/data/products';

export function ProductExplorer({ initialProduct }: { initialProduct: ProductId }) {
  const router = useRouter();
  const [active, setActive] = useState<ProductId>(initialProduct);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const product = products[active];

  useEffect(() => setActive(initialProduct), [initialProduct]);

  function selectProduct(id: ProductId, moveFocus = false) {
    setActive(id);
    router.push('/gamme?produit=' + id, { scroll: false });
    if (moveFocus) {
      const index = productIds.indexOf(id);
      tabRefs.current[index]?.focus();
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % productIds.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + productIds.length) % productIds.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = productIds.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    selectProduct(productIds[nextIndex], true);
  }

  return (
    <div id="produit">
      <div className="grid border border-line bg-night sm:grid-cols-3" role="tablist" aria-label="Modèles de robots">
        {productIds.map((id, index) => {
          const item = products[id];
          const selected = active === id;
          return (
            <button
              key={id}
              ref={(element) => { tabRefs.current[index] = element; }}
              id={'tab-' + id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={'panel-' + id}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectProduct(id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={'relative flex min-h-20 items-center justify-between gap-4 border-b border-line px-5 py-4 text-left transition-colors last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 ' + (selected ? 'bg-accent text-night' : 'bg-surface text-paper hover:bg-elevated')}
            >
              <span>
                <span className={'block font-mono text-[10px] font-bold uppercase tracking-widest ' + (selected ? 'text-night' : 'text-muted')}>0{index + 1} / {item.mobility}</span>
                <span className="mt-1 block font-display text-lg font-bold">{item.name}</span>
              </span>
              <span aria-hidden="true" className="font-mono text-xl">{selected ? '●' : '○'}</span>
            </button>
          );
        })}
      </div>

      {productIds.map((id) => {
        const item = products[id];
        const selected = active === id;
        return (
          <div
            key={id}
            id={'panel-' + id}
            role="tabpanel"
            aria-labelledby={'tab-' + id}
            hidden={!selected}
            tabIndex={0}
            className="border-b border-l border-r border-line bg-surface focus-visible:outline-accent"
          >
            {selected && (
              <div className="grid lg:grid-cols-12">
                <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden border-b border-line bg-night p-6 grid-bg lg:col-span-5 lg:border-b-0 lg:border-r">
                  <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-widest text-muted">Planche technique / {id.toUpperCase()}</span>
                  <RobotIllustration product={id} className="w-full max-w-md" />
                  <span className="absolute bottom-4 right-4 border border-line px-2 py-1 font-mono text-[10px] uppercase text-accent">Visuel fictif</span>
                </div>
                <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
                  <p className="tech-label text-accent">{item.role}</p>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-paper sm:text-4xl">{item.tagline}</h2>
                  <p className="mt-5 max-w-2xl leading-relaxed text-muted">{item.description}</p>
                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-paper">Missions du concept</h3>
                      <ul className="mt-3 space-y-2">
                        {item.missions.map((mission) => <li key={mission} className="flex gap-3 text-sm text-muted"><span className="text-accent" aria-hidden="true">■</span>{mission}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-paper">Environnements</h3>
                      <ul className="mt-3 space-y-2">
                        {item.environments.map((environment) => <li key={environment} className="flex gap-3 text-sm text-muted"><span className="text-accent" aria-hidden="true">■</span>{environment}</li>)}
                      </ul>
                    </div>
                  </div>
                  <dl className="mt-8 grid grid-cols-3 border-l border-t border-subtle">
                    {item.specs.map((spec) => (
                      <div key={spec.label} className="border-b border-r border-subtle p-3 sm:p-4">
                        <dt className="font-mono text-[10px] uppercase leading-relaxed tracking-wider text-muted">{spec.label}</dt>
                        <dd className="mt-2 font-mono text-xs font-bold leading-relaxed text-paper sm:text-sm">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 text-xs leading-relaxed text-muted">Toutes les valeurs chiffrées de cette fiche sont imaginaires. {item.supervision}</p>
                  <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row">
                    <Link href={'/flotte?modeles=' + id} className="btn-primary">Configurer {id.toUpperCase()} <span aria-hidden="true">→</span></Link>
                    <Link href={'/missions?secteur=' + item.sectorId + '&mission=' + item.missionId + '#simulateur'} className="btn-secondary">Simuler une mission</Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
      <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted">Clavier : flèches gauche/droite pour changer de modèle, Accueil/Fin pour atteindre le premier/dernier. L’onglet actif est enregistré dans l’URL.</p>
    </div>
  );
}
