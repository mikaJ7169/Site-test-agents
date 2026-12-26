export const productIds = ['h1', 'r1', 'air'] as const;
export type ProductId = (typeof productIds)[number];

export type Product = {
  id: ProductId;
  name: string;
  role: string;
  tagline: string;
  description: string;
  missions: string[];
  environments: string[];
  capabilities: string[];
  supervision: string;
  mobility: string;
  specs: Array<{ label: string; value: string }>;
  missionId: string;
  sectorId: string;
};

export const products: Record<ProductId, Product> = {
  h1: {
    id: 'h1',
    name: 'Robostral H1',
    role: 'Humanoïde polyvalent',
    tagline: 'L’assistance au plus près des opérateurs.',
    description: 'H1 est le concept humanoïde de la gamme. Il prend en charge la manutention légère et les gestes de proximité, tandis que R1 et Air sécurisent les flux et l’information dans le scénario de démonstration.',
    missions: ['Manutention légère', 'Transport de colis', 'Assistance des opérateurs', 'Livraison interne'],
    environments: ['Entrepôts', 'Lignes de production', 'Bâtiments tertiaires'],
    capabilities: ['Saisie de colis légers fictive', 'Déplacement bipède', 'Interaction à hauteur opérateur'],
    supervision: 'Validation rapprochée et arrêt à portée opérateur dans le concept.',
    mobility: 'Bipède',
    specs: [
      { label: 'Charge utile', value: '15 kg — fictif' },
      { label: 'Autonomie', value: '8 h — fictif' },
      { label: 'Mobilité', value: 'Bipède' }
    ],
    missionId: 'industrie-assistance',
    sectorId: 'industrie'
  },
  r1: {
    id: 'r1',
    name: 'Robostral R1',
    role: 'Roulant logistique',
    tagline: 'Les flux au sol, sans rupture de charge.',
    description: 'R1 est le concept roulant dédié aux chariots et aux livraisons récurrentes. Il relie les quais, les zones de stockage et les services dans une trajectoire supervisée du prototype.',
    missions: ['Transport de chariots', 'Livraisons internes', 'Logistique des bâtiments', 'Approvisionnement de zones'],
    environments: ['Quais et entrepôts', 'Couloirs techniques', 'Campus et hôpitaux'],
    capabilities: ['Traction de chariot fictive', 'Navigation roulante', 'Livraisons planifiées'],
    supervision: 'Trajectoire validée, zones d’exclusion et reprise contrôlée fictives.',
    mobility: 'Roues',
    specs: [
      { label: 'Charge tractée', value: '250 kg — fictif' },
      { label: 'Autonomie', value: '12 h — fictif' },
      { label: 'Mobilité', value: 'Roues' }
    ],
    missionId: 'entrepot-preparation',
    sectorId: 'entrepot'
  },
  air: {
    id: 'air',
    name: 'Robostral Air',
    role: 'Drone d’inspection',
    tagline: 'Une lecture aérienne des installations.',
    description: 'Air est le concept volant consacré à l’observation. Inspection, inventaire visuel et surveillance complètent les interventions au sol sans se substituer à la validation humaine.',
    missions: ['Inspection visuelle', 'Inventaire visuel', 'Surveillance de site', 'Relevé de zones hautes'],
    environments: ['Sites industriels', 'Toitures techniques', 'Infrastructures'],
    capabilities: ['Capture visuelle fictive', 'Vol autonome simulé', 'Survol de zones délimitées'],
    supervision: 'Plan de vol validé et zone aérienne restreinte dans le concept.',
    mobility: 'Vol',
    specs: [
      { label: 'Endurance', value: '35 min — fictif' },
      { label: 'Altitude maximale', value: '80 m — fictif' },
      { label: 'Mobilité', value: 'Vol stationnaire' }
    ],
    missionId: 'site-controle',
    sectorId: 'site-industriel'
  }
};

export function isProductId(value: string | null): value is ProductId {
  return value !== null && productIds.includes(value as ProductId);
}
