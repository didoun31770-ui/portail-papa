# ATC Portails — contrat d'autorisations Firebase (projet, non déployé)

Date : 18/12/2026. Projet Firebase : `atc-portails`. Firestore : `(default)`, région `europe-west9`. Site concerné : `version-b/` du Portail Papa.

## État réel
- Authentication : e-mail/mot de passe et Google activés. Premier compte administrateur créé manuellement.
- Firestore : document `users/{uid}` administrateur créé depuis la console, avec `role: "superadmin"` et `active: true`.
- **Règles de production inchangées** : `allow read, write: if false` pour tous les documents.
- Aucune intégration Firebase côté portail, aucune autorisation serveur ni connexion collaborative testée. Ce document est une conception, **pas** une validation de sécurité.

## Principes obligatoires
1. Authentification ≠ autorisation. Chaque requête vérifie le jeton et le droit sur le portail et la ressource.
2. Séparer `users/{uid}` (profil global administré) et `portals/{portalId}/members/{uid}` (appartenance et rôle par portail).
3. `portalId` autorisés par configuration serveur, initialement `papa` ; ne jamais déduire une autorisation du seul chemin envoyé par le navigateur.
4. Le père et le fils disposent de droits égaux sur albums, photos et commentaires du portail `papa`. Seul le superadmin gère les utilisateurs et les autres portails.
5. Les clients ne peuvent jamais écrire `role`, `active`, `portalId`, ni leur propre appartenance ou leurs privilèges. Attribution/révocation exclusivement depuis la console administrateur ou un backend privilégié audité.
6. Accès refusé par défaut ; tester lecture/écriture anonymes, hors portail, comptes désactivés, escalade de rôle, UID falsifié, changements de propriétaire, suppressions.
7. Les photos privées ne doivent pas être placées dans GitHub Pages public ou accessibles via des liens Drive « toute personne ayant le lien ». Les 13 photos déjà publiées sur GitHub sont **publiques** ; leur migration est une décision distincte.
8. Cloudflare Worker : vérifier cryptographiquement le Firebase ID token du projet `atc-portails` (signature, exp, aud, iss), puis les droits sur chaque ressource. Ne pas modifier le Worker Ispagnac sans audit préalable.
9. Si Google et mot de passe sont utilisés pour la même personne, vérifier la liaison des fournisseurs au même UID ; ne jamais fusionner automatiquement des comptes sur simple égalité d'adresse non vérifiée.

## Modèle de données proposé
```text
users/{uid}
  role: "superadmin" | "user"
  active: boolean

portals/papa/members/{uid}
  role: "contributor"
  active: boolean

portals/papa/albums/{albumId}
  title, createdBy, createdAt, updatedAt
portals/papa/albums/{albumId}/photos/{photoId}
  storageId, createdBy, createdAt, metadata
portals/papa/albums/{albumId}/photos/{photoId}/comments/{commentId}
  text, authorUid, createdAt
```
Le schéma précis, la politique de suppression et le mode de stockage des fichiers doivent être arrêtés avant implémentation.

## Conditions préalables à l'activation des règles
- Définir les règles Firestore versionnées dans le dépôt et leurs tests d'émulateur ; valider refus par défaut, identité, appartenances, superadmin, immutabilité des rôles et données.
- Définir le bootstrap du superadmin et la procédure de récupération sans permettre une auto-promotion.
- Déterminer si la lecture des souvenirs est privée ou si seules les opérations de contribution le sont ; expliciter les parcours non connectés.
- Localiser et auditer le Worker ATC Documents ; isoler les ressources du portail Papa.
- Tester les comptes réels père/fils et les refus sur un compte tiers ; ne pas créer le compte du père avant que le parcours soit prêt.
- Mettre à jour les deux registres et effectuer les tests de non-régression, d'intégrité et d'absence de Base64/Data URI.

## Prompt de reprise
« Lire REGISTRE-A-FAIRE.md, REGISTRE-REPRISE.md et docs/ATC-PORTAILS-AUTORISATIONS.md dans didoun31770-ui/portail-papa. Vérifier l'état réel du dépôt et Firebase. Un compte superadmin existe dans Authentication et users/{uid}, mais les règles Firestore de production restent deny-all. Concevoir et tester des règles restrictives avec appartenance par portail, rôles non modifiables par les clients et accès père/fils égal aux souvenirs Papa. Ne pas toucher à Ispagnac, ne pas exposer les photos, ne pas déployer sans tests. »