# FloraDesk — Gestion de pépinière & météo agricole

Application web **Front-End** en **JavaScript Vanilla** pour gérer l'inventaire d'une pépinière et consulter la météo de la ferme selon la ville choisie.

Projet réalisé dans le cadre de la formation YouCode (Soutenance croisée « FloraDesk »).

## Fonctionnalités

- **Tableau de bord (KPIs)** : nombre de références, quantité totale en stock, valeur financière de l'inventaire (en DH) et nombre de plantes en stock critique.
- **Gestion de l'inventaire (CRUD)** :
  - ajout d'une plante via un formulaire validé (Regex) ;
  - modification dans une fenêtre modale pré-remplie ;
  - suppression avec confirmation ;
  - mise à jour de la grille et des KPIs **sans rechargement de la page**.
- **Alerte « Stock critique »** : badge affiché automatiquement quand la quantité est inférieure ou égale à 5.
- **Recherche, filtre et tri** : recherche par nom commun ou scientifique, filtre par catégorie, tri par nom, prix ou stock.
- **États de l'interface** : loader pendant les chargements, message d'erreur clair en cas de problème réseau ou de ville introuvable.
- **Météo de la pépinière** : température, vent, probabilité de pluie et conseil d'entretien pour la ville saisie (Open-Meteo, sans clé API).
- **Persistance** : l'inventaire est sauvegardé dans le `localStorage` et conservé après rechargement.
- **Responsive** : interface adaptée au mobile (375 px), à la tablette (768 px) et au desktop (1440 px).
- **Accessibilité** : balises sémantiques, `label` associés aux champs, attributs ARIA.

## Technologies utilisées

| Domaine | Outils |
|---|---|
| Structure | HTML5 sémantique |
| Style | CSS3 (variables CSS, Flexbox, Grid, media queries) |
| Logique | JavaScript ES6+ (modules, `async/await`, `fetch`) |
| Outil de build | [Vite](https://vitejs.dev/) |
| API | [Open-Meteo Forecast](https://open-meteo.com/en/docs) et [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) |
| Icônes / police | Font Awesome, Inter (Google Fonts) |
| Versioning | Git / GitHub |

## Installation et lancement

Prérequis : [Node.js](https://nodejs.org/) (version 18 ou plus récente).

```bash
# 1. Cloner le dépôt
git clone <https://github.com/pro0pegasus/FloraDesk>
cd floradesk

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

L'application est alors disponible sur l'adresse affichée dans le terminal (par défaut `http://localhost:5173`).

Autres commandes :

```bash
npm run build     # génère la version de production dans dist/
npm run preview   # prévisualise la version de production
```

> 💡 L'inventaire initial est chargé depuis `public/data/plants.json` au premier lancement, puis stocké dans le `localStorage`. Pour repartir des données d'origine, vide le `localStorage` du site dans les DevTools (onglet *Application*).

## 📁 Structure du projet

```
floradesk/
├── index.html
├── public/
│   └── data/plants.json          # données initiales (120 plantes)
└── src/
    ├── main.js                   # point d'entrée
    ├── style.css
    └── js/
        ├── components/           # affichage (cartes, formulaire, KPIs, météo, erreurs, loader)
        ├── dataInvetory/         # chargement de l'inventaire
        ├── events/               # ajout, modification, suppression
        ├── services/             # API météo, localStorage, gestion des erreurs HTTP
        └── utils/                # statistiques (KPIs), filtres et tri, validation
```

## Captures d'écran

| Desktop (1440 px) | Tablette (768 px) | Mobile (375 px) |
|---|---|---|
| ![Desktop](/public/screenshots/desktop.png) | ![Tablette](/public/screenshots/tablet.png) | ![Mobile](/public/screenshots/mobile.png) |

## Auteur

**[Yassine Borak]** — Formation YouCode, 2026