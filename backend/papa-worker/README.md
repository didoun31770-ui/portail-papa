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

## Adaptateur Drive privé (non raccordé)

`src/drive.js` prépare l'upload multipart et la lecture privée Google Drive. Il exige un dossier racine Papa validé, des noms de fichiers générés côté serveur et un jeton OAuth **fourni par un composant serveur de confiance**. Avant lecture, il vérifie que le fichier appartient au dossier Papa ; aucune permission de partage public n'est créée. Les tests `tests/drive.test.mjs` simulent l'API Google Drive ; ils ne prouvent pas qu'un compte OAuth réel dispose des droits requis.

**Important :** ce module n'est pas encore appelé par les routes publiques du Worker. Il ne contient un module de renouvellement OAuth séparé mais non raccordé, aucun endpoint upload photo et aucune miniature. Ne jamais transmettre de jeton depuis le navigateur. Avant intégration, imposer la validation binaire `src/photos.js`, un mécanisme d'index atomique, le contrôle des dimensions et les protections anti-doublons.

## OAuth Drive Papa (module préparé, non actif)

`src/oauth.js` prépare le renouvellement du jeton d'accès Google Drive à partir d'un refresh token propre au Portail Papa. Variables **Cloudflare secrètes** : `PAPA_GOOGLE_CLIENT_ID`, `PAPA_GOOGLE_CLIENT_SECRET`, `PAPA_GOOGLE_REFRESH_TOKEN` ; variable de configuration `PAPA_DRIVE_ROOT_FOLDER_ID`. Ne pas recopier le refresh token ni les secrets d'Ispagnac. Le compte Google doit autoriser le scope minimal `drive.file` et avoir créé ou autorisé le dossier racine Papa ; un dossier créé manuellement hors périmètre de l'application peut ne pas être accessible avec `drive.file`.

Le module **ne crée pas** la première autorisation OAuth : elle nécessite une procédure interactive Google, à documenter et effectuer uniquement lors de l'installation. Il ne contient pas de credentials réels. Aucun endpoint public ne doit accepter ou exposer ces secrets. Les tests simulent l'endpoint de renouvellement ; ils ne prouvent pas que Google délivrera un jeton réel.

## Chaîne d'import (préparation hors ligne)

`src/upload.js` relie la validation de signature, le renouvellement OAuth **côté serveur** et l'adaptateur d'upload privé Drive. Elle produit un nom UUID, impose 20 Mio et retourne seulement les métadonnées (jamais le jeton OAuth). Cinq tests couvrent les refus avant appel réseau et la transmission correcte au dossier Papa.

**Ce n'est pas encore une fonctionnalité utilisable :** la chaîne n'est pas raccordée à une route HTTP, aucun dossier Drive réel n'est provisionné, aucun index photo n'est persisté, et aucun mécanisme de reprise/compensation n'existe en cas d'échec après transfert. Il faut ajouter quotas par utilisateur, vérification des dimensions et décodage sécurisé, dédoublonnage, stockage des miniatures et tests d'intégration avant activation.

## Index privé des photos

`src/photo-index.js` ajoute un index transactionnel Durable Object : 500 photos maximum par album et 250 par contributeur/album, unicité des IDs Drive dans un album, métadonnées publiques sans ID Drive. La route authentifiée `GET /v1/papa/albums/:id/photos` consulte cet index. La méthode interne `photos/register` existe dans le Durable Object mais **aucune route publique ne l'appelle** : pas d'ajout de photo possible tant que l'upload réel et sa compensation ne sont pas finalisés. L'index n'est pas encore une base de données de production.

## Compensation après transfert Drive (non raccordée)

`src/upload-transaction.js` orchestre un transfert Drive suivi de l'inscription à l'index. Si l'index échoue, `deletePrivatePhoto` vérifie l'appartenance du fichier au dossier Papa avant de le supprimer. Si la suppression échoue, le résultat exige une **réconciliation** ; la file durable d'incidents reste à construire. Ce mécanisme n'est pas atomique entre Google Drive et Durable Object et **ne garantit pas** l'absence de fichiers orphelins. L'album doit être vérifié avant le transfert, le Worker HTTP ne branche pas encore cette fonction et aucune photo réelle n'a été envoyée.

## File durable des orphelins Drive (préparation)

`src/reconciliation.js` conserve dans le Durable Object les transferts non indexés et non supprimés. Il gère l'idempotence, une limite de 1 000 incidents, les tentatives de réparation et un statut `manual_review` après 12 échecs. Les opérations `/reconciliation/enqueue`, `/reconciliation/list` et `/reconciliation/resolve` sont **internes au Durable Object**, jamais accessibles par les routes publiques. `src/upload-transaction.js` accepte un rappel `enqueueReconciliation` et signale `queued:false` si la mise en file échoue.

