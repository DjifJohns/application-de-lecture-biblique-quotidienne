# Suivi de Lampe

Ce fichier suffit pour reprendre le projet dans une nouvelle conversation : le lire en premier, puis n'ouvrir que les fichiers utiles. Le mettre à jour à la fin de chaque travail.

**État au 27 décembre 2026 : version 1.5 construite, à installer et à essayer.** La 1.4 a été essayée sur un vrai téléphone et fonctionne (voix comprise).

## Le besoin

Une application Android personnelle pour lire et écouter la Bible chaque jour, entièrement utilisable hors ligne : plans de 3, 6 et 12 mois, voix d'homme agréable, aide à la compréhension, méditations, animations, vidéos. Depuis la 1.5, certaines parties se mettent à jour quand le téléphone est connecté. Libre et gratuite pour tous.

## Décisions

- Texte : Louis Segond 1910 (domaine public). Code : GPL 3. Voix : Supertonic 3 (OpenRAIL-M, certains usages interdits).
- Tout reste dans l'APK, même s'il est lourd (136 Mo). Internet n'est jamais nécessaire.
- La clé de signature et son mot de passe ne vont jamais dans ce dépôt public.
- Travail directement sur `main`, sans pull request.
- En ligne, l'application ne télécharge que du texte, vérifié et sans balises. Le code et la voix ne changent que par un nouvel APK.

## Versions

- **1.0** : plans, lecture, voix Piper, carnet, animations. La voix ne sortait pas.
- **1.1** : licence GPL 3, retrait de GSAP (licence incompatible).
- **1.2** : son réparé (taille du tampon audio), écran de diagnostic.
- **1.3** : rubrique Comprendre (13 étapes, 8 parcours de méditation, 24 repères, notes de chapitres).
- **1.4** : cinq voix d'homme Supertonic, nombres dits en lettres, ponctuation corrigée dans 10 versets.
- **1.5** : contenu mis à jour par Internet, méditation de la semaine (13 semaines prêtes, jusqu'au 21 mars 2027), parcours « Un nouveau départ », 6 repères et 10 notes de plus, annonce des nouvelles versions, réglage pour couper les mises à jour.

## Où est quoi

- `app/app.js` : écrans, plans, voix, mises à jour. `app/comprendre.js` : textes de Comprendre. `app/bible/` : les 66 livres.
- `app/contenu.json` : le contenu qui se met à jour. `app/contenu.js` : sa vérification.
- `android/` : partie native (`MainActivity`, `Lecture` pour la voix, `Rappel`).
- `outils/` : téléchargement et compilation. `tests/` : contrôles. Détails dans `README.md`.

## Publier du nouveau contenu (sans refaire l'APK)

1. Compléter `app/contenu.json` et augmenter `numero` et `publie`. Ne jamais changer un `id` publié.
2. `node tests/contenu.js voir` affiche chaque référence avec son verset : les relire.
3. Pousser sur `main`. Les téléphones le reçoivent à l'ouverture suivante, avec au plus une vérification toutes les 6 heures.

## Publier une nouvelle version

1. Augmenter `versionCode` et `versionName` (manifeste), `VERSION` (`Lecture.java`) et `CODE` (`contenu.js`).
2. `outils/telecharge.sh`, puis `LAMPE_CLE=… LAMPE_MDP=… outils/compile.sh`. Même clé obligatoire, sinon les notes sont perdues.
3. Tests : `plan`, `comprendre`, `contenu`, `ui`, `ui-comprendre`, `ui-contenu`, `simule.sh`.
4. Joindre l'APK à une « Release » (à la main, sur GitHub), puis seulement augmenter `application` dans `contenu.json`.

## Reste à faire

- Essayer la 1.5 sur un vrai téléphone, surtout Réglages > Mises à jour.
- Joindre l'APK dans les Releases : aucune n'existe encore.
- Ajouter des méditations avant le 22 mars 2027.
- Idée évoquée, non décidée : proposer l'application à F-Droid (la licence de la voix est à vérifier).
