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

## Décision PAPA-097 — intégration future des réservations Lodgify du pigeonnier
Objectif central : afficher dans l'agenda privé père/fils les périodes où le propriétaire ne peut pas organiser de sortie à cause de l'exploitation du pigeonnier de la Jalberterie. Prévoir une **source iCal Lodgify en lecture seule** (URL privée stockée côté serveur, jamais dans le JavaScript public ou le dépôt GitHub). Le flux fournit des **occupations externes**, distinctes des rendez-vous père/fils : ne jamais les transformer en propositions ni en réservations modifiables depuis Papa. Aucune écriture vers Lodgify.

Architecture cible : tâche backend planifiée ou endpoint serveur protégé télécharge et parse le .ics, normalise les dates (VEVENT, DTSTART/DTEND, événements journée entière, fuseau, récurrences si présentes), conserve la dernière synchronisation valide, et publie au client seulement les plages bloquées, sans nom de client, tarif, coordonnées ni description. Ne pas exposer l'URL iCal. Prévoir états d'erreur, ancienneté du cache et actualisation périodique ; ne jamais annoncer des dates libres sur la base d'un flux indisponible ou périmé.

Règle de blocage **à confirmer** : soit toutes les journées occupées, soit seulement les jours d'arrivée/départ (ménage, accueil), avec éventuelle marge. L'utilisateur veut pouvoir « condamner certains week-ends déjà utilisés ». Ne pas supposer que toutes les nuits réservées rendent automatiquement indisponible pour une sortie.

Si une proposition ou un rendez-vous confirmé devient incompatible avec une occupation importée, **signaler** le conflit Lodgify et empêcher de nouvelles propositions sur les jours bloqués, sans supprimer silencieusement le rendez-vous existant. Ceci ne réintroduit **pas** la gestion des chevauchements entre propositions père/fils, explicitement exclue par PAPA-095.

Prérequis : obtenir plus tard le lien iCal exact depuis le compte Lodgify, vérifier les possibilités d'export et la périodicité ; ne pas demander de le coller dans le dépôt ou une page publique. Intégration **non développée et non connectée à ce stade**.

## Décision PAPA-098 — règle de blocage confirmée
**Toute la durée du séjour réservé au pigeonnier bloque la possibilité d'accueillir le père à la Jalberterie**, et pas uniquement les jours d'arrivée et de départ. Motivation : visites de la maison et découverte de l'avancement des travaux, incompatibles avec l'accueil des voyageurs. À l'import iCal, interpréter les périodes d'occupation en respectant les conventions de dates du flux (notamment DTEND exclusif) ; présenter visuellement les jours effectivement indisponibles, sans inventer un jour bloqué supplémentaire. Refuser toute nouvelle proposition de visite chevauchant une occupation Lodgify ; si une réservation arrive après une proposition/confirmation existante, la signaler pour replanification sans supprimer automatiquement l'entrée familiale. Aucun chevauchement entre propositions familiales à contrôler. Décision applicable lors de la future connexion iCal, **non encore active**.
