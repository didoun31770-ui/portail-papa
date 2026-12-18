# Worker Papa — phase 1

**État : code créé, non déployé, non testé sur Cloudflare.** Ce Worker est indépendant de `atc-documents` (Ispagnac).

## Implémenté dans le code

- `GET /health` : diagnostic public, sans données personnelles.
- `GET /v1/papa/albums` : liste des albums après authentification Firebase `atc-portails` et vérification des droits.
- `POST /v1/papa/albums` : création d'album (titre validé), après les mêmes contrôles.
- `GET /v1/papa/albums/:id/comments` : lire les commentaires d'un album existant.
- `POST /v1/papa/albums/:id/comments` : publier un commentaire de 1 à 1 000 caractères.
- `DELETE /v1/papa/albums/:id/comments/:commentId` : supprimer son commentaire ; superadmin peut modérer.
- `PapaAlbums` : Durable Object SQLite distinct, index d'albums uniquement, limite de 100.
- Les requêtes anonymes et comptes non membres sont refusés ; rôle `superadmin` global ou `contributor` Papa actif.

## Limites et prérequis

- Les commentaires **d'albums** sont implémentés en préparation (liste, création, suppression par auteur ou superadmin). Les commentaires **de photographies**, l'accès Google Drive et les photos ne sont pas encore implémentés.
- `wrangler.toml.example` est une configuration **d'exemple**, pas une configuration de production.
- `FIREBASE_WEB_API_KEY` doit correspondre à `atc-portails`. La clé Web Firebase est publique, mais les secrets OAuth Drive ne doivent jamais être committés.
- CORS autorise actuellement uniquement l'origine GitHub Pages `https://didoun31770-ui.github.io`. Avant domaine personnalisé, ajouter la nouvelle origine de manière explicite et testée ; CORS n'est pas une autorisation.
- La vérification Firebase utilise Identity Toolkit et une lecture Firestore avec le jeton du membre ; nécessite règles Firestore Phase 1 déployées et profils/memberships actifs.
- Tests unitaires et d'intégration, test de déploiement, tests de quotas et de concurrence **à réaliser avant activation**.
- L'API est préparatoire : ne pas encore raccorder l'interface publique.

## Déploiement ultérieur (après tests)

1. Créer un Worker Cloudflare séparé et sa liaison Durable Object `PAPA_ALBUMS`.
2. Configurer la clé Web Firebase et l'origine du portail ; confirmer l'UID du père dans Firebase.
3. Vérifier les refus anonymes, hors groupe, désactivés et les comptes de projets Firebase différents.
4. Tester création/liste sur deux appareils, puis non-régression Ispagnac.
5. Seulement après validation, activer les écrans collaboratifs.

## Préparation des photographies (non raccordée)

Le module `src/photos.js` reconnaît les signatures binaires JPEG, PNG et WebP, refuse les déclarations MIME incohérentes et impose une limite initiale de 20 Mio. Il **ne constitue pas** un service d'import : aucun upload Drive, aucun décodage de dimensions, aucune transformation EXIF ou miniature n'est encore disponible. Les tests `tests/photos.test.mjs` portent uniquement sur ces validations élémentaires.

Les tests `tests/auth.test.mjs` simulent Identity Toolkit et Firestore pour vérifier les refus (projet Firebase erroné, jeton expiré, compte inactif, membre absent) et les droits des deux rôles. Ces simulations ne remplacent pas des tests d'intégration réels.
