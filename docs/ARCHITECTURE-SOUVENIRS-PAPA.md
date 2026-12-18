# Architecture cible — Souvenirs collaboratifs Portail Papa

**État : conception préparée, non déployée.** Dernière mise à jour : 18/12/2026.

## Décision de séparation

- **Ispagnac** : Worker Cloudflare `atc-documents` existant, Firebase `ispagnac-famille`, Durable Object et dossier Drive existants. **Ne pas modifier** pendant la préparation de Papa.
- **Papa** : créer un **Worker Cloudflare indépendant** (nom provisoire `atc-papa-documents`), connecté à Firebase `atc-portails`, avec Durable Object/namespace et dossier Drive distincts. Réutiliser les algorithmes éprouvés de validation des photos, OAuth et contrôles d'intégrité après revue, mais pas les constantes de projet ou les index d'Ispagnac.
- **Frontend** : GitHub Pages public `version-b/`. L'authentification donne accès à l'API privée ; elle ne protège pas les fichiers déjà publics dans GitHub.

## Modèle d'identité

- `users/{uid}` : `active: true`, `role: superadmin` pour l'administrateur global ; `active: true` pour le père.
- `portals/papa/members/{uid}` : `active: true`, `role: contributor` pour le père ; administrateur global autorisé via son rôle, sans obligation de créer un second compte.
- Le backend valide le **jeton Firebase** (projet `atc-portails`, signature/validité ou vérification auprès de Google Identity Toolkit, UID, statut actif), puis vérifie le profil et l'appartenance. Aucune autorisation fondée sur une simple adresse email, un paramètre client ou l'en-tête Origin.
- L'administrateur peut gérer les contenus et membres ; le père peut créer, consulter et commenter les souvenirs, ainsi que modifier/supprimer ses propres contributions. Toute extension de droits doit être testée.
- Le compte du père et son UID ne sont **pas encore provisionnés/confirmés** ; ne pas créer d'identité fictive.

## Données privées

- Drive : dossier racine dédié `ATC Documents – Papa` ; propriété privée, aucun lien public ; originaux + dérivés optimisés, jamais intégrés au dépôt GitHub.
- Durable Object propre à Papa : index albums, photos, miniatures, métadonnées et état des opérations ; stockage indépendant des index Ispagnac.
- Firestore `atc-portails` : profils et memberships existants ; commentaires sous `portals/papa/photos/{photoId}/comments/{commentId}` **seulement après création de règles et tests**. Variante recommandée : commentaires via API Worker, avec validation serveur et Firestore en accès client refusé par défaut.
- L'API ne doit jamais accepter un ID Drive arbitraire ou un chemin de dossier client ; elle résout les identifiants internes après vérification des droits.

## Routes envisagées (non actives)

| Route | Autorisation | Fonction |
| --- | --- | --- |
| `GET /v1/papa/albums` | Membre Papa | Albums paginés |
| `POST /v1/papa/albums` | Membre Papa | Créer un album |
| `PATCH /v1/papa/albums/:id` | Créateur ou superadmin | Renommer |
| `GET /v1/papa/albums/:id/photos` | Membre Papa | Liste paginée |
| `POST /v1/papa/albums/:id/photos` | Membre Papa | Importer photo, miniature, original |
| `GET /v1/papa/photos/:id/image?size=thumb\|display` | Membre Papa | Image privée, sans cache public |
| `GET /v1/papa/photos/:id/comments` | Membre Papa | Commentaires paginés |
| `POST /v1/papa/photos/:id/comments` | Membre Papa | Publier un commentaire attribué au UID |
| `DELETE /v1/papa/photos/:id/comments/:commentId` | Auteur ou superadmin | Supprimer |

## Exigences de sécurité et de fiabilité

1. Refus sans jeton, jeton expiré, projet Firebase erroné, compte inactif, membre absent et origine non autorisée ; contrôle serveur **sur toutes les routes**, y compris les miniatures en lot.
2. MIME et signature binaire, dimensions et taille maximale, quota, hachage SHA-256, détection de doublons ; orientation EXIF ; original conservé et miniatures générées hors code source.
3. Isolation Drive, Durable Object, Firestore et secrets OAuth. Secrets exclusivement dans Cloudflare, jamais dans GitHub.
4. Suppression et écriture idempotentes, journal d'erreur sans contenu privé, nettoyage des uploads incomplets, reprise réseau.
5. Vérification automatique absence de `data:image/` et d'images encodées Base64 dans les ressources livrées ; liens relatifs pour les assets publics.
6. Préserver les 13 photos WebP déjà publiques jusqu'à décision explicite de migration ; ne pas promettre leur confidentialité rétroactive.
7. Test de non-régression Ispagnac et Papa, puis validation sur navigateur mobile avant activation.

## Plan de réalisation

1. **Fait** : récupérer et archiver le code Worker 0.6.24 dans le dépôt privé ; auditer les contrôles de miniatures ; préparer un candidat de durcissement non déployé.
2. **Fait** : définir l'architecture et le contrat de l'API privée Papa.
3. **À faire** : créer le code source non compilé du Worker Papa et ses tests unitaires/émulateur ; ne pas recopier aveuglément le bundle.
4. **À faire** : configurer secrets Cloudflare, dossier Drive dédié, Firebase `atc-portails` et provisionnement du père.
5. **À faire** : tests d'intégration et sécurité ; seulement ensuite déploiement contrôlé et raccordement des écrans Souvenirs.

## Prompt de reprise

> Reprends le Portail Papa depuis `REGISTRE-REPRISE.md`, `REGISTRE-A-FAIRE.md`, `version-b/CONTRAT-SOUVENIRS.md` et `docs/ARCHITECTURE-SOUVENIRS-PAPA.md`. Le Worker ATC Documents 0.6.24 est archivé dans le dépôt privé `atelier-des-curiosites/archives/atc-documents/2026-12-18/`. Ne touche pas à Ispagnac. Prépare un Worker Papa indépendant avec Firebase `atc-portails`, Drive privé, tests d'autorisations, albums/photos/commentaires, sans Base64 dans les ressources, puis vérifie les non-régressions avant toute mise en service.
