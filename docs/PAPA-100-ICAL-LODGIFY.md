# PAPA-100 — Préparation de l'import iCal Lodgify

Statut : **parseur et tests ajoutés au dépôt ; aucune synchronisation ni aucun blocage réel actif**.

## Code
- `server/lodgify-ical.mjs` : module JavaScript ESM destiné exclusivement à un backend. Il reçoit le texte ICS déjà téléchargé par un serveur, valide le calendrier, extrait les événements de journée entière, fusionne les plages adjacentes, ignore les événements annulés, retourne uniquement `start`, `endExclusive` et `lastOccupiedDay`. Aucune donnée voyageur transmise au navigateur.
- `tests/lodgify-ical.test.mjs` : tests Node.js via `node tests/lodgify-ical.test.mjs` (présents dans le dépôt, **non exécutés par cette livraison**).

## Règles
- Les dates `DTEND;VALUE=DATE` sont **exclusives** : un séjour 8→11 janvier bloque les 8, 9 et 10 janvier, pas le 11.
- Les périodes Lodgify sont des occupations professionnelles : ne pas les confondre avec les propositions familiales.
- Le calendrier doit bloquer toute période occupée et avertir si une réservation apparaît après une proposition familiale.
- Ne pas afficher de disponibilité certaine si l'import échoue ou si le cache est périmé.
- Les événements horaires, récurrents ou avec exceptions sont **refusés explicitement** par ce parseur initial pour éviter de produire de fausses disponibilités. Le flux réel Lodgify devra être vérifié avant activation ; enrichir le parseur si ces formats sont présents.

## Backend à développer
1. Déployer un service privé (par exemple Cloudflare Worker) avec URL iCal Lodgify en secret d'environnement, jamais dans le dépôt ni le frontend.
2. Télécharger le flux côté serveur, limiter taille et délais, parser et conserver la dernière version validée avec horodatage.
3. Servir uniquement les plages bloquées aux deux comptes Firebase autorisés, après vérification serveur du jeton et des UID.
4. Mettre en place fréquence de rafraîchissement, gestion des erreurs, cache périmé, tests de confidentialité et de bout en bout.
5. Le portail ne doit pas faire de `fetch` direct vers l'URL privée iCal.
6. Confirmer l'URL d'export iCal Lodgify et son format depuis l'espace utilisateur avant raccordement.

## Reprise
« Lire REGISTRE-REPRISE.md et docs/PAPA-100-ICAL-LODGIFY.md dans didoun31770-ui/portail-papa. Vérifier les fichiers server/lodgify-ical.mjs et tests/lodgify-ical.test.mjs, exécuter les tests, puis développer un backend isolé et authentifié pour l'import iCal. Ne jamais exposer le lien privé, ne jamais simuler des jours bloqués et ne pas activer l'agenda sans validation du flux réel. »
