# Adaptations mobile de Lumys

Ces fichiers sont indépendants du jeu compilé. `index.html` les charge **avant** le jeu (scripts) et **après** sa feuille de style (CSS).

- `mobile.css` : mise en page téléphone (accueil, constructeur de deck, écran d'ordre), invite « tourne ton téléphone » pendant le combat. Ne change rien sur ordinateur.
- `mobile.js` : seulement sur écran tactile. Glisser-déposer au doigt, toucher une carte pour l'ajouter au deck, balayer pour changer de page, plein écran.
- `mobile-drag-drop*.min.js` : bibliothèque « mobile-drag-drop » 2.3.0-rc.2 de Tim Ruffles (licence MIT).
- `icon-*.png` + `/manifest.webmanifest` : icône et plein écran quand le jeu est ajouté à l'écran d'accueil.

## À faire dans le code source du jeu

Une nouvelle compilation remplace `index.html` et fait perdre ces ajouts. Pour les garder :

1. copier ce dossier dans `public/mobile/` et `manifest.webmanifest` dans `public/` (projet Vite) ;
2. reprendre les balises `<meta>`, `<link>` et `<script>` de l'`index.html` actuel dans l'`index.html` source, avec des chemins `./mobile/...`.
