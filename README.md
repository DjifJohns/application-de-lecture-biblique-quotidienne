# Lampe, lecture biblique quotidienne

Application Android qui lit la Bible (Louis Segond 1910) à voix haute, entièrement hors ligne.

- Plans de lecture sur 3, 6 ou 12 mois, avec quatre parcours
- Voix française embarquée, prévue pour continuer écran éteint
- Rubrique Comprendre : 13 grandes parties, 77 pistes de méditation (dont 8 parcours guidés), mots importants, questions difficiles, explications des chapitres clés
- Lecture animée, introductions aux 66 livres, carnet de méditation, recherche, rappel quotidien

Version 1.6. La compilation et l'interface (dans un navigateur) sont testées ; l'essai sur un vrai téléphone reste à faire.

## Organisation

| Dossier | Contenu |
|---|---|
| `app/` | Interface web, texte biblique, plans |
| `android/` | Code Java, manifeste et icônes |
| `outils/` | Téléchargement, préparation du texte, compilation |
| `tests/` | Contrôles des plans, de l'interface et de la voix |

## Compiler (Ubuntu)

```bash
sudo apt install openjdk-21-jdk-headless aapt apksigner zipalign dalvik-exchange zip
bash outils/telecharge.sh
LAMPE_CLE=/chemin/cle.jks LAMPE_MDP='…' bash outils/compile.sh
```

La clé de signature n'est pas dans ce dépôt et ne doit jamais y être ajoutée. Une mise à jour ne s'installe par-dessus l'ancienne version que si elle est signée avec la même clé ; pensez aussi à augmenter `versionCode` dans `android/AndroidManifest.xml`.

`python3 outils/texte.py` régénère `app/bible/` et `app/mots.js`. Tests : `node tests/plan.js`, `node tests/comprendre.js` (`voir` affiche les versets cités), puis `node tests/ui.js` (demande Playwright). `tests/simule.sh` fait lire le vrai service audio, avec la vraie voix, sur un Android simulé.

## Contenu mis à jour par Internet

`app/contenu.json` est inclus dans l'application et relu en ligne sur la branche `main`, au plus toutes les six heures. Publier du contenu sans refaire l'APK :

1. Modifier `app/contenu.json` et augmenter `numero` (et `publie`).
2. Lancer `node tests/contenu.js`, puis pousser sur `main`.

- `semaines` : une méditation, visible à partir de la date `des`. `themes`, `mots`, `questions`, `notes` (« livre.chapitre »), `corrections` (« livre.chapitre.verset », texte complet du verset).
- `fiches` et `prieres` : réponses de la Bibliothèque et prières guidées, format décrit dans `SUIVI.md`.
- Un `id` publié ne change jamais : les réponses des lecteurs y sont rattachées. Dans un thème, ajouter les méditations à la fin.
- `application` : augmenter `code` et `version` seulement quand le nouvel APK est téléchargeable dans les « Releases ».

## Crédits

- Texte : Bible Louis Segond 1910, domaine public, fichier de [midvash/bible-data](https://github.com/midvash/bible-data)
- Voix (synthétique) : Supertonic 3, © 2026 Supertone Inc., sous licence [OpenRAIL-M](licences/Supertonic-3-OpenRAIL-M.txt). Elle est gratuite et redistribuable, mais ses restrictions d'usage (paragraphe 5 et annexe A) s'imposent à toute personne qui utilise ou redistribue l'application. La GPL couvre le code, pas ce modèle.
- Moteur vocal : sherpa-onnx (Apache 2.0), ONNX Runtime (MIT)
- Polices : Literata et Figtree (SIL Open Font License)

## Licence

Lampe est un logiciel libre et gratuit, sous licence [GNU GPL version 3](LICENSE). Chacun peut l'utiliser, le copier, le modifier et le partager. Toute version diffusée, modifiée ou non, doit rester sous cette licence et donner accès à son code source. Le logiciel est fourni sans garantie.

Le texte biblique est dans le domaine public. La voix, les polices et les bibliothèques gardent leurs propres licences, indiquées ci-dessus.
