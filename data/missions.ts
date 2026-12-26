import type { ProductId } from './products';

export const sectorIds = ['entrepot', 'industrie', 'hopital', 'site-industriel'] as const;
export type SectorId = (typeof sectorIds)[number];
export type Point = { x: number; y: number };
export type MapRectangle = { x: number; y: number; width: number; height: number; label: string };
export type MissionPath = { robot: ProductId; from: Point; to: Point; label: string };

export type Sector = { id: SectorId; label: string; shortLabel: string; description: string };
export type Mission = {
  id: string;
  sectorId: SectorId;
  title: string;
  command: string;
  description: string;
  robots: ProductId[];
  logs: [string, string, string, string, string];
  paths: MissionPath[];
  obstacles: MapRectangle[];
  zones: MapRectangle[];
  report: string;
};

export const sectors: Record<SectorId, Sector> = {
  entrepot: { id: 'entrepot', label: 'Entrepôt', shortLabel: 'Logistique', description: 'Quais, racks et flux de colis.' },
  industrie: { id: 'industrie', label: 'Industrie', shortLabel: 'Production', description: 'Lignes, zones techniques et opérateurs.' },
  hopital: { id: 'hopital', label: 'Hôpital', shortLabel: 'Tertiaire', description: 'Services, couloirs et locaux techniques.' },
  'site-industriel': { id: 'site-industriel', label: 'Site industriel', shortLabel: 'Infrastructure', description: 'Périmètre, équipements et zones étendues.' }
};

function makeLogs(command: string, robots: string): [string, string, string, string, string] {
  return [
    'Consigne reçue : ' + command,
    'Perception simulée de l’environnement, des personnes et des obstacles.',
    'Planification fictive des trajectoires pour ' + robots + ' ; zones de sécurité appliquées.',
    'Exécution coordonnée simulée par ' + robots + '.',
    'Rapport fictif généré. Validation humaine requise avant toute clôture.'
  ];
}

const warehouseObstacles: MapRectangle[] = [
  { x: 235, y: 82, width: 72, height: 52, label: 'Rack A' },
  { x: 390, y: 182, width: 82, height: 48, label: 'Chariot immobile' }
];
const warehouseZone: MapRectangle[] = [{ x: 606, y: 74, width: 108, height: 172, label: 'Zone opérateur' }];

