import { productIds, type ProductId } from './products';

export const environmentIds = ['entrepot', 'industrie', 'tertiaire', 'industriel'] as const;
export type EnvironmentId = (typeof environmentIds)[number];
export const optionIds = ['supervision', 'cartographie', 'formation'] as const;
export type OptionId = (typeof optionIds)[number];

export const pricing = {
  models: {
    h1: { label: 'Robostral H1', price: 48000 },
    r1: { label: 'Robostral R1', price: 24000 },
    air: { label: 'Robostral Air', price: 16000 }
  } satisfies Record<ProductId, { label: string; price: number }>,
  environments: {
    entrepot: { label: 'Entrepôt', fee: 0 },
    industrie: { label: 'Usine / industrie', fee: 2500 },
    tertiaire: { label: 'Bâtiment tertiaire', fee: 1800 },
    industriel: { label: 'Site industriel étendu', fee: 3200 }
  } satisfies Record<EnvironmentId, { label: string; fee: number }>,
  options: {
    supervision: { label: 'Supervision avancée', price: 4900, basis: 'fleet' },
    cartographie: { label: 'Cartographie du site', price: 3500, basis: 'fleet' },
    formation: { label: 'Formation des opérateurs', price: 1200, basis: 'robot' }
  } satisfies Record<OptionId, { label: string; price: number; basis: 'fleet' | 'robot' }>
} as const;

export type EstimateConfig = {
  quantities: Partial<Record<ProductId, number>>;
  environment: EnvironmentId;
  options: OptionId[];
};

export type EstimateLine = { label: string; detail: string; amount: number };

export function calculateEstimate(config: EstimateConfig) {
  const lines: EstimateLine[] = [];
  let totalRobots = 0;

  for (const id of productIds) {
    const quantity = config.quantities[id] ?? 0;
    if (!Number.isInteger(quantity) || quantity < 0) {
      throw new Error('Quantité invalide pour ' + id);
    }
    totalRobots += quantity;
    if (quantity > 0) {
      lines.push({
        label: pricing.models[id].label,
        detail: quantity + ' × ' + pricing.models[id].price + ' € fictifs',
        amount: quantity * pricing.models[id].price
      });
    }
  }

  const environment = pricing.environments[config.environment];
  lines.push({ label: 'Adaptation — ' + environment.label, detail: 'Forfait de démonstration', amount: environment.fee });

  for (const id of config.options) {
    const option = pricing.options[id];
    const units = option.basis === 'robot' ? totalRobots : 1;
    lines.push({
      label: option.label,
      detail: option.basis === 'robot' ? units + ' robot(s) × ' + option.price + ' € fictifs' : 'Forfait flotte fictif',
      amount: units * option.price
    });
  }

  return { lines, totalRobots, total: lines.reduce((sum, line) => sum + line.amount, 0) };
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0
  }).format(value);
}