**À terminer avant activation :** fournir ce rappel depuis le Worker, ajouter un mécanisme de réparation planifié avec vérification Drive, gestion d'alertes en cas de file pleine et réconciliation manuelle. Aucune suppression automatique différée n'est encore déclenchée.

## Route d'import préparée — désactivée par défaut

`POST /v1/papa/albums/:albumId/photos` accepte un corps binaire brut (`Content-Type: image/jpeg`, `image/png` ou `image/webp`, `Content-Length` obligatoire, maximum 20 Mio). Le Worker vérifie d'abord le jeton Firebase, l'appartenance Papa, l'existence de l'album et les quotas ; il valide ensuite la signature binaire, utilise OAuth serveur et Drive, puis inscrit les métadonnées dans le Durable Object. Une suppression compensatoire et une mise en file d'incident sont prévues si l'indexation échoue.

**Verrou d'activation :** cette route répond `503 photo_upload_not_enabled` tant que `PAPA_UPLOAD_ENABLED` n'est pas exactement `true`. Ne pas activer ce drapeau avant configuration réelle OAuth/Drive, tests de charge et d'intégration, vérification des dimensions et de la sécurité des images, récupération des incidents et procédure de retour arrière. L'interface du Portail Papa n'appelle pas encore cette route ; aucun déploiement n'a eu lieu.

## Traitement différé des incidents (préparation)

`src/reconciliation-runner.js` lit au maximum 10 incidents en attente par passage, renouvelle le jeton OAuth serveur, retente une suppression uniquement dans le dossier Drive Papa et enregistre chaque résultat dans le Durable Object. `scheduled()` du Worker est **désactivé par défaut** : il nécessite `PAPA_RECONCILIATION_ENABLED=true` et un déclencheur cron Cloudflare explicitement configuré (exemple commenté dans `wrangler.toml.example`). Aucun cron réel n'est déployé.

**Points bloquants avant activation :** éviter les traitements concurrents par réservation/lease des incidents ; rendre la suppression idempotente après succès Drive si l'enregistrement du résultat échoue ; vérifier le statut de la file et prévoir une alerte si elle se remplit. Le runner et le cron n'ont été vérifiés qu'avec des simulations.

## Protection des traitements concurrents

La file dispose désormais d'une réservation transactionnelle `/reconciliation/claim` avec un jeton de bail (lease) unique valable cinq minutes. Un second traitement ne peut pas réserver un incident déjà attribué ; si le bail expire, une nouvelle réservation invalide le jeton précédent. Le retraitement considère comme résolu un fichier dont Google Drive confirme l'absence (HTTP 404 lors de la lecture des métadonnées), pour couvrir une suppression réussie dont l'accusé aurait été perdu. Les erreurs 403/5xx restent des échecs.

**Précaution restante :** le bail évite les doubles réservations, mais ne peut pas interrompre une requête Drive déjà lancée après expiration ; une nouvelle exécution pourrait donc agir en parallèle sur le même fichier. Ne pas activer sans test d'intégration de cette situation et supervision des incidents.

## Requêtes Drive lentes

La suppression compensatoire et la réconciliation utilisent désormais un signal d'abandon par requête Google Drive (`AbortSignal.timeout`, 20 secondes par requête, maximum configurable 60 secondes dans le code). Les deux étapes de suppression — lecture des métadonnées et `DELETE` — sont bornées. Avec un lot de dix incidents, une exécution séquentielle peut encore durer plusieurs minutes ; le bail de cinq minutes doit être confronté à cette durée et aux délais OAuth lors des tests réels. Le signal d'abandon ne prouve pas qu'une suppression distante n'a pas eu lieu ; le prochain passage gère le HTTP 404 comme une suppression déjà effective.

## Contrôle préliminaire des dimensions des photographies

`src/image-dimensions.js` lit les dimensions déclarées dans les structures PNG (IHDR), JPEG (SOF) et WebP (VP8X/VP8L/VP8) avant tout appel OAuth/Drive. Les fichiers sont refusés si leurs dimensions sont nulles, supérieures à 12 000 pixels par côté ou dépassent 40 millions de pixels. Cette lecture ne décode **pas** intégralement les images, ne garantit pas l'intégrité de tous les blocs ni la validité des CRC PNG ; un décodage complet et les contrôles EXIF/miniatures restent nécessaires avant mise en production. La route d'import reste désactivée.

## Vérification d'intégrité PNG

Le module `src/png-integrity.js` vérifie maintenant la signature PNG, l'ordre IHDR/IDAT/IEND, la cohérence des longueurs, l'absence de données après IEND et le CRC32 de **chaque chunk** avant tout accès OAuth ou transfert Drive. Il plafonne le nombre de chunks à 4096. Il ne décompresse pas les données IDAT : cette étape ne remplace donc pas un décodage complet ni une analyse EXIF. Les JPEG/WebP ne disposent pas encore d'un contrôle d'intégrité équivalent.

