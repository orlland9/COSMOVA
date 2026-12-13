# COSMOVA — état des contrôles

Dernière mise à jour : 13 décembre 2026.

## Vérifications statiques effectuées

- Dépôt et branche de publication identifiés : `orlland9/COSMOVA`, branche `main`.
- Workflow GitHub Pages présent : `.github/workflows/pages.yml`.
- Six modèles présents dans `index.html` : Noël, Nouvel An 2027, Kids, Anniversaire, Afrique et Nature. Interface française uniquement ; pas de sélecteur FR/EN actif.
- Champs destinataire, expéditeur et message présents.
- Export PNG via `toBlob`, URL temporaire et solution de repli `toDataURL` présent.
- Partage natif avec solution de repli présent.
- Export WebM via `MediaRecorder` et `captureStream` présent lorsque pris en charge.
- Lecture vocale via `speechSynthesis` présente.
- Arrangement musical Web Audio polyphonique : mélodie, clochettes, accords, basse, grosse caisse, claquements et shaker ; tempo et volume réglables.
- Manifeste PWA ajouté : `manifest.webmanifest`.
- Service worker ajouté : `sw.js`.
- Page 404, `robots.txt` et `sitemap.xml` ajoutés.
- Enregistrement du service worker ajouté à la page.
- Boutons de modèles avec état `aria-pressed` et type explicite.
- Bibliothèque d'éléments vectoriels originaux ajoutée (`assets/cosmova-studio-elements.svg`).
- Ajout de décorations et textes indépendants dans le canvas.
- Déplacement tactile/souris, redimensionnement, rotation, mise au premier plan et suppression des éléments.
- Animation d'aperçu et export WebM conditionnel via MediaRecorder.
- Sonnerie synthétisée localement via Web Audio.
- Liens de catalogues de chants et partitions ; licences individuelles à vérifier.
- Cache hors ligne mis à jour en v10.
- Langue du document déclarée en français ; traduction anglaise non intégrée.
- Annonce accessible des mises à jour du message et des retours audio.

## Limites techniques connues

- L'animation WebM est un mouvement de composition et d'effets ; ce n'est pas une animation 3D de personnages.
- La synthèse vocale n'est pas enregistrée dans la piste audio du WebM.
- La scène de la Nativité utilise l’illustration de la dernière séquence ChatGPT, avec mouvement cinématique CSS dans l’aperçu et effets animés dans l’export WebM ; les personnages ne sont pas animés indépendamment. Vérifier l’affichage, le respect de la réduction des mouvements et l’export PNG sur mobile.
- Le visuel local de la Nativité est ajouté au cache hors ligne ; les photographies distantes d'Unsplash restent dépendantes du réseau.
- Un contrôle statique ne garantit pas que chaque navigateur mobile gère les exports de la même façon.

## Tests manuels à effectuer avant validation finale

1. Ouvrir https://orlland9.github.io/COSMOVA/ sur Android Chrome.
2. Vérifier l'affichage sur 360 px, 390 px, tablette et ordinateur.
3. Vérifier les textes et libellés français sur toutes les sections.
4. Tester les six modèles et les champs personnalisés.
5. Télécharger le PNG et l'ouvrir dans la galerie.
6. Tester le partage vers WhatsApp ou une autre application.
7. Tester l'export WebM et vérifier la lecture du fichier obtenu.
8. Tester la lecture vocale et l'ambiance sonore séparément.
9. Installer COSMOVA depuis le menu du navigateur, puis vérifier l'ouverture hors ligne après une première visite.
10. Tester le site dans un navigateur iPhone si disponible.
11. Importer une photo, ajouter plusieurs décorations et textes, les déplacer sur mobile et télécharger le PNG.
12. Tester l'animation WebM sur Android Chrome et confirmer le comportement de MediaRecorder.
13. Ouvrir le pack SVG dans un éditeur vectoriel et vérifier que les groupes restent modifiables.
14. Vérifier la licence de chaque fichier audio avant toute intégration dans COSMOVA.

## Déploiement

Le workflow GitHub Actions publie le contenu de la branche `main` sur GitHub Pages. Vérifier la dernière exécution dans l'onglet Actions avant d'annoncer une publication réussie. Les essais réels sur appareils doivent être confirmés séparément.


## Refonte du studio — 13 décembre 2026

- Hiérarchie visuelle renforcée, contrastes et couleurs plus vivantes.
- Aperçu placé avant les commandes sur mobile ; aperçu fixe à côté des commandes sur grand écran.
- Musique locale réarrangée en plusieurs couches avec tempo et volume réglables.
- Export PNG fiabilisé par Blob et URL temporaire, avec repli en data URL.
- Cache PWA passé en v13 pour forcer la mise à jour.
- Les essais réels sur Android et les téléchargements doivent encore être confirmés dans le navigateur.


## Extension des collections — 13 décembre 2026

- Six modèles synchronisés entre la vitrine et le studio : Noël, Nouvel An 2027, Kids, Anniversaire, Afrique et Nature.
- Quatre univers visuels supplémentaires intégrés sans dépendance à des images distantes.
- Messages par défaut adaptés à chaque modèle.
- Cache PWA renouvelé en v14.
- Essais réels Android/iOS, exports PNG, partage et animation à confirmer sur appareils.


## Atelier créatif — sauvegarde et historique — 13 décembre 2026

- Historique local avec annuler/rétablir pour les changements de composition et les opérations sur les éléments.
- Sauvegarde locale du projet dans le navigateur, sans compte.
- Export/import d'un fichier projet JSON, incluant les éléments, les textes, les réglages et l'image personnelle intégrée (si la taille le permet).
- Limite : la sauvegarde locale est propre au navigateur et à l'appareil ; exporter le fichier JSON pour transférer ou archiver un projet.
- Vérifier manuellement l'import/export avec et sans photo, annuler/rétablir après déplacement, puis recharger la page pour confirmer la restauration locale.


## Contrôle de cohérence documentaire — 13 décembre 2026

- README corrigé : ne plus annoncer une interface bilingue qui n'existe pas encore.
- Nombre de modèles corrigé à six dans les documents.
- Les arrangements audio sont décrits comme synthèse locale, et non comme des enregistrements.
- Les limites de sauvegarde locale, d'absence de comptes/synchronisation cloud et de validation sur appareils sont explicites.
- La validation finale des parcours sur Android/iOS reste un contrôle manuel à effectuer sur les appareils concernés.
