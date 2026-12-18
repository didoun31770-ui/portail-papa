# REGISTRE-FEUILLE-DE-ROUTE — Portail Papa

> Plan vivant fondé sur l'état **constaté dans le dépôt**, non sur une supposition de livraison. [Idées](REGISTRE-IDEES.md) · [Travaux](REGISTRE-A-FAIRE.md) · [Reprise](REGISTRE-REPRISE.md).

## Objectif
Faire de la Version B le portail familial définitif, utilisable prioritairement sur smartphone et pleinement sur PC, sans perdre les fonctionnalités déjà développées.

| Étape | Priorité | Livrable attendu | État au 18/12/2026 | Critère de validation |
|---|---|---|---|---|
| R0 — Socle Version B | Haute | Navigation, thèmes, PWA, actualités, mobilité, souvenirs historiques | Code existant ; vérifications finales incomplètes | Contrôle mobile/PC, liens, ressources et absence de Base64 |
| R1 — Interface photos | Haute | Messages animés, sélection PC/mobile, glisser-déposer, vérification, brouillons | **Développé**, tests manuels à faire ; pas de stockage partagé | Parcours PC/Android, erreurs et limites testés |
| R2 — Architecture sécurisée | Critique | Audit du Worker ATC Documents, stockage Papa distinct d'Ispagnac, identité et autorisations de deux contributeurs | **Non développé pour Papa** | Accès autorisés/refusés testés, aucune écriture publique |
| R3 — Albums collaboratifs | Haute | Création d'album et transfert réel de photos sur Drive, attribution auteur, synchronisation entre appareils | **Non développé** | Deux comptes, deux appareils, création et ajout confirmés |
| R4 — Souvenirs historiques et échanges | Haute | Conservation des 13 photos, intégration aux albums partagés sans perte, commentaires si validés | **À concevoir / valider** | Non-régression des albums Ars et Via Ferrata |
| R5 — Recette finale | Haute | Tests Windows/Android, performance, PWA, sécurité, liens et retour arrière | **En attente** | Validation utilisateur explicite et état GitHub documenté |

## Prochaine action prioritaire
Auditer les sources et droits du Worker ATC Documents ; définir un espace Papa indépendant et deux identités autorisées **avant** d'activer le bouton d'envoi réel. Ne pas réutiliser directement l'API familiale Ispagnac.

## Principes de livraison
1. Développement direct dans `didoun31770-ui/portail-papa` en préservant la version originale archivée et les versions fonctionnelles.
2. Images et ressources séparées du code, chemins relatifs, aucune image Base64/Data URI.
3. Chaque étape documente : code développé, tests effectués, validation utilisateur et travaux restant à faire.
4. Mettre à jour les trois registres de pilotage et le registre de tâches à chaque étape significative.

## Prompt de reprise
« Reprends le Portail Papa dans `didoun31770-ui/portail-papa`. Lis `REGISTRE-IDEES.md`, `REGISTRE-FEUILLE-DE-ROUTE.md`, `REGISTRE-REPRISE.md` et `REGISTRE-A-FAIRE.md`, puis vérifie l'état réel du dépôt. Poursuis R2 : audit sécurisé du Worker ATC Documents, séparation du stockage Papa/Ispagnac et droits pour Papa et Sylvain. Ne prétends pas que les brouillons locaux sont partagés ; préserve les albums historiques et respecte l'interdiction des images Base64. »

### Point d'étape R2 — PAPA-085 (18/12/2026)
Contrat de sécurité et audit du client Ispagnac documentés dans [docs/PAPA-085-STOCKAGE-PARTAGE.md](docs/PAPA-085-STOCKAGE-PARTAGE.md). **R2 non terminé** : code serveur et droits de déploiement du Worker ATC Documents non identifiés. Ne pas activer les transferts Papa avant contrôle serveur et tests d'accès.

### Ajustement ergonomique — PAPA-086
Page Souvenirs allégée : un bouton ouvre une fenêtre explicative, aucun panneau de brouillons. Lors de R3, remplacer l'information par le véritable parcours créer/importer, 10 photos max, optimisation automatique silencieuse et animation indiquant les étapes **réelles** pour chaque photo. Aucune simulation d'upload en R1.

### Ajustement présentation — PAPA-087
Souvenirs propose désormais Liste, Mosaïque et Étendue, avec mémorisation locale et bouton d'album à côté du titre. Code livré, tests visuels et ergonomiques encore à valider.

### Accueil et visite — PAPA-089/090/091
Développé : accueil réduit à quatre zones, nouvelles pages `venir.html`, `jalberterie.html`, `savignac.html`, navigation Venir interne. Restent à valider les tests visuels et fonctionnels ; WhatsApp direct nécessite confirmation du numéro ; calendrier partagé nécessite architecture sécurisée et vérification Firebase ; liens médias/PDF et livrets à retrouver puis vérifier.

### PAPA-094 — Agenda collaboratif privé
Audit de réemploi Ispagnac réalisé et documenté dans `docs/PAPA-094-AGENDA-COLLABORATIF.md`. À venir : provisionnement backend isolé, deux identités autorisées, règles Firestore testées, interface calendrier partagée, tests Android/PC. Pas de synchronisation réelle avant validation de sécurité.
