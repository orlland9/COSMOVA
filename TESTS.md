# COSMOVA — contrôle du prototype

## Vérifications réalisées automatiquement
- Le fichier HTML est présent dans la branche `cosmova-prototype`.
- Le bloc JavaScript a été extrait et compilé sans erreur de syntaxe.
- Les chaînes de l'interface française et anglaise sont présentes.
- Les trois variantes visuelles sont présentes.
- L'export PNG utilise un canvas et `toBlob`.
- Le partage natif utilise `navigator.share` avec une solution de repli.

## Vérifications restant à effectuer dans un vrai navigateur mobile
1. Ouvrir la page sur Android Chrome.
2. Tester les trois modèles et les deux langues.
3. Vérifier que le texte saisi apparaît dans l'aperçu.
4. Télécharger une image PNG et l'ouvrir dans la galerie.
5. Tester le partage vers WhatsApp ou une autre application.
6. Vérifier l'affichage sur petit écran et en mode paysage.

## Publication
Le prototype n'est pas encore publié sur une URL de site. Le dépôt de profil existant n'est pas un dépôt de site GitHub Pages dédié. Aucun réglage du dépôt principal n'a été modifié.


## Vérifications complémentaires — 11 décembre 2026

- Contrôle de syntaxe JavaScript : réussi.
- Références aux éléments HTML : aucune référence manquante détectée.
- Identifiants HTML dupliqués : aucun détecté.
- Présence des deux langues et des trois modèles : vérifiée dans le code.
- Export PNG et partage natif : fonctions présentes dans le code.
- Dépendances externes : aucune feuille de style ou bibliothèque distante requise.
- Les essais réels sur Android (affichage, téléchargement et partage) restent à effectuer dans un navigateur. Ces contrôles statiques ne remplacent pas un test sur appareil.
