# PAPA-094 — Agenda collaboratif privé : audit de réutilisation Ispagnac

Date : 18/12/2026. Statut : **audit du code effectué ; backend Papa non déployé ; aucune synchronisation activée**.

## Sources vérifiées
- `didoun31770-ui/ispagnac-demo/js/sejours-famille.js` : interface calendrier, bandes de séjours, sélection arrivée/départ, souhaits, confirmations, suppression, WhatsApp.
- `js/firebase-family-stays.js` : lectures `stays` et `stayProjects`, écritures transactionnelles, vérification `checkMembership`, suppression par propriétaire.
- `js/calendar-dates.js` : contrôle de dates ISO et chevauchements demi-ouverts.
- `js/family-whatsapp.js` : préparation du message WhatsApp ; aucune émission automatique.
- `js/firebase-auth.js`, `js/firebase-config.js` : identité Firebase du projet Ispagnac.
- `firestore.rules` présent sur la branche principale : **ne décrit que /members/{uid} et refuse les autres accès**. Les règles réellement déployées ne sont pas établies par cette lecture. Ne pas déduire qu'un simple copier-coller fonctionne.

## Décisions d'architecture
1. Conserver les deux portails indépendants : **ne pas connecter Portail Papa aux collections Ispagnac `stays` / `stayProjects`**.
2. Prévoir un espace isolé `papa/calendarEntries/{id}` dans un projet Firebase distinct, ou un espace explicitement cloisonné par règles Firestore, après validation des comptes et droits d'administration. Préférence : projet Firebase Papa distinct pour éviter toute régression Ispagnac.
3. Deux identités explicitement autorisées (père et fils), emails vérifiés, UID autorisés côté règles serveur ; aucune adresse, UID, mot de passe ni clé privée dans ce dépôt public.
4. États `proposed`, `confirmed`, `cancelled` ; chaque entrée : `ownerUid`, `start`, `end`, `status`, `createdAt`, `updatedAt`, `confirmedBy` éventuel. Dates ISO validées serveur, `start < end`, dates non passées, limites raisonnables de durée.
5. Les deux personnes peuvent lire les propositions. La confirmation nécessite un acte explicite et une règle d'accord définie. Les suppressions/modifications doivent être autorisées selon une politique approuvée ; aucune suppression libre par défaut.
6. Les chevauchements ne sont pas des conflits de réservation hôtelière : signaler les propositions et accords, ne pas annoncer une disponibilité réelle sans source de calendrier.
7. WhatsApp : ouverture d'un message préparé, destinataire confirmé ultérieurement, jamais d'envoi automatique.
8. Réutiliser les fonctions pures de dates et le principe visuel du calendrier, pas les imports Firebase couplés au projet Ispagnac.
9. Ne pas déployer des règles permissives `allow read, write: if true` ni s'appuyer sur le masquage de l'interface.

## Tests de réception obligatoires
- Visiteur anonyme refusé ; compte tiers refusé ; deux comptes autorisés avec lecture/écriture conforme.
- Lecture croisée Papa/Ispagnac refusée ; collections Ispagnac inchangées.
- Dates passées, inversées, invalides, modification concurrente et doublons refusés.
- Proposition → message WhatsApp → confirmation ; rafraîchissement et reconnexion sur deux appareils ; suppression conforme aux droits.
- Rendu Android et PC, navigation, dates et couleurs, accessibilité clavier.
- Vérification de l'absence de Base64/Data URI et non-régression des albums, météo et carburants.

## Blocages réels
- Identités Firebase des deux participants et politique d'invitation à définir sans exposer de données personnelles.
- Accès d'administration au projet Firebase Papa / règles Firestore déployées non vérifié.
- Le calendrier actuellement visible sur `venir.html` n'est qu'un formulaire de proposition WhatsApp, sans stockage partagé.

## Reprise
« Reprendre PAPA-094 dans didoun31770-ui/portail-papa. Lire REGISTRE-REPRISE.md, REGISTRE-A-FAIRE.md et docs/PAPA-094-AGENDA-COLLABORATIF.md. Auditer l'état GitHub réel. Mettre en place un backend Firebase isolé pour deux participants autorisés ; reprendre uniquement les fonctions et UI pertinentes d'Ispagnac ; vérifier les règles serveur et la non-régression avant d'activer l'agenda partagé. Ne jamais présenter le formulaire WhatsApp comme un agenda synchronisé. »

## Décision utilisateur — simplification
La gestion des chevauchements est **hors périmètre** du Portail Papa. Ne pas importer `findConflicts`, `overlaps`, les alertes de conflit, les priorités ni les règles d'accord liées aux périodes communes d'Ispagnac. Plusieurs propositions peuvent concerner les mêmes dates sans blocage. Conserver seulement la validation des dates, les statuts proposé/confirmé, les droits d'accès et WhatsApp. Cette décision remplace toute mention précédente demandant des tests ou avertissements de chevauchement.

## Décision validée PAPA-096 — agenda à deux, sans approbation
L'agenda est un outil de rendez-vous entre exactement deux personnes, et non une réservation. Aucun circuit d'approbation, aucune notification aux autres membres, aucune gestion de chevauchement ni priorité. Deux statuts uniquement : `proposed` et `confirmed`. Chacun des deux utilisateurs autorisés peut créer, modifier, confirmer ou supprimer une entrée ; les droits sont équivalents. La confirmation est un changement de statut manuel après échange libre (téléphone/WhatsApp), sans consentement électronique requis. WhatsApp est facultatif. Conserver l'authentification privée, les dates valides et les protections serveur. Cette décision remplace les passages précédents relatifs à `cancelled`, `confirmedBy` obligatoire, à une politique d'approbation ou aux conflits.
