# Robostral — concept de flotte robotique

Site vitrine français construit avec Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion et des illustrations SVG originales. La direction retenue est un poste de supervision nocturne : fonds noirs, texte blanc cassé, accent jaune, typographies système et grille technique.

## Lancer le projet

Prérequis : Node.js 20 et npm.

```bash
npm install
npm run dev
```

Le serveur de développement écoute uniquement sur `127.0.0.1:3000`.

```bash
npm run lint       # ESLint Next.js
npm run typecheck  # TypeScript sans émission
npm test           # tests unitaires node:test via tsx
npm run build      # build de production
npm start          # serveur de production sur 127.0.0.1
```

Aucun lockfile n’est versionné dans l’état initial ; la CI utilise donc `npm install`. Après une installation locale, il est recommandé de versionner le lockfile généré puis de passer la CI à `npm ci`.

## Pages et interactions

- `/` : hero SVG, présentation de la flotte, mission animée, technologie, sécurité et appels à l’action.
- `/gamme?produit=h1|r1|air` : onglets produits accessibles, URL synchronisée et comparateur.
- `/missions?secteur=entrepot&mission=preparer-commande#simulateur` : secteurs compatibles, carte SVG, stepper en cinq étapes, journal, lecture/pause/replay et rapport à valider.
- `/technologie` : chaîne animée de la consigne au rapport, couches techniques accessibles et sécurité à `#securite`.
- `/flotte` : modèles, quantités, environnement, options, validation et estimation centralisée dans `data/pricing.ts`.
- `/mentions` : notice du prototype, sources et limites.

Le configurateur n’a aucun backend. Il ne simule pas un envoi : il valide les champs puis permet de copier ou télécharger un récapitulatif texte localement. Les coordonnées saisies restent dans le navigateur et servent uniquement à cet export.

## Caractère fictif et sources

H1, R1, Air, leurs caractéristiques, prix et disponibilités, ainsi que la coordination et les fonctions de sécurité démontrées, sont fictifs. Robostral Navigate est un modèle Mistral réel ; le site ne lui attribue pas de manipulation, d’orchestration de flotte ou de certification.

Sources consultées :

- https://mistral.ai/news/robostral-navigate/
- https://mistral.ai/brand/

Aucun asset de ces pages n’est copié. Les robots et cartes sont des SVG originaux.

## URL canonique et Open Graph

`app/layout.tsx` utilise `NEXT_PUBLIC_SITE_URL`. Sans variable, le domaine de démonstration est `https://robostral-concept.example`, volontairement non productif. Définir l’URL publique réelle avant publication :

```bash
NEXT_PUBLIC_SITE_URL=https://votre-domaine.example npm run build
```

Les coordonnées légales de l’éditeur et de l’hébergeur restent à fournir dans `app/mentions/page.tsx` avant toute publication réelle.

## Structure

- `app/` : routes, métadonnées et image Open Graph.
- `components/` : interface, SVG, onglets, animations, simulateur et configurateur.
- `data/` : produits, missions et source unique des prix fictifs.
- `lib/` : validation, parsing URL, estimation et géométrie des trajectoires.
- `tests/` : tests purs des prix, paramètres, compatibilités et trajectoires.
- `.github/workflows/ci.yml` : lint, typecheck, tests et build sur Node 20.

## Vérifications et limites

Les tests unitaires ne remplacent pas un audit navigateur. Le reflow à 390, 768 et 1440 px, le clavier, les contrastes, `prefers-reduced-motion`, la console et Lighthouse doivent être contrôlés sur le build réel. Leur résultat n’est pas présumé dans ce README.
