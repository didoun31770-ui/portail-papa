# Contrat technique — Souvenirs collaboratifs (préparation)

## État
Ce document décrit l'interface à raccorder. Il ne constitue pas un backend actif et ne donne aucun droit d'accès. Le site GitHub Pages reste public : **ne jamais considérer une page masquée comme une protection des photos**.

## Réutilisation ATC Documents
Le Worker ATC Documents V0.6.4 et son OAuth Google Drive `drive.file` ont été signalés comme opérationnels pour Ispagnac. Son code source, ses routes et ses règles d'autorisation n'ont pas pu être localisés ni audités dans les dépôts accessibles lors de cette étape. **Ne pas réutiliser ses endpoints à l'aveugle.** Aucune clé OAuth, aucun jeton Firebase ni identifiant personnel dans le dépôt.

## Autorisations à implémenter côté serveur
- Authentification Firebase valide et vérification du jeton côté Worker.
- Liste explicite des deux UID autorisés (père et fils), stockée côté serveur.
- Toutes les routes de lecture et d'écriture privées vérifient l'appartenance au groupe familial ; refus par défaut.
- Isolation logique et physique des données du portail Papa, par exemple un dossier Drive dédié et un namespace Firestore dédié.
- Accès public au portail ≠ accès aux photos privées. Les 13 WebP actuellement dans le dépôt public sont déjà accessibles publiquement ; leur confidentialité ne peut pas être garantie sans migration et contrôle des accès.

## API proposée (non implémentée)
- `GET /papa/albums` : albums autorisés.
- `POST /papa/albums` : création (titre borné, validation serveur).
- `PATCH /papa/albums/{albumId}` : renommage.
- `GET /papa/albums/{albumId}/photos` : liste paginée.
- `POST /papa/albums/{albumId}/photos` : upload image, original Drive, miniature et affichage optimisés, métadonnées.
- `GET /papa/photos/{photoId}/image?size=thumb|display` : contenu authentifié ou URL signée courte.
- `GET /papa/photos/{photoId}/comments` : commentaires.
- `POST /papa/photos/{photoId}/comments` : commentaire attribué au compte connecté.
- `DELETE /papa/photos/{photoId}/comments/{commentId}` : suppression par auteur ou administrateur, après validation de la règle métier.

## Traitement photo
- Types autorisés et signatures binaires vérifiés côté serveur ; limites de taille, quotas et anti-doublons.
- Corriger orientation EXIF ; produire WebP de consultation et miniature sans supprimer l'original.
- Aucune image Base64 ni Data URI dans le code ou les réponses API.
- Les chemins Drive ne sont jamais construits librement par le client ; IDs et appartenance vérifiés côté serveur.
- Upload atomique ou nettoyage des objets partiellement créés en cas d'échec.

## Vérifications avant activation
1. Localiser le code et les routes du Worker réellement déployé ; confirmer son contrôle Firebase et ses scopes Drive.
2. Confirmer l'identité des deux comptes et les règles Firestore/Drive ; tester les refus anonymes et hors groupe.
3. Vérifier upload, commentaires, taille, orientation, erreurs réseau et reprise.
4. Préserver les albums historiques ; décider explicitement si les 13 photos déjà publiques doivent devenir privées.
5. Contrôler navigateur Android, accessibilité, liens, absence Base64/Data URI et non-régression de la version B.
