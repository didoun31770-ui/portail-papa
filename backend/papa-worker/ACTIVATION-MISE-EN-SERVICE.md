# Mise en service contrôlée — activation Portail Papa

Statut : **NON DÉPLOYÉE / DÉSACTIVÉE PAR DÉFAUT**. Les souvenirs existants restent opérationnels.

## Pré-requis (opérations réservées à l'administrateur)

1. Dans Google Cloud, projet **atc-portails**, créer un compte de service **dédié exclusivement au provisionnement des membres du portail Papa**. Lui attribuer uniquement le rôle nécessaire pour créer et lire les documents Firestore du projet (un rôle IAM trop large est à éviter). Les règles Firestore client ne protègent pas les opérations effectuées avec les identifiants de service.
2. Générer sa clé JSON via l'interface sécurisée Google Cloud. **Ne jamais copier la clé dans GitHub, une conversation, un fichier du frontend ou les registres.** Vérifier que le champ `project_id` vaut `atc-portails`.
3. Dans les secrets du Worker Cloudflare **atc-papa-documents**, créer `GOOGLE_SERVICE_ACCOUNT_JSON` avec le JSON complet. Le secret doit être saisi directement dans Cloudflare. Ne pas l'ajouter au fichier `wrangler.toml` ni à une variable publique.
4. Vérifier la variable `FIREBASE_WEB_API_KEY` et les domaines autorisés dans Firebase Authentication, notamment `portal.papa.latelierdescuriosites.fr`.
5. **Ne pas définir `PAPA_ACTIVATION_ENABLED=true` avant les tests ci-dessous.** Le code de la nouvelle version du Worker doit être déployé séparément, uniquement après revue des tests et sauvegarde de la version opérationnelle.

## Scénario de validation

- Vérifier les tests GitHub Actions `Papa Worker checks` et les tests ressources.
- Tester la route de précontrôle **désactivée** : HTTP 503 attendu.
- Tester l'administration des invitations désactivée : HTTP 503 attendu.
- Vérifier les CORS pour le domaine public, sans élargir la liste des origines.
- En environnement de test contrôlé, créer une invitation pour une adresse de test, vérifier sa date d'expiration.
- Vérifier refus : code erroné, adresse différente, code expiré, adresse non confirmée, jeton Firebase invalide, compte déjà privilégié.
- Vérifier réussite : création Firebase, e-mail vérifié, écriture des deux documents Firestore, accès limité aux données du portail Papa.
- Tester reprise : erreur réseau après commit, second essai identique, tentative avec un autre UID.
- Vérifier le retour arrière : retirer `PAPA_ACTIVATION_ENABLED` ou définir `false` **ferme immédiatement les nouvelles activations**, sans désactiver les albums.
- Une fois tous les essais validés, activer explicitement `PAPA_ACTIVATION_ENABLED=true` et vérifier un compte invité réel.

## Limites connues

- Le précontrôle possède un quota **par adresse e-mail**, pas une protection complète par IP ou contre une attaque distribuée. Un contrôle supplémentaire en bordure Cloudflare est conseillé.
- Les invitations sans expiration sont refusées.
- La persistance de la reprise du navigateur est limitée à la session courante ; après perte de session, une reconnexion peut être nécessaire.
- Les tests simulés Firestore ne remplacent pas un test réel avec un compte de service.
- Les autorisations IAM de Google Cloud ne peuvent pas être configurées depuis ce dépôt.
- Aucun déploiement ne doit être considéré comme réussi sans vérification réelle du Worker et de l'accès au portail.

## Retour arrière

Désactiver `PAPA_ACTIVATION_ENABLED` dans Cloudflare, sans toucher à `PAPA_UPLOAD_ENABLED`, `PAPA_ALBUMS`, aux dossiers Drive ni à Firebase Authentication. Revenir au commit du Worker antérieurement validé si nécessaire ; ne pas effacer les comptes et documents existants sans audit.
