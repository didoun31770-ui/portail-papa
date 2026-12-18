# Firebase ATC Portails — étape 1 : règles à tester, NON déployées

Fichier source : `firebase/firestore.rules`. **Ne pas publier sans test dans l'émulateur et validation du schéma.** Le projet Firebase en production conserve actuellement son verrouillage intégral.

## Périmètre
- Un utilisateur connecté peut lire uniquement son document `users/{uid}`.
- Un superadmin **actif** peut lire les documents utilisateurs et appartenances, sans pouvoir les écrire depuis le client.
- Un membre peut lire son document d'appartenance `portals/papa/members/{uid}`.
- Aucune écriture Firestore côté client n'est permise, y compris au superadmin.
- Albums, photos, commentaires, autres portails et chemins inconnus restent interdits.
- La fonction `papaMember()` est préparée mais **non utilisée pour ouvrir les albums** ; le modèle de photos et le backend doivent être validés auparavant.
- Le superadmin doit avoir son document `users/{uid}` actif et son rôle configuré manuellement depuis Firebase Console. L'appartenance Papa du père sera créée séparément après confirmation de son UID.

## Scénarios de recette à automatiser dans l'émulateur

| Identité | Opération | Résultat attendu |
|---|---|---|
| Anonyme | Lire `users/admin` | Refus |
| Admin actif | Lire `users/admin` | Autorisé |
| Admin actif | Lire `users/tiers` | Autorisé |
| Admin actif | Lister `users` | Autorisé |
| Admin actif | Modifier son rôle | Refus |
| Admin actif | Créer une appartenance | Refus |
| Contributeur actif | Lire `users/contributeur` | Autorisé |
| Contributeur actif | Lire `users/admin` | Refus |
| Contributeur actif | Lire sa propre appartenance Papa | Autorisé |
| Contributeur actif | Lister les membres Papa | Refus |
| Compte inactif | Lire les données d'un autre utilisateur | Refus |
| Compte tiers | Lire `portals/papa/albums/a` | Refus |
| Admin actif | Lire ou écrire `portals/papa/albums/a` | Refus |
| Contributeur actif | Lire ou écrire `portals/papa/albums/a` | Refus |
| Tout utilisateur | Écrire un chemin inconnu | Refus |

## Commandes de test prévues (poste de développement)
1. Installer `firebase-tools` et `@firebase/rules-unit-testing` dans un environnement de développement distinct.
2. Démarrer l'émulateur Firestore en chargeant `firebase/firestore.rules` (sans toucher à la production).
3. Initialiser les fixtures avec les règles désactivées **uniquement dans l'émulateur**, puis exécuter les scénarios ci-dessus.
4. Confirmer l'absence de droits supplémentaires, notamment sur les sous-collections et les autres portails.
5. Conserver les rapports d'exécution dans le registre avant toute publication.

**État : fichiers créés dans GitHub ; tests d'émulateur non exécutés ; production non modifiée.**
