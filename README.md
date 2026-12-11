# COSMOVA

**Le monde célèbre. Nous partageons.**

COSMOVA est un studio web gratuit de création de cartes de vœux personnalisées et de courtes cartes animées, conçu d'abord pour le mobile et ouvert à un public international.

## Accès public

- Site : https://orlland9.github.io/COSMOVA/
- Dépôt : https://github.com/orlland9/COSMOVA

## Fonctions présentes dans la version actuelle

- Interface française et anglaise.
- Modèles Fêtes, Noël et Nouvel An 2027.
- Personnalisation du destinataire, de l'expéditeur et du message.
- Aperçu actualisé pendant la saisie.
- Export de carte PNG.
- Partage natif lorsque le navigateur le permet, avec téléchargement de secours.
- Création locale d'une courte animation WebM lorsque le navigateur prend en charge MediaRecorder et captureStream.
- Lecture vocale via la synthèse vocale du navigateur.
- Ambiance sonore synthétisée dans le navigateur.
- Manifeste d'application web et cache hors ligne de la coque du site.
- Page 404, fichier robots et sitemap.

## Principes

- Gratuit d'abord : aucune dépendance à un service payant pour ouvrir le site.
- Pas de compte obligatoire pour les fonctions actuelles.
- Pas de collecte de données ni de paiement intégrés à cette version.
- Les cartes sont préparées localement dans le navigateur.

## Limites connues — à ne pas confondre avec des fonctions terminées

- L'animation WebM actuelle anime une composition de carte ; ce n'est pas un film 3D de personnages.
- La voix du navigateur est lue séparément et n'est pas intégrée à l'export vidéo actuel.
- Le cache hors ligne conserve la coque de l'application et ses fichiers locaux ; les photographies externes et les fonctions de partage peuvent nécessiter une connexion.
- La carte de Noël reprend l’illustration issue de la dernière séquence de Nativité générée dans ChatGPT. L’aperçu lui applique un mouvement cinématique doux (zoom, halo et balayage lumineux) ; l’export WebM ajoute des étoiles et particules animées. Les personnages de l’image source ne sont pas animés indépendamment : ce n’est pas un film 3D.
- Les essais réels sur Android et iPhone restent indispensables avant de déclarer tous les parcours validés.
- Les fonctions communautaires, comptes, studio de création avancé, bibliothèque média et publication de vidéos ne sont pas encore développées.

## Développement

Le site est actuellement un prototype statique publié avec GitHub Pages. Il n'a pas encore de serveur, de base de données ni d'espace utilisateur. Les changements de code sont publiés via le workflow GitHub Actions.

Le fichier `TESTS.md` décrit les contrôles techniques et les essais appareil restant à faire.