## Contrôle du conteneur WebP

`src/webp-integrity.js` vérifie la taille RIFF annoncée, les limites et alignements des chunks, l'unicité de la charge VP8/VP8L et la présence d'une charge image. Le contrôle s'exécute avant OAuth/Drive. Ce contrôle n'effectue pas le décodage complet des pixels ; les animations WebP à chunks ANIM/ANMF sans image principale sont refusées. Tests de fichiers WebP réels et de compatibilité restent nécessaires.

## Contrôle JPEG et EXIF

`src/jpeg-integrity.js` vérifie les limites des segments JPEG avant le premier SOF, refuse les segments tronqués et les en-têtes SOF en double, et limite les segments APP1 portant la signature EXIF à 256 Kio cumulés. Ce contrôle est appliqué avant OAuth/Drive. **Il ne décode pas les pixels, ne garantit pas la présence d'un scan complet et ne supprime pas les données EXIF/GPS**. Les métadonnées peuvent contenir des informations de localisation : définir une politique de confidentialité et une suppression/normalisation des EXIF avant activation des imports.

## Politique provisoire de confidentialité des images

Le module `src/image-privacy.js` applique une politique **de refus** avant OAuth et Drive : JPEG APP1/APP2/APP13, PNG chunks non explicitement autorisés (dont eXIf/tEXt/iTXt), WebP EXIF/XMP/ICCP et autres chunks non autorisés. Aucune métadonnée n'est prétendument effacée : les images concernées sont rejetées. Cela protège contre l'import involontaire de données GPS/identifiantes, mais risque de refuser de nombreuses photos de smartphone ; une normalisation/réencodage contrôlée sera nécessaire pour l'usage réel. Ce contrôle n'équivaut pas à un décodage intégral, et les uploads restent désactivés.

## État de livraison — 18 décembre 2026 (PAPA-166)

**Préparation logicielle uniquement, non mise en production.** Le texte historique de ce README décrit plusieurs étapes antérieures ; les mentions « non raccordé » ci-dessus ne reflètent pas toutes le code actuel.

- Import authentifié `POST /v1/papa/albums/:id/photos` implémenté, mais **bloqué** par `PAPA_UPLOAD_ENABLED` (désactivé par défaut).
- Journal préalable Durable Object, enregistrement Drive, compensation contrôlée et vérification de l'index privé implémentés.
- Récupération des intentions `reserved` (recherche par nom dans le dossier Papa) et `uploaded` (vérification de l'index) ; clôture automatique uniquement quand l'index confirme le fichier. Les fichiers non indexés sont **conservés pour examen**, jamais effacés par ce traitement.
- Purge des **seules** intentions clôturées, après 30 jours, optionnelle ; traitements planifiés désactivés tant qu'aucun cron et aucun drapeau explicite ne sont configurés.
- Les tests automatisés utilisent des simulateurs de Drive, OAuth, Firebase et Durable Object ; ils ne prouvent pas le fonctionnement sur les services réels.

### Bloquants avant ouverture aux membres

1. Créer le Worker Cloudflare Papa **distinct** et son Durable Object ; définir les secrets OAuth propres à Papa et un dossier Google Drive dédié accessible au scope `drive.file`. Ne pas recopier les secrets Ispagnac.
2. Effectuer un test d'intégration **réel** : connexion superadmin et contributeur, import JPEG/PNG/WebP sans métadonnées privées, contrôle des permissions, liste, lecture, incident réseau et restauration. Vérifier les coûts/quotas et les accès concurrents.
3. Vérifier en conditions réelles la **lecture HTTP authentifiée des octets** des photos privées (route préparée `GET /v1/papa/albums/:albumId/photos/:photoId`), et développer l'interface d'import et d'affichage : l'index et le transfert ne suffisent pas à rendre un album photo utilisable.
4. Mettre en place une procédure de normalisation des photos de téléphone (EXIF/GPS, rotation et miniatures). Aujourd'hui les images comportant des métadonnées sensibles sont refusées ; aucune transformation complète n'est fournie.
5. Contrôler la croissance du journal (plafond 1 000), traiter les entrées `uploaded` non indexées et les intentions `reserved` dont le fichier reste introuvable. Ces cas nécessitent un examen explicite ; ne pas activer de suppression automatique aveugle.
6. Valider le domaine, les CORS, les comptes Firebase et la configuration Cloudflare avant toute activation de `PAPA_UPLOAD_ENABLED`. Préserver le Worker Ispagnac et ses données.

**Aucune activation, aucun test Drive réel et aucune validation utilisateur finale ne sont revendiqués.**
