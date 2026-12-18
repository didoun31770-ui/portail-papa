# ATC Portails — mise en service contrôlée des règles Firestore

État au 18/12/2026 : **non déployé**. Le projet Firebase réel `atc-portails` conserve ses règles de production « deny all ».

## Ce qui a été validé
- Connexion e-mail/mot de passe depuis le Portail Papa réel : confirmée par le propriétaire.
- Règles candidates : `firebase/firestore.rules`.
- Tests automatiques de ces règles dans l'émulateur : **7/7 réussis** (GitHub Actions : https://github.com/didoun31770-ui/portail-papa/actions/runs/50316578644).
- Page de diagnostic en lecture seule : `version-b/compte.html` ; affichage de l'état du profil Firebase.

## Déploiement de phase 1 — opération manuelle dans Firebase Console
**Prérequis :** propriétaire connecté à la console Firebase du projet `atc-portails`, jamais au projet `ispagnac-famille`.

1. Vérifier dans **Authentication → Users** que l'utilisateur connecté au portail est le compte prévu.
2. Vérifier dans **Firestore Database → Data** que `users/BMxxC6aY9oYd9jhyYKugspIpxly2` contient `active: true` (booléen) et `role: "superadmin"` (chaîne).
3. Dans **Firestore Database → Rules**, conserver une copie des règles de production précédentes (deny-all).
4. Copier **intégralement** le contenu actuel de `firebase/firestore.rules` depuis le dépôt et cliquer **Publish**. Ne pas publier des extraits de règles.
5. Ouvrir `https://didoun31770-ui.github.io/portail-papa/version-b/compte.html`, se connecter avec le compte existant, cliquer **Vérifier mes droits Firestore**.
6. Résultat attendu : « Profil actif et rôle superadmin confirmés par Firestore. Les albums restent verrouillés. »
7. Si erreur, vérifier projet/UID/état et remettre les anciennes règles deny-all. Ne jamais assouplir les règles pour résoudre un problème de connexion.

## Portée de cette phase
- Les clients Firebase peuvent uniquement lire leur propre fiche et leur propre appartenance ; le superadministrateur actif peut lire les fiches et appartenances des autres utilisateurs.
- Aucune écriture client autorisée dans les rôles ou appartenances, y compris par le superadministrateur : opérations futures via backend avec vérification d'identité.
- Les albums, photos, commentaires et tous les autres chemins Firestore demeurent **refusés**.
- Aucune autorisation Google Drive n'est accordée par ces règles. Le Worker et ses contrôles d'accès devront être audités séparément.
- Les tests émulateur ne remplacent pas les vérifications réelles après publication.

## Retour arrière
Dans Firebase Console → Firestore Database → Rules, republier les règles précédentes :
```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```
Le portail public demeure consultable ; seules les lectures Firestore deviennent refusées.

## Prochaines étapes
- Confirmer l'affichage du diagnostic sur le site réel après publication des règles.
- Tester le refus de lecture pour un compte non habilité avant toute ouverture d'albums.
- Concevoir l'API backend vérifiant les ID tokens Firebase et les droits des contributeurs, avec journalisation des actions sensibles.
- Examiner l'accès au Drive et le stockage des photos ; ne pas exposer les images privées dans un dépôt GitHub public.
