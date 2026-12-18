# PAPA-085 — Contrat de sécurité du stockage partagé

Date : 18/12/2026. **Statut : audit client réalisé ; backend non accessible / non validé.**

## Éléments réellement vérifiés
- Le portail Papa est statique et les albums historiques (Cascade d'Ars, Via Ferrata) sont des ressources locales.
- Le module `photo-prepare.mjs` vérifie les fichiers sans les transférer ; `album-drafts.js` crée des brouillons locaux non partagés.
- L'API d'Ispagnac `js/family-albums-api.mjs` utilise le Worker `atc-documents.wispy-dust-cc1c.workers.dev` avec des routes `/family/photo-*`, un jeton Firebase `user.getIdToken()`, et des validations de réponses.
- Cette API est explicitement **familiale Ispagnac** : ne pas la pointer sur Papa ni supposer que le Worker reconnaît les deux identités Papa/Sylvain.
- Recherche des sources du Worker dans les dépôts accessibles : source serveur et configuration d'autorisation Papa **non identifiées**. Aucun déploiement Worker effectué.

## Contrat cible avant toute activation
1. **Isolation forte** : espace logique `papa` distinct de `ispagnac`, avec dossier Drive dédié et séparation de tous les identifiants d'album/photo ; vérifier l'isolation **côté serveur**, jamais par un simple paramètre client.
2. **Authentification** : deux identités Firebase confirmées et explicitement autorisées (Papa et Sylvain), aucune liste d'e-mails, clé, jeton ou identifiant secret dans le dépôt public. L'authentification doit être contrôlée sur chaque requête, avec vérification de l'émetteur, audience, expiration et statut.
3. **Autorisation** : droits égaux pour lister, créer des albums et ajouter des photos. Suppression de sa propre photo après confirmation ; suppression de celle de l'autre **à décider**. Aucun accès public en écriture ; accès lecture également protégé.
4. **API** : routes propres à Papa ou espace serveur signé, actions `list`, `album`, `upload`, `read`, `delete`, miniatures. Rejeter les identifiants d'autres espaces ; valider tailles, MIME réels, noms, dates et quotas côté serveur. Prévenir les doublons et traiter les erreurs/réessais sans création multiple.
5. **Client** : réutiliser les messages animés, la préparation JPEG/PNG/WebP (10 fichiers par lot) et les deux modes PC/mobile. Afficher la progression réelle et la confirmation de stockage ; ne jamais afficher « envoyé » avant vérification serveur.
6. **Migration** : préserver les 13 photos existantes (7 Ars, 6 Via Ferrata) et les liens historiques ; ne les déplacer qu'après sauvegarde et vérification.
7. **Données** : ne pas mettre les photos ni les jetons dans GitHub/localStorage ; ressources graphiques en fichiers dédiés, chemins relatifs, aucune Data URI/Base64 dans le code.
8. **Tests bloquants** : deux comptes autorisés, troisième compte refusé 403, requête anonyme 401, lecture croisée Ispagnac/Papa refusée, création/lecture/ajout/suppression, reprise d'erreur, 10 fichiers, fichiers non conformes, Windows et Android, quota Drive et non-régression.

## Prochaine action technique
Localiser le dépôt ou le fichier source **effectivement déployé** du Worker ATC Documents et ses paramètres d'autorisation, sans demander ni publier de secret. Lire le code serveur, créer l'espace Papa isolé et les routes protégées, déployer/tester le backend, puis seulement activer les boutons d'import réels. Tant que ce code et l'accès de déploiement ne sont pas disponibles, **ne pas simuler de partage**.

## Prompt de reprise
« Consulte les quatre registres de `didoun31770-ui/portail-papa` et `docs/PAPA-085-STOCKAGE-PARTAGE.md`. Identifie les sources du Worker ATC Documents effectivement déployé, vérifie l'authentification et l'isolation serveur, puis implémente les albums Papa partagés sans toucher aux données Ispagnac. Préserve les albums historiques et teste avec deux comptes. »