export const missions: Mission[] = [
  {
    id: 'entrepot-preparation', sectorId: 'entrepot', title: 'Préparer une commande',
    command: 'Transférer les colis du quai B vers la zone de préparation.',
    description: 'R1 achemine le chariot pendant que H1 prend en charge les colis légers dans le scénario fictif.',
    robots: ['r1', 'h1'], logs: makeLogs('préparer la commande du quai B', 'R1 et H1'),
    paths: [
      { robot: 'r1', from: { x: 74, y: 158 }, to: { x: 548, y: 158 }, label: 'R1 — du quai B à la préparation' },
      { robot: 'h1', from: { x: 112, y: 242 }, to: { x: 548, y: 242 }, label: 'H1 — du stockage aux colis' }
    ],
    obstacles: warehouseObstacles, zones: warehouseZone,
    report: 'Commande simulée préparée. Les deux trajectoires ont été journalisées ; un opérateur doit valider le rapport.'
  },
  {
    id: 'entrepot-inventaire', sectorId: 'entrepot', title: 'Inventorier les racks',
    command: 'Relever visuellement les emplacements A à F et signaler les anomalies.',
    description: 'Air survole les racks pour le relevé visuel fictif ; R1 reste affecté au transport au sol.',
    robots: ['air', 'r1'], logs: makeLogs('inventorier les racks A à F', 'Air et R1'),
    paths: [
      { robot: 'air', from: { x: 82, y: 62 }, to: { x: 610, y: 62 }, label: 'Air — survol des racks A à F' },
      { robot: 'r1', from: { x: 82, y: 246 }, to: { x: 520, y: 246 }, label: 'R1 — navette de consignation' }
    ],
    obstacles: warehouseObstacles, zones: warehouseZone,
    report: 'Relevé visuel fictif consolidé. Deux emplacements sont marqués “à vérifier” par un opérateur.'
  },
  {
    id: 'industrie-appro', sectorId: 'industrie', title: 'Approvisionner une zone technique',
    command: 'Livrer les composants à la cellule 4 sans traverser la zone opérateur.',
    description: 'R1 assure la navette de composants et H1 realise le dernier geste d’assistance dans le concept.',
    robots: ['r1', 'h1'], logs: makeLogs('approvisionner la cellule 4', 'R1 et H1'),
    paths: [
      { robot: 'r1', from: { x: 70, y: 238 }, to: { x: 580, y: 238 }, label: 'R1 — du magasin à la cellule 4' },
      { robot: 'h1', from: { x: 130, y: 138 }, to: { x: 580, y: 138 }, label: 'H1 — de la zone tampon au poste' }
    ],
    obstacles: [{ x: 294, y: 172, width: 96, height: 42, label: 'Zone de maintenance' }],
    zones: [{ x: 370, y: 56, width: 112, height: 66, label: 'Zone opérateur' }],
    report: 'Approvisionnement simulé terminé. La traversée de la zone opérateur a été évitée dans le scénario.'
  },
  {
    id: 'industrie-assistance', sectorId: 'industrie', title: 'Assister un opérateur',
    command: 'Apporter une pièce à l’opérateur et relever l’état visuel du poste.',
    description: 'H1 intervient à hauteur de poste tandis qu’Air observe la zone dans cette démonstration fictive.',
    robots: ['h1', 'air'], logs: makeLogs('assister le poste opérateur 7', 'H1 et Air'),
    paths: [
      { robot: 'h1', from: { x: 86, y: 230 }, to: { x: 540, y: 230 }, label: 'H1 — du vestiaire technique au poste 7' },
      { robot: 'air', from: { x: 100, y: 64 }, to: { x: 580, y: 64 }, label: 'Air — observation du poste 7' }
    ],
    obstacles: [{ x: 268, y: 152, width: 86, height: 48, label: 'Machine en cycle' }],
    zones: [{ x: 564, y: 174, width: 142, height: 92, label: 'Poste opérateur' }],
    report: 'Assistance simulée documentée. Le poste reste sous la responsabilité de l’opérateur humain.'
  },
  {
    id: 'hopital-distribution', sectorId: 'hopital', title: 'Distribuer en service',
    command: 'Livrer les consommables au service nord par le couloir sécurisé.',
    description: 'R1 transporte les consommables ; H1 assure une remise de proximité simulée, sans mission clinique.',
    robots: ['r1', 'h1'], logs: makeLogs('livrer les consommables au service nord', 'R1 et H1'),
    paths: [
      { robot: 'r1', from: { x: 74, y: 236 }, to: { x: 570, y: 236 }, label: 'R1 — de la logistique au service nord' },
      { robot: 'h1', from: { x: 120, y: 138 }, to: { x: 570, y: 138 }, label: 'H1 — du sas au point de remise' }
    ],
    obstacles: [{ x: 300, y: 172, width: 84, height: 42, label: 'Passage temporairement occupé' }],
    zones: [{ x: 540, y: 54, width: 160, height: 66, label: 'Zone à accès validé' }],
    report: 'Distribution fictive terminée. Aucune donnée patient n’est utilisée ou représentée.'
  },
  {
    id: 'hopital-inspection', sectorId: 'hopital', title: 'Inspecter les locaux techniques',
    command: 'Observer les équipements techniques sans entrer dans les zones de soin.',
    description: 'Air inspecte visuellement les locaux techniques ; R1 délimite une navette de matériel hors zones de soin.',
    robots: ['air', 'r1'], logs: makeLogs('inspecter les locaux techniques hors zone de soin', 'Air et R1'),
    paths: [
      { robot: 'air', from: { x: 80, y: 64 }, to: { x: 570, y: 64 }, label: 'Air — locaux techniques uniquement' },
      { robot: 'r1', from: { x: 80, y: 244 }, to: { x: 500, y: 244 }, label: 'R1 — couloir logistique' }
    ],
    obstacles: [{ x: 280, y: 104, width: 100, height: 54, label: 'Local technique' }],
    zones: [{ x: 410, y: 168, width: 290, height: 54, label: 'Zone de soin exclue' }],
    report: 'Inspection visuelle fictive terminée. Les zones de soin sont restées exclues du scénario.'
  },
  {
    id: 'site-controle', sectorId: 'site-industriel', title: 'Contrôler le périmètre',
    command: 'Inspecter le périmètre est et signaler toute anomalie visuelle.',
    description: 'Air réalise le survol fictif pendant que R1 transporte le matériel de contrôle au sol.',
    robots: ['air', 'r1'], logs: makeLogs('contrôler le périmètre est', 'Air et R1'),
    paths: [
      { robot: 'air', from: { x: 76, y: 66 }, to: { x: 646, y: 66 }, label: 'Air — périmètre est' },
      { robot: 'r1', from: { x: 76, y: 238 }, to: { x: 560, y: 238 }, label: 'R1 — route technique sud' }
    ],
    obstacles: [{ x: 306, y: 126, width: 96, height: 62, label: 'Installation sensible' }],
    zones: [{ x: 292, y: 112, width: 124, height: 90, label: 'Zone restreinte' }],
    report: 'Contrôle fictif consolidé. Toute anomalie doit être confirmée par une personne habilitée.'
  },
  {
    id: 'site-inventaire', sectorId: 'site-industriel', title: 'Inventorier les équipements',
    command: 'Relever les équipements extérieurs et rapprocher les observations du stock.',
    description: 'Air collecte les vues fictives et H1 assiste le rapprochement des équipements accessibles au sol.',
    robots: ['air', 'h1'], logs: makeLogs('inventorier les équipements extérieurs', 'Air et H1'),
    paths: [
      { robot: 'air', from: { x: 84, y: 62 }, to: { x: 622, y: 62 }, label: 'Air — relevé des équipements' },
      { robot: 'h1', from: { x: 84, y: 238 }, to: { x: 570, y: 238 }, label: 'H1 — rapprochement au sol' }
    ],
    obstacles: [{ x: 262, y: 130, width: 70, height: 58, label: 'Équipement E12' }, { x: 442, y: 130, width: 70, height: 58, label: 'Équipement E18' }],
    zones: [{ x: 604, y: 126, width: 108, height: 122, label: 'Zone de validation' }],
    report: 'Inventaire fictif préparé. Le rapprochement final reste soumis à validation humaine.'
  }
];

export const missionSteps = [
  'Réception de la consigne',
  'Perception de l’environnement',
  'Planification',
  'Exécution coordonnée',
  'Rapport et validation humaine'
] as const;

export function isSectorId(value: string | null): value is SectorId {
  return value !== null && sectorIds.includes(value as SectorId);
}

export function getMission(id: string | null) {
  return missions.find((mission) => mission.id === id);
}

export function missionsForSector(sectorId: SectorId) {
  return missions.filter((mission) => mission.sectorId === sectorId);
}

export function isMissionCompatible(missionId: string, sectorId: SectorId) {
  return getMission(missionId)?.sectorId === sectorId;
}
