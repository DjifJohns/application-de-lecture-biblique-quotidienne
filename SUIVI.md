# Suivi de Lampe

Ce fichier suffit pour reprendre le projet dans une nouvelle conversation : le lire en premier, puis n'ouvrir que les fichiers utiles. Le mettre à jour à la fin de chaque travail.

**État au 27 décembre 2026 : version 1.6 construite, à installer et à essayer.** La 1.5 n'a pas encore été confirmée sur un vrai téléphone. La 1.4 a été essayée sur un vrai téléphone et fonctionne (voix comprise).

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
- **1.6** : Bibliothèque (62 réponses rédigées, 8 rayons avec les mots importants, champ de question, versets et méditations liés, questions gardées), rubrique Prier (18 prières guidées en cinq temps, sources de la méthode). Le menu Comprendre s'ouvre sur la Bibliothèque ; les anciens « Repères » y sont rangés.

## Bibliothèque et prières : choix faits

- La recherche se fait sur le téléphone, par mots et familles de mots. Il n'y a pas d'IA dans l'application : elle retrouve des textes écrits et le dit clairement quand il n'y a pas de réponse.
- « Demander cette réponse » partage un message prêt à envoyer à Claude. La nouvelle fiche va dans `app/contenu.json`, et la question passe alors à « Une réponse est arrivée ».
- Méthode L-A-M-P-E : Lire, Adorer, Mettre en lumière, Présenter, Écouter et agir. Synthèse originale de Guigues, Luther, Ignace, Müller, Prince et Anderson. Aucune prière n'est présentée comme une formule qui marche à coup sûr.
- Sujets disputés (malédictions familiales, divorce, baptême, homosexualité, enfer…) : donner les positions des Églises sans trancher.
- Prudence à garder dans toute nouvelle fiche : soins médicaux en parallèle, personne n'est accusé de sorcellerie, pas de délivrance payante, sécurité d'abord en cas de violence ou d'idées suicidaires.
- Les Psaumes de ce texte n'ont pas de verset pour le titre : Psaume 34.18, et non 34.19 comme dans certaines Segond.

### Répondre à une question reçue

Ajouter dans `fiches` de `contenu.json` : `[id, rayon, question, mots-clés, réponse courte, explication, versets, question pour soi]`, avec les versets écrits « Ps 23.4-5; Jn 3.16 ». Rayons : coeur, dieu, foi, relations, choix, bible, dur. Pour une prière, `prieres`, mêmes colonnes que `app/prieres.js`. Le même `id` qu'une fiche existante la remplace. Augmenter `numero`, lancer `node tests/contenu.js voir` et `node tests/biblio.js`, relire les versets, pousser.

## Où est quoi

- `app/app.js` : écrans, plans, voix, mises à jour. `app/comprendre.js` : textes de Comprendre. `app/bible/` : les 66 livres.
- `app/contenu.json` : le contenu qui se met à jour. `app/contenu.js` : sa vérification.
- `app/biblio.js`, `app/prieres.js` : textes de la Bibliothèque et des prières. `app/cherche.js` : recherche.
- `android/` : partie native (`MainActivity`, `Lecture` pour la voix, `Rappel`).
- `outils/` : téléchargement et compilation. `tests/` : contrôles. Détails dans `README.md`.

## Publier du nouveau contenu (sans refaire l'APK)

1. Compléter `app/contenu.json` et augmenter `numero` et `publie`. Ne jamais changer un `id` publié.
2. `node tests/contenu.js voir` affiche chaque référence avec son verset : les relire.
3. Pousser sur `main`. Les téléphones le reçoivent à l'ouverture suivante, avec au plus une vérification toutes les 6 heures.

## Publier une nouvelle version

1. Augmenter `versionCode` et `versionName` (manifeste), `VERSION` (`Lecture.java`) et `CODE` (`contenu.js`).
2. `outils/telecharge.sh`, puis `LAMPE_CLE=… LAMPE_MDP=… outils/compile.sh`. Même clé obligatoire, sinon les notes sont perdues.
3. Tests : `plan`, `comprendre`, `contenu`, `ui`, `ui-comprendre`, `ui-contenu`, `biblio`, `ui-biblio`, `simule.sh`.
4. Joindre l'APK à une « Release » (à la main, sur GitHub), puis seulement augmenter `application` dans `contenu.json`.

## Reste à faire

- Essayer la 1.6 sur un vrai téléphone : Réglages > Mises à jour, une question dans la Bibliothèque, une prière avec la voix.
- Joindre l'APK dans les Releases : aucune n'existe encore.
- Ajouter des méditations avant le 22 mars 2027.
- Idée évoquée, non décidée : proposer l'application à F-Droid (la licence de la voix est à vérifier).
