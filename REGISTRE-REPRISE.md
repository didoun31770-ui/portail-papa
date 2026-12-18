# REGISTRE-REPRISE — Portail Papa

## Contexte
Portail public destiné au père de l'utilisateur, distinct du portail Bruno. Source : Portail-Papa-V1.html remis le 18/12/2026. Adresse cible : portail.papa.latelierdescuriosites.fr. Domaine administré chez OVH.

## Architecture et décisions
Site statique, index.html, assets/css/style.css, assets/js/app.js, assets/images/*.webp. Deux logos WebP ont été extraits des data URI du HTML original, sans conversion d'image. JSON de profil inline conservé (non graphique), car le JavaScript le lit via l'élément #profile. Aucun Base64 graphique ni Data URI dans le livrable. Le site utilise localStorage pour des réglages locaux et des API publiques externes pour certaines fonctionnalités.

## État et validations
Version de livraison préparée V1. Contrôle syntaxique JS par node --check réussi. Vérification statique des ressources et absence de Base64 graphique prévue à la livraison. Aucun déploiement, DNS, certificat HTTPS ou test navigateur utilisateur confirmé à ce stade. Ne pas confondre préparation et publication. L'original HTML reste inchangé.

## Fichiers importants
- index.html : structure et données de profil
- assets/css/style.css : présentation
- assets/js/app.js : comportement
- assets/images/jal-logo.webp, sav-logo.webp : logos
- REGISTRE-A-FAIRE.md : travaux

## Prochaines étapes
Créer un dépôt dédié (pas dans le dépôt privé du pilotage), y déposer les fichiers, activer Pages si autorisé, créer le CNAME OVH approprié, vérifier HTTPS et tester sur navigateur réel. Vérifier la compatibilité GitHub Pages avec le nom à deux niveaux et envisager un sous-domaine à un niveau si nécessaire.

## Prompt de reprise
« Reprendre la publication du Portail Papa à partir de REGISTRE-REPRISE.md et REGISTRE-A-FAIRE.md. Vérifier le dépôt réel et l'état DNS avant modification. Site statique déjà refactorisé sans Base64 graphique ; cible portail.papa.latelierdescuriosites.fr. Ne pas redévelopper les fonctions existantes. Préserver l'original et les ressources séparées. Terminer publication GitHub Pages, OVH, HTTPS, tests navigateur et mises à jour des registres. »
