# REGISTRE-REPRISE — Portail Papa

## Contexte
Portail public destiné au père de l'utilisateur, distinct du portail Bruno. Source : Portail-Papa-V1.html remis le 18/12/2026. Adresse cible : portail.papa.latelierdescuriosites.fr. Domaine administré chez OVH.

## Architecture et décisions
Site statique, index.html, assets/css/style.css, assets/js/app.js, assets/images/*.webp. Deux logos WebP ont été extraits des data URI du HTML original, sans conversion d'image. JSON de profil inline conservé (non graphique), car le JavaScript le lit via l'élément #profile. Aucun Base64 graphique ni Data URI dans le livrable. Le site utilise localStorage pour des réglages locaux et des API publiques externes pour certaines fonctionnalités.

## État et validations
Version de livraison préparée V1. Contrôle syntaxique JS par node --check réussi. Vérification statique des ressources et absence de Base64 graphique prévue à la livraison. Aucun déploiement, DNS, certificat HTTPS ou test navigateur utilisateur confirmé à ce stade. Ne pas confondre préparation et publication. L'original HTML reste inchangé.

## Fichiers importants
- index.html : structure et données de profil
- assets/css/style.css : présentation
- assets/js/app.js : comportement
- assets/images/jal-logo.webp, sav-logo.webp : logos
- REGISTRE-A-FAIRE.md : travaux

## Prochaines étapes
Créer un dépôt dédié (pas dans le dépôt privé du pilotage), y déposer les fichiers, activer Pages si autorisé, créer le CNAME OVH approprié, vérifier HTTPS et tester sur navigateur réel. Vérifier la compatibilité GitHub Pages avec le nom à deux niveaux et envisager un sous-domaine à un niveau si nécessaire.

## Prompt de reprise
« Reprendre la publication du Portail Papa à partir de REGISTRE-REPRISE.md et REGISTRE-A-FAIRE.md. Vérifier le dépôt réel et l'état DNS avant modification. Site statique déjà refactorisé sans Base64 graphique ; cible portail.papa.latelierdescuriosites.fr. Ne pas redévelopper les fonctions existantes. Préserver l'original et les ressources séparées. Terminer publication GitHub Pages, OVH, HTTPS, tests navigateur et mises à jour des registres. »

## Évolution du 18/12/2026 — souvenirs
Publication GitHub Pages et DNS OVH validés par l’utilisateur, HTTPS confirmé OK. Rubrique « Nos moments ensemble » développée : lien depuis index.html, pages souvenirs/index.html, cascade-ars.html, via-ferrata.html et prochaine-sortie.html. CSS dédié assets/css/souvenirs.css, script galerie assets/js/souvenirs.js, albums encore vides. Pas de photos inventées, ni de liens publics directs vers le Drive. Dossiers Drive créés : Portails/Papa/Cascade d'Ars, Via ferrata Saint-Antonin, Prochaine sortie. Tests utilisateur et sélection des photos restent en attente. L’ancien état de publication ci-dessus est historique et remplacé par cette section.

## Prompt de reprise actualisé
« Ouvrir REGISTRE-REPRISE.md et REGISTRE-A-FAIRE.md dans didoun31770-ui/portail-papa. Vérifier la branche main et les pages souvenirs publiées, sans modifier les fonctionnalités historiques. Le domaine HTTPS est confirmé. Les trois pages souvenirs sont des structures sans photographies. Retrouver les photos dans Drive Portails/Papa, obtenir sélection et légendes, optimiser les images séparément en WebP et compléter assets/js/souvenirs.js. Contrôler absence de Base64, liens et non-régression avant validation. »

## 18/12/2026 — Préparation des galeries photos V1
Photos originales vérifiées dans Drive. Sélection retenue : 7 cascade d'Ars et 6 via ferrata. Versions WebP optimisées et script assets/js/souvenirs.js préparés dans le ZIP local `Portail-Papa-Photos-Selection-V1.zip` (7,6 Mo). Contrôle automatique : 13 ressources présentes, absence de Base64/Data URI. **Le ZIP n'a pas encore été transféré dans GitHub : galeries en ligne toujours vides.** La vidéo n'est pas intégrée. Après transfert des fichiers binaires dans `assets/images/souvenirs/`, remplacer `assets/js/souvenirs.js` avec la version du ZIP, puis vérifier les pages et tests de non-régression. Ne pas considérer les images comme publiées avant lecture GitHub et contrôle navigateur.

## 18/12/2026 — Liens Drive intégrés
L'utilisateur a confirmé les deux dossiers partagés en mode « Toute personne disposant du lien — Lecteur ». Liens ajoutés et commités aux pages `souvenirs/cascade-ars.html` et `souvenirs/via-ferrata.html`. Accès anonyme non testé indépendamment. Images WebP encore absentes du dépôt : le connecteur GitHub disponible ne permet pas de transmettre directement les octets du ZIP local. ZIP de livraison disponible dans la conversation, à téléverser via GitHub ; activer ensuite le JS de galerie du ZIP et tester 13 images.

## 18/12/2026 — Galeries activées
Les 13 images WebP ont été retrouvées dans le dépôt, mais sous `assets/images/assets/images/souvenirs/` (dossier imbriqué lors du téléversement). `assets/js/souvenirs.js` pointe temporairement sur ce chemin existant et affiche les 7+6 photos, chacune avec lien individuel vers l'original Drive. Contrôles de structure GitHub : 13 fichiers non vides, noms attendus, absence d'images Base64 dans le JS. **Contrôle en navigateur réel et vérification de déploiement GitHub Pages encore à faire**. À terme déplacer les fichiers dans `assets/images/souvenirs/` et ajuster le JS de façon atomique. Conserver les liens Drive des albums.

## 18/12/2026 — Prévisualisation indépendante publiée
Dossier `maquette/` ajouté sur la branche `main` avec `index.html`, `souvenirs.html`, `cascade-ars.html`, `via-ferrata.html`, `visites.html`, `outils.html`, `assets/css/style.css`, `assets/js/gallery.js`. Prévisualisation : https://didoun31770-ui.github.io/portail-papa/maquette/ . Les pages existantes à la racine restent inchangées. Galeries référencent les 13 WebP déjà sur GitHub via chemins relatifs `../assets/images/assets/images/souvenirs/`; originaux Drive accessibles par lien. Vérification statique : absence Base64 dans les fichiers créés ; 13 noms attendus déjà contrôlés dans le dépôt. Déploiement Pages, rendu navigateur et validation utilisateur restent à confirmer. Les outils de la maquette ne sont pas fonctionnels : liens vers le portail actuel. Prompt de reprise : « Reprends Portail Papa, lis REGISTRE-REPRISE.md et REGISTRE-A-FAIRE.md, vérifie le dépôt et la prévisualisation /maquette/, puis poursuis la refonte validée sans régression. »

## 18/12/2026 — Version B alternative, sans bascule production
Création sur `main` d'une version indépendante dans `version-b/` : accueil mobile-first vert profond, souvenirs réutilisant les 13 WebP existants, prochaine sortie, rubriques « Quoi de neuf chez nous ? » pour Jalberterie et Savignac-Mona, liens vers les sites officiels, emplacements des livrets, page actualités, formulaire de remarques. Source des nouvelles : `version-b/data/actualites.json` (posts vide intentionnellement, aucune actualité fictive présentée comme réelle). Les URL de livrets restent `null` tant que les adresses exactes ne sont pas vérifiées. Les remarques sont préparées et copiables, **non envoyées ni stockées**. Les outils historiques renvoient à la production, ils ne sont pas encore réintégrés. Pas de Base64/Data URI dans les nouveaux fichiers. Ancienne maquette `maquette/` et portail racine inchangés. Adresse candidate : https://didoun31770-ui.github.io/portail-papa/version-b/ . Déploiement Pages et rendu navigateur non vérifiés ; validation utilisateur attendue.

## Prompt de reprise — Version B
« Dans didoun31770-ui/portail-papa, lire les deux registres et vérifier l'état réel du dépôt. Préserver index.html et maquette/. Travailler dans version-b/ pour la nouvelle alternative. Vérifier la prévisualisation Pages, les liens, images et formulaires, compléter les URL des livrets vérifiés, créer les premiers articles confirmés et choisir la transmission des remarques. Préparer la mutualisation du flux JSON entre portails sans divulguer d'informations privées. Ne jamais utiliser de Base64 graphique ; valider avec l'utilisateur avant toute bascule. »

## 18/12/2026 — Correctif responsive actualités version B
Retour utilisateur smartphone : cartes Jalberterie et Savignac côte à côte, excessivement allongées. Correctif CSS dans `version-b/assets/css/style.css` : sous 760 px, `#news.twocol` passe en une colonne ; liens internes restent deux colonnes sauf écrans très étroits (<360 px). Aucun changement à la production ni aux données. Vérification navigateur smartphone et validation utilisateur encore attendues.

## 18/12/2026 — Version B.2 : mobilité réutilisée depuis Ispagnac
Source vérifiée : `didoun31770-ui/ispagnac-demo/js/mobility.js` et `css/mobility-loading.css`. Copie adaptée sous `version-b/assets/js/mobility.js` et `version-b/assets/css/mobility.css`. Nouvelle page `carburants.html` : thermique/électrique, filtre carburant/puissance/rayon, GPS/domicile/adresse libre, tri, liste/carte Leaflet, distance routière OSRM et animations jauge/batterie. `parametres.html` stocke une adresse domicile dans localStorage. Barre de navigation à cinq entrées, lien Google Maps vers 927 route de Saint-Grégoire, 82330 Varen. Version racine conservée. Développement commité, **tests en navigateur réel, API, GPS et validation utilisateur non effectués**. Les API publiques et tuiles Leaflet exigent une connexion ; la disponibilité des bornes n'est pas vérifiée.

## Prompt de reprise B.2
« Vérifier `didoun31770-ui/portail-papa`, lire les deux registres et tester `/version-b/carburants.html` sur smartphone. Contrôler carburants, bornes, animations, GPS, domicile, adresse libre, carte Leaflet et OSRM ; corriger sans modifier la version racine. Vérifier les liens de la barre fixe et l'absence de Base64/Data URI. Valider avec l'utilisateur avant toute promotion. »

## 18/12/2026 — Décision validée : Souvenirs collaboratifs (préparation)
L'utilisateur valide deux contributeurs : son père et lui-même. Tous deux doivent pouvoir créer des albums, importer des photographies et commenter les photos. Albums existants Cascade d'Ars (7 photos) et Via ferrata (6 photos) à préserver. Nouvelle expérience : galerie de miniatures, clic ouvrant un diaporama, navigation chevrons/swipe, commentaires sous photo, retour à la galerie. Nouvel album possible (ex. voyage en Égypte), avec création de dossier Drive via une API sécurisée et non un accès direct public. Originaux sur Drive ; miniatures et versions WebP optimisées séparées ; données et code séparés. Réutilisation envisagée du Worker ATC Documents existant, **non encore auditée ni confirmée compatible**. Les commentaires nécessitent un stockage persistant et une authentification/autorisation des deux contributeurs, à concevoir. Ne jamais embarquer de secrets Drive côté client. Version B.2, production racine, maquette et 13 images existantes à préserver. Aucun développement de cette évolution ni test utilisateur encore réalisé à cette étape.

### Prompt de reprise — Souvenirs collaboratifs
« Ouvrir didoun31770-ui/portail-papa et lire REGISTRE-A-FAIRE.md et REGISTRE-REPRISE.md. Vérifier état réel de main, version-b et les 13 photos. Implémenter sans régression les tâches PAPA-028 à PAPA-033 : deux contributeurs authentifiés père/fils, albums dynamiques, import original vers Drive par backend sécurisé, miniatures/affichage WebP séparés, galerie tactile, commentaires persistants. Auditer d'abord le Worker ATC Documents et ses autorisations, sans supposer ses API compatibles. Préserver la version racine et B.2 tant que tests et validation utilisateur ne sont pas obtenus. Vérifier systématiquement absence Base64/Data URI, liens, permissions et non-régression ; actualiser les deux registres à chaque étape. »

## 18/12/2026 — Première livraison technique : galerie tactile B
Ajout de `version-b/souvenirs/index.html`, `version-b/assets/js/albums.js`, `version-b/assets/css/albums.css`. Accueil B relié à cette galerie, version racine non modifiée. Les 13 photographies existantes sont affichées en miniatures (7 Ars, 6 via ferrata), avec diaporama, chevrons, glissement tactile, clavier, fermeture, compteur et zone de commentaires informative. Les actions créer/importer/commenter sont volontairement non actives : authentification et backend Drive non intégrés. Vérification logique des chemins relatifs effectuée par lecture des sources, mais **aucun test en navigateur réel, aucune validation utilisateur ni audit complet ATC Documents**. Le chemin imbriqué des images existantes reste utilisé. Suite : auditer Worker et modèle d'authentification, implémenter backend, vérifier déploiement, tests de sécurité et non-régression.

## 18/12/2026 — Météo dédiée en version B
Nouvelle page `version-b/meteo.html` avec `assets/js/weather.js` et `assets/css/weather.css`. Deux lieux explicitement définis : La Jalberterie (coordonnées déjà présentes dans le portail) et domicile du père lu dans la clé locale `portail-papa.home-address` de la page paramètres. Adresse complète géocodée via Nominatim, prévisions via Open-Meteo : conditions actuelles, prochaines heures et sept jours. Le lien Météo des services de l'accueil B ouvre la nouvelle page. L'utilisateur a parlé de trois boutons mais n'a nommé que deux lieux : aucun troisième lieu inventé, clarification ultérieure. Production racine inchangée. Aucun test API ni navigateur réel confirmé. Contrôler particulièrement précision du géocodage, erreurs réseau, ergonomie smartphone et cohérence de la navigation.

## 18/12/2026 — Préparation intégration sécurisée des souvenirs
Recherche du code ATC Documents dans les dépôts GitHub accessibles (dont `ispagnac-demo`) : aucune route source du Worker identifiée. Son fonctionnement antérieur ne suffit pas à garantir la compatibilité avec Portail Papa. Contrat API, règles d'accès, contrôle des originaux et plan de tests ajoutés à `version-b/CONTRAT-SOUVENIRS.md`. Aucune activation d'upload ou commentaires, aucune modification du Worker. **Point de vigilance : les 13 WebP présents sur GitHub public ne sont pas privés.** Prompt de reprise : « Lire les deux registres et `version-b/CONTRAT-SOUVENIRS.md`, localiser le code réellement déployé du Worker ATC Documents, auditer les routes et les droits, puis intégrer progressivement les albums et commentaires sans ouvrir l'accès aux tiers. »

## 18/12/2026 — Position de référence sur carte carburants et en-tête
Correction dans `version-b/assets/js/mobility.js` : cercle bleu distinct et libellé de la position de référence (GPS, domicile, adresse manuelle), tracé avant les marqueurs de stations ; carte affichable sans station dès que l'origine est connue, fitBounds et invalidateSize lors du passage en carte. L'origine domicile est relue depuis `portail-papa.home-address` lors de la recherche. Accès Réglages ajouté ou harmonisé dans les en-têtes B (accueil, carburants déjà équipés ; visites, actualités, souvenirs, météo) et pictogramme maison existant rendu explicitement décoratif dans le lien de retour accueil. **Aucun nouveau logo graphique définitif créé ni validé.** Version racine inchangée. Tests navigateur/API non effectués. Prochaines étapes : contrôler géocodage, carte sans résultat, permissions GPS, ergonomie smartphone ; proposer un logo distinct à validation.

## 18/12/2026 — Promotion version B comme référence
Validation explicite de l'utilisateur : la version B devient la référence. Modification effective de `index.html` à la racine en redirection vers `version-b/`, avec lien de secours ; archive HTML de l'ancienne page dans `archive-version-originale/index.html` (base href ../ pour les ressources). Anciennes ressources, pages et historique Git restent conservés. Le titre « Quoi de neuf chez nous ? » est remplacé par « Des nouvelles de chez nous » sur l'accueil et les actualités. Les liens de secours vers les fonctions historiques de l'ancienne page pointent désormais vers l'archive, pour éviter une boucle de redirection. Aucun test de domaine personnalisé, navigation mobile ou APIs externes n'a été exécuté ; **déploiement commité, pas encore validé fonctionnellement**. Prompt de reprise : « Lire les registres de portail-papa, contrôler la redirection racine vers version-b, tester l'archive et tous les liens, notamment contacts, disponibilités et recommandations, puis vérifier GPS, météo, galerie, carburants et non-régression sur smartphone. Remplacer les accès hérités après tests, conserver possibilité de retour arrière. »

## 18/12/2026 — Restauration charte écrue et logos domaines
Demande utilisateur : version B trop terne, réutiliser les logos historiques et la palette écrue de l'ancienne interface. Valeurs retrouvées dans `assets/css/style.css` : papier #f4efe5, cartes #fffcf5, vert #204837, beige #eadbb9. Adaptation de `version-b/assets/css/style.css` sans modifier la structure des pages. `version-b/assets/js/news.js` ajoute les logos existants `../assets/images/jal-logo.webp` et `../assets/images/sav-logo.webp` aux cartes Jalberterie et Savignac. Les fichiers graphiques originaux restent séparés, sans copie Base64. Développement commité, test navigateur et validation esthétique encore en attente. Prompt de reprise : « Vérifier les registres et la version B promue, contrôler sur mobile la palette écrue et les deux logos dans les cartes d'actualités, confirmer les chemins relatifs et contrastes, puis corriger sans régression. »

## 18/12/2026 — Version visible dans l'en-tête
À la demande de l'utilisateur, sous « PORTAIL PAPA », affichage uniforme de « Version 1.0.1 » sur les huit pages HTML principales de `version-b/` (accueil, carburants, météo, paramètres, actualités, souvenirs, visites, remarques). Ce numéro est un repère de livraison, pas une preuve de test fonctionnel. Penser à l'incrémenter sur chaque livraison, idéalement via une source commune ultérieurement. Contrôle de propagation GitHub Pages et navigateur encore à effectuer.

## 18/12/2026 — Logos absents sur appareil utilisateur
Signalement : logos Jalberterie et Savignac-Mona non visibles malgré intégration dynamique via `version-b/assets/js/news.js`. Vérification GitHub : `assets/images/jal-logo.webp` et `assets/images/sav-logo.webp` existent bien comme fichiers binaires. Hypothèse de cache JS/CSS ; ajout de suffixes de version `?v=1.0.2` sur les références CSS/JS dans accueil et actualités, numéro de version 1.0.2 synchronisé sur huit pages. Aucun test visuel réel réalisé ; si logos toujours absents, examiner réseau, chargement JS et DOM des cartes avant autre correction.

## 18/12/2026 — Galeries souvenirs B et logos
Retour utilisateur : logos visibles en 1.0.2 ; les réduire. Anciennes pages cascade d'Ars/via ferrata encore atteintes depuis l'accueil B. Correction : `version-b/index.html` renvoie vers `version-b/souvenirs/cascade-ars.html` et `via-ferrata.html`, deux pages dédiées utilisant le JS commun `assets/js/albums.js` filtré par `data-album` ; CSS `albums.css` impose deux colonnes, coins arrondis et diaporama au clic. Les 13 WebP existants restent à leur place. Logos actualités réduits dans CSS. Version 1.0.3 synchronisée sur les pages B. Non-régression et tests navigateur réels encore à faire. Prompt de reprise : « Contrôler version 1.0.3 sur smartphone, cliquer Cascade d'Ars et Via ferrata depuis accueil, vérifier les 7 et 6 miniatures, diaporama, retour, swipe et boutons, et les logos plus petits ; corriger toute anomalie et conserver les originaux. »

## 18/12/2026 — Bandeau supérieur fixe (1.0.4)
À la demande de l'utilisateur, `version-b/assets/css/style.css` applique `position:sticky;top:0` au bandeau `.top.wrap`, fond écru semi-opaque, léger flou, taille réduite et priorité d'empilement sous le diaporama. CSS rechargé avec `?v=1.0.4` sur dix pages HTML ; numéro 1.0.4 affiché. Développement commité, pas de test visuel réel. À reprendre : vérifier sur smartphone défilement, barre basse, absence de recouvrement, page albums et diaporama, puis ajuster si besoin.

## 18/12/2026 — Bleu ardoise validé (1.0.5)
L'utilisateur a explicitement validé la simulation du bloc « Bonjour Papa ! » en bleu ardoise. Intégration dans `version-b/assets/css/style.css` : fond #526B7A, boutons secondaires #3D5666, textes clairs et action principale ivoire. L'accueil recharge CSS via `?v=1.0.5` ; version affichée 1.0.5 sur les dix pages. Validation esthétique de la proposition obtenue ; contrôle du rendu réel après déploiement encore à faire. Ne pas modifier le reste de la charte écrue sans demande.

## 18/12/2026 — Carburants V1.0.6
Demande : relancer recherche automatiquement au changement de filtre (ex. rayon 30→15 km) et montrer prix + distance routière sur chaque marqueur de carte, même lorsque tri distance. Analyse : `version-b/assets/js/mobility.js` utilisait déjà la matrice OSRM pour filtrer et afficher la distance routière dans la liste et les popups, mais les tooltips permanents de la carte ne montraient que le prix ou la puissance. Correctif : `criteriaChanged()` appelle `search(true)`, changements de mode sans double appel, adresse temporisée 650 ms, suppression du basculement automatique domicile sur adresse vide, tooltip permanent combiné prix/puissance et km routiers. Séquence `seq` existante protège contre réponses périmées ; le tri continue à dessiner sans requête réseau. `carburants.html` recharge `mobility.js?v=1.0.6`, lien Souvenirs corrigé, numéro 1.0.6 harmonisé. Les requêtes OSRM demeurent soumises au service externe ; tests navigateur GPS, domicile, adresse, carburants/IRVE et nombreuses stations non réalisés. Prompt de reprise : « Lire les registres, tester Carburants 1.0.6 sur smartphone en changeant rayon et type sans loupe, vérifier prix et km routiers sur carte en tri prix et distance, annulation des recherches concurrentes et absence de régression. »

## 18/12/2026 — Carburants V1.0.7
Suppression demandée de la section `pageintro` (titre et paragraphe) dans `version-b/carburants.html` afin que le module de recherche apparaisse immédiatement sous le bandeau supérieur fixe. Titre HTML de l'onglet conservé. Commit effectué ; test mobile en attente. Version 1.0.7 affichée sur Carburants uniquement, autres pages restées à 1.0.6.

## 18/12/2026 — Accueil compact V1.0.8
L'utilisateur a validé le bandeau compact bleu ardoise « Bonjour Papa ! » avec icônes Téléphone et Itinéraire. Il a communiqué le numéro de téléphone et a explicitement autorisé son intégration sur le site public. Dans `version-b/index.html`, l'ancien encart volumineux (titre secondaire, paragraphe, grand bouton itinéraire, boutons appel et visite) est remplacé par un encart horizontal avec message court, lien `tel:+33619221858`, lien Waze existant et deux pictogrammes SVG inline (dessins vectoriels, sans Base64/Data URI). Les styles sont dans `version-b/assets/css/style.css`, version CSS 1.0.8. « Préparer une visite » reste disponible plus bas dans « Notre prochaine sortie ». Développé et commité ; tests réels sur smartphone, appel et Waze encore en attente. Prompt de reprise : « Vérifier accueil V1.0.8 sur téléphone, icônes et liens, responsive à 320 px, bandeau fixe, accès aux visites, puis contrôler l'absence de régression. »

## 18/12/2026 — Accueil V1.0.9, carte escapade
À la demande de l'utilisateur, l'encart « Notre prochaine sortie » trop différent de la charte est harmonisé : fond ivoire #FFFCF5, bordure écrue, accent bleu ardoise #526B7A, disposition compacte responsive. Texte proposé et intégré : « Notre prochaine escapade », « Et si on se retrouvait bientôt pour une belle journée ensemble ? », lien « Trouver une idée » vers `visites.html`. Fichiers `version-b/index.html`, `version-b/assets/css/style.css`, version CSS 1.0.9. Modifications commitées, validation esthétique utilisateur et tests réels en attente.

## 18/12/2026 — Portail Papa V1.0.10, tourisme intégré
Utilisateur valide l'intégration interne DATAtourisme Jalberterie depuis « Trouver une idée », sans renvoi externe. Création `version-b/tourisme.html`, `version-b/assets/js/tourisme.js`, `version-b/assets/css/tourisme.css`, mise à jour `version-b/index.html`. La page lit en lecture seule les bandes du manifeste public `https://didoun31770-ui.github.io/tourisme-mutualise/jalberterie/manifest.json`, avec filtre de rayon 10–60 km, recherche, catégorie, modes mosaïque/liste/carte Leaflet, lien d'itinéraire pour points géolocalisés. Aucune duplication de base, aucun secret ni ressource encodée. État : fichiers committés, validation navigateur/réseau réelle NON effectuée. Cette première intégration ne reprend pas encore les fiches détaillées, les médias et favoris du moteur complet Ispagnac ; à développer après vérification du schéma réel et des ressources existantes. Vérifier également l'URL de manifeste, la disponibilité CORS, la qualité des catégories et le chargement mobile. Prompt de reprise : « Lire les registres du Portail Papa et de tourisme-mutualise, vérifier V1.0.10 et son manifeste public en navigateur, adapter le schéma, réutiliser les fiches détaillées/médias/crédits et tester les 3 vues et filtres sans régression. »

## 18/12/2026 — Décision utilisateur : feuille de route « portail vivant »

**Choix validés, sans validation technique des développements futurs :**
1. Découverte renouvelée sur l'accueil, issue du catalogue Jalberterie.
2. Actualités familiales plus vivantes.
3. Météo discrète sur l'accueil pour préparer les visites.
4. Finalisation complète du moteur DATAtourisme intégré.

**Ordre technique retenu :** jalon 0 audit et sécurisation V1.0.10 ; jalon 1 terminer DATAtourisme ; jalon 2 découverte dynamique alimentée par ce moteur ; jalon 3 actualités ; jalon 4 météo compacte. Le choix de l'utilisateur ne vaut pas validation visuelle des nouvelles interfaces. Aucun changement de fonctionnalité livré lors de cette étape de planification.

**État réel inspecté dans main :**
- `version-b/index.html` V1.0.10 : lien « Trouver une idée » vers `tourisme.html`, sections souvenirs/actualités/services et accueil compact.
- `version-b/tourisme.html`, `assets/js/tourisme.js`, `assets/css/tourisme.css` : première intégration, catalogue externe mutualisé ; tests réels non confirmés, détails/photos/favoris non intégrés.
- `version-b/data/actualites.json` : deux domaines, `posts: []`, deux livrets non renseignés ; `assets/js/news.js` affiche cartes de domaines et derniers posts éventuels.
- `version-b/meteo.html` : page détaillée existante avec script `assets/js/weather.js` et Open-Meteo. Réutiliser ce script, ne pas créer un second moteur.
- Source tourisme : `didoun31770-ui/tourisme-mutualise`, exports territoriaux Jalberterie ; source historique UI `didoun31770-ui/ispagnac-demo`. Registres du moteur mutualisé décrivent la publication, mais URL et format de consommation doivent être validés en conditions réelles.

**Architecture proposée :** garder code JS/CSS séparé dans `version-b/assets/`, données éditoriales dans `version-b/data/`, photos et icônes dans les dossiers assets, chemins relatifs pour les ressources propres. Aucun Base64/Data URI. Une source de vérité pour le catalogue DATAtourisme, chargement progressif et gestion de panne, sans dupliquer les données ni toucher à la production Ispagnac. Ne publier aucune nouvelle familiale non confirmée. Conserver la version actuelle et rollback Git.

**Vérifications obligatoires par jalon :** tests syntaxe JS, vérification liens internes/ressources, scan anti-encodage, compatibilité schéma catalogue, CORS et disponibilité, filtres, cartes, navigation mobile, performance, non-régression des autres services ; distinguer CI réussie, navigateur testé et validation utilisateur.

**Prompt de reprise immédiate :**
« Reprendre didoun31770-ui/portail-papa sur main. Lire intégralement REGISTRE-A-FAIRE.md et REGISTRE-REPRISE.md, inspecter l'état GitHub réel et les registres de didoun31770-ui/tourisme-mutualise et ispagnac-demo. Décision validée : découverte renouvelée accueil, actualités plus vivantes, météo compacte et DATAtourisme complet. Commencer par PAPA-057 (audit public de V1.0.10), puis PAPA-058 (réutiliser le moteur complet sans régression), PAPA-059, PAPA-060, PAPA-061. Ne pas inventer données/articles, ne pas intégrer de Base64/Data URI, préserver rollback, tests et registres à chaque jalon. »

## 18/12/2026 — Carnet de projets basé sur les favoris DATAtourisme
Proposition utilisateur retenue : ne pas créer un carnet de projets autonome. Faire des favoris DATAtourisme le socle de « Nos envies de sorties » : sélection par cœur depuis une fiche, liste commune, statuts simples À découvrir / On prévoit d'y aller / Déjà visité, remarque facultative et lien vers fiche/photo/itinéraire. L'interface et les statuts sont une proposition à confirmer à la recette. Avant développement : auditer le système de favoris collectif déjà réalisé dans Ispagnac et les options d'authentification/stockage du Portail Papa. Un stockage local ne synchronise pas deux appareils ; ne pas exposer une base publique en écriture. Préserver les données de favoris et la séparation code/données, pas de duplication du catalogue. Ajouter cette fonction au jalon DATAtourisme après l'audit, avant les améliorations facultatives.

## 18/12/2026 — DATAtourisme : premier correctif V1.0.11
Audit documentaire du workflow `tourisme-mutualise/.github/workflows/test-publication.yml` : chemin public réel `https://didoun31770-ui.github.io/tourisme-mutualise/data/tourisme-index-60/jalberterie/`. La V1.0.10 utilisait une URL incorrecte `/jalberterie/`. Correction du chargement dans `version-b/assets/js/tourisme.js`. Ajout d'une page de fiche `version-b/fiche-tourisme.html` et script séparé `version-b/assets/js/fiche-tourisme.js`, récupérant l'index puis un détail par UUID, tentant d'afficher description, photos HTTPS distantes et crédits, itinéraire. Styles dédiés mis à jour, accueil et page tourisme passés à V1.0.11. Aucun changement de la base mutualisée, aucune duplication de médias, aucun Base64. **Attention : impossible de vérifier la disponibilité HTTP/CORS dans l'environnement de travail (résolution réseau indisponible). Les champs de l'index/détail doivent être comparés à un échantillon réel et le navigateur mobile testé avant de qualifier la fonctionnalité de validée.** Favoris partagés, filtres avancés, découverte quotidienne, actualités et météo toujours en attente. Prochaine action : vérification réelle du catalogue et du rendu puis ajustements, ensuite système de favoris.

## 18/12/2026 — DATAtourisme V1.0.12 : première gestion des favoris
Code publié : `version-b/tourisme.html` ajoute filtre « Nos envies de sorties » ; `assets/js/tourisme.js` ajoute cœur d'ajout/retrait, stockage local `portail-papa.tourisme.favoris.v1` par UUID, filtre favoris et protection contre latitude/longitude absentes ; `assets/js/fiche-tourisme.js` ajoute le même bouton aux fiches ; CSS et numéros de version mis à jour. Pas de Base64 graphique ni copie de la base touristique. **Important : favoris locaux au navigateur, non partagés entre Papa et Sylvain.** Synchronisation sécurisée via backend/permissions et audit de la solution Ispagnac encore nécessaires. Pas de test réseau HTTP ou navigateur réel effectué ; l'URL publique de la source est tirée du workflow CI du moteur mutualisé, sans vérification directe possible ici. Avant validation : vérifier schéma index/détail, photos, liens, console JS, carte, 10–60 km et non-régression. Ensuite compléter moteur, partage des favoris, découverte accueil, actualités et météo. Prompt : reprendre ces deux registres et PAPA-057 à 065, vérifier le site en navigateur, ne pas annoncer un partage déjà opérationnel.

## 18/12/2026 — V1.0.13 correction mosaïque et médias
Retour utilisateur confirmé : vues liste/mosaïque visuellement identiques, aucune photo. Cause CSS : règle mobile forçant une colonne en mosaïque ; cause JS : aucune image n'était demandée depuis la liste. Correctifs dans `version-b/assets/css/tourisme.css` (mosaïque responsive 2 colonnes, cartes à image et liste compacte distincte) et `version-b/assets/js/tourisme.js` (récupération différée des détails par chemin `row.detail`, `normalized.mediaCandidates`, première URL HTTPS et crédit, maximum 4 chargements concurrents, cache mémoire, repli sans photo). Version des pages accueil/tourisme V1.0.13. Pas de téléchargement local ni Base64. **Aucune validation HTTP ou navigateur réelle effectuée**, certaines fiches peuvent ne pas posséder de photo et les URL distantes peuvent être indisponibles. Vérifier le résultat sur mobile, comparer vues et inspecter les éventuelles erreurs ; si aucune photo n'apparaît, examiner les détails du catalogue et ses droits médias avant de conclure. Préserver la version précédente pour rollback.

## 18/12/2026 — DATAtourisme V1.0.14 : fiches et clic direct
Retour utilisateur : fiches non renseignées, demande de cliquer directement sur la photo ou le texte en mosaïque/liste. Inspection **réelle du schéma source** dans `didoun31770-ui/ispagnac-demo/data/tourisme-index-60/jalberterie/band-5.json` et détail `details/8fda1046-5ce8-330e-a8b0-61cab7145de4.json` (Les Jardins de Quercy) : index utilise `label`, `categories`, `taxonomy.groups`, `location.lat/lon`, `detail` ; détail utilise `normalized.name/description/shortDescription/mediaCandidates/addresses/phones/websites/extended`. Réécriture `version-b/assets/js/fiche-tourisme.js` selon ces champs (description, résumé, galerie, crédits, adresse, téléphones, thèmes, animaux, sites, itinéraire, favoris) ; `tourisme.js` catégorie via taxonomy, cartes intégralement cliquables en souris/tactile/clavier, boutons favoris et itinéraire indépendants, lien « Voir la fiche » supprimé. CSS fiche et interaction. Pages versionnées V1.0.14. Source de contrôle = export source Ispagnac ; **la version exacte actuellement déployée sur Pages et les images distantes n'ont pas pu être testées en navigateur**. Prochaine étape : test smartphone d'une fiche illustrée (Les Jardins de Quercy), vérification de l'URL de publication, des photos et de la navigation retour ; puis autres améliorations.

## 18/12/2026 — Décision de réutilisation du moteur Ispagnac
Suite au retour utilisateur (fiches/coordonnées/téléphone/site/géolocalisation et ergonomie liste-mosaïque-carte insuffisantes), identification vérifiée dans `didoun31770-ui/ispagnac-demo/index.html` du moteur existant `prototype-tourisme-v92/?explorer=1`. Source réelle `prototype-tourisme-v92/index.html` : boutons carte/mosaïque/liste, dialogue `#detail`, recherche, filtres, favoris, galerie. `prototype-tourisme-v92/app.js` (~79 Ko) : gère déjà la source mutualisée `https://didoun31770-ui.github.io/tourisme-mutualise/data/tourisme-index-60/{zone}/`, le paramètre URL `zone` acceptant `jalberterie`, et les favoris par zone. **Décision : cesser de réimplémenter le moteur en parallèle ; porter l'interface et ses dépendances depuis Ispagnac vers le portail Papa, en préservant la V1.0.14 pour rollback.** Migration non encore réalisée : inventorier les dépendances (CSS, gallery.js, images/icônes, liens et persistance), adapter la navigation et la charte, tester le rendu mobile et l'absence de régression avant publication. Ne pas annoncer le moteur repris tant que ce portage n'est pas terminé.

## 18/12/2026 — Portage moteur Ispagnac réalisé (pré-validation)
Fichiers copiés depuis `ispagnac-demo/prototype-tourisme-v92/` vers `version-b/explorer/` : index.html, app.js, gallery.js, v99.css, settings.css, mobile.css, v97.css, explorer.css ; style de base `prototype-tourisme/style.css` vers `explorer/base.css`. Le portail `version-b/tourisme.html` redirige désormais vers `explorer/?zone=jalberterie`. Ancienne interface V1.0.14 sauvegardée dans `version-b/tourisme-v1.0.14.html`. Adaptations : titre PORTAIL PAPA, territoire par défaut Jalberterie, source mutualisée conservée, collaboration Firebase Ispagnac désactivée pour éviter fuite de comptes et dépendances, stockage local `portail-papa` isolé, lien retour, manifest externe absent retiré. Contrôle statique : aucune Data URI/Base64 dans JS/HTML importés ; 7 imports Firebase restent dans des fonctions non déclenchées en mode Jalberterie, à nettoyer après audit. **Tests fonctionnels navigateur, réseau, photos, fiches, CSS et liens pas encore réalisés ; aucune validation utilisateur.** Vérifier notamment toutes les ressources externes, photos avec droits, filtres, fiches et favoris, puis corriger avant déclarer finalisé. URL : `https://portail.papa.latelierdescuriosites.fr/version-b/explorer/?zone=jalberterie`.

## 18/12/2026 — PAPA-070 photos absentes
Retour utilisateur : moteur Ispagnac bien meilleur mais toujours aucune photo. Inspection du code `explorer/app.js` : repli `localRoot` pointait **sur la même URL mutualisée** et n'apportait aucune redondance ; `observePhoto` ne réutilisait pas `loadPhotoInto`, privant la mosaïque du mécanisme de repli. Corrections : URL secondaire vers `https://didoun31770-ui.github.io/ispagnac-demo/data/tourisme-index-60/{zone}/`, utilisation de `loadPhotoInto` dans l'observateur, journal d'erreur, `gallery.js` tente les photos sans Referer puis avec Referer, cache bust scripts v2. Données de test source : `Les Jardins de Quercy` contient plusieurs `normalized.mediaCandidates` en HTTPS. **Limite : impossible de vérifier ici le HTTP du site Pages et des hébergeurs de photos, aucune garantie de chargement réel ; vérifier sur smartphone, contrôler erreurs réseau et droits de diffusion.** Aucun fichier image embarqué ni Base64.

## 18/12/2026 — PAPA-071 pictogrammes et miniatures
Cause démontrée : portage initial Ispagnac omettait entièrement `prototype-tourisme-v92/assets/icons/`. Les 21 SVG requis ont été copiés vers `version-b/explorer/assets/icons/` (catégories + phone/globe/navigation/location/origin/recenter/sort). La vue liste ne chargeait les miniatures que si `explorerMode` était vrai ; le Portail Papa est autonome, donc ce test a été retiré. `explorer/app.js` cache v3. Les mosaïques appelaient déjà `observePhoto`, mais l'affichage effectif dépend de la disponibilité des fichiers médias distants ; sur l'exemple Jardins de Quercy, `normalized.mediaCandidates` contient des liens `https://medias.hit.enaveyron.fr/...` avec `rightsVerified:false` : contrôler les autorisations avant tout stockage/republication. Pas de test navigateur réalisé. Vérifier la vue liste, mosaïque et la fiche, et analyser les erreurs réseau si les photographies restent absentes.

## 18/12/2026 — PAPA-072 filtres par défaut
Décision utilisateur : exclure d'office hébergements, services et autres des résultats DATAtourisme du Portail Papa, sans supprimer ces options. Modification `version-b/explorer/app.js` : `initialGroups` utilise une sélection par défaut excluant ces 3 groupes ; choix modifiés sauvegardés dans `localStorage` propre au portail `portail-papa:tourisme:categories:v1` et restaurés aux ouvertures suivantes. Boutons Tout cocher / Tout décocher et cases individuelles enregistrent la sélection. `explorer/index.html` charge app.js?v=4. **Pas encore testé en navigateur** ; vérifier que les trois cases sont décochées au premier accès et réactivables. Aucun changement dans le moteur Ispagnac source ni dans les données mutualisées.

## 18/12/2026 — PAPA-073 partage et sélection des favoris
Développé sur `version-b/explorer/` : bouton `Partager` sur les fiches touristiques (Web Share API, sinon copie du message ou dialogue de copie), lien profond avec paramètre `fiche`, chargement rayon 60 km à l'ouverture de ce lien et affichage automatique de la fiche après chargement ; bouton favori directement sur la fiche ; `Mon Top` en barre de filtres pour afficher les favoris personnels (tri alphabétique, pas de votes). JS app.js?v=5. **À tester en navigateur Android et sur URL publique** : chargement du lien partagé, partage WhatsApp/SMS, fiche détaillée, absence de régression. Le stockage des favoris demeure local à l'appareil. **Top 10 collectif non réalisé**, consigné PAPA-074 ; nécessite backend sécurisé et gestion des identités. Conserver source Ispagnac et V1.0.14 sauvegardée.

## 18/12/2026 — PAPA-075 Top 10 avec flèches
Utilisateur rappelle le modèle validé Ispagnac : trophée, favoris en liste, flèches haut/bas pour classer. Implémentation autonome dans `version-b/explorer/app.js` : `papaOpenTopEditor`, favoris du portail, maximum 10, flèches, retirer, enregistrer en localStorage `portail-papa:tourisme:top10:v1`, visualisation en liste dans l'ordre choisi. Bouton trophée en `explorer/index.html`, styles dans `explorer/explorer.css`. Cache JS v6, CSS v15. Pas de synchronisation multi-portails, ni tests navigateur réalisés. **Prochaine action** : recette Android, vérifier fermeture, sauvegarde, rechargement, affichage ordre et partage.

## 18/12/2026 — PAPA-076 personnalisation menu bas
Demande utilisateur : reprendre l'approche Ispagnac, personnaliser liens, ordre et icônes du pied de page depuis la roue crantée. Réalisation dans Portail Papa `version-b/assets/js/bottom-nav.js` (sans dépendance Firebase) : huit liens proposés, 1–5 sélectionnés, réorganisation par flèches, choix pictogrammes, sauvegarde locale `portail-papa:bottom-nav:v1`, réinitialisation. Branché sur neuf pages : index, parametres, carburants, meteo, actualites, souvenirs/index, souvenirs/cascade-ars, souvenirs/via-ferrata, tourisme. Styles dans `version-b/assets/css/style.css`, version nav2 ; JS v2. Les liens internes sont résolus relativement à la racine version-b à partir de l'URL du script, donc fonctionnent depuis les sous-dossiers. Les données restent propres à chaque appareil. **Tests statiques** : absence de Base64/Data URI dans JS, code de sauvegarde et limites inspectés. **À valider** : test sur smartphone, changement d'icône, ordre, réouverture, réinitialisation, navigation depuis souvenirs. Le moteur DATAtourisme `explorer/` conserve sa propre interface, pas de barre inférieure Portail Papa intégrée dans cet écran.

## 18/12/2026 — PAPA-077 / PAPA-078 thèmes et installation
Demande : six chartes personnalisables depuis roue crantée, logo et icônes assortis, sauvegarde/favoris navigateur, plein écran et installation PWA avec consignes. Développé directement sur main : `version-b/assets/js/theme-install.js` (préférence locale `portail-papa:theme:v1`, défaut bleu ardoise, six palettes, réglages, Fullscreen API facultative, partage/copie URL, consignes Android/iPhone, bouton `beforeinstallprompt` si supporté) ; `version-b/assets/css/themes.css`, six SVG `assets/icons/portail-{ardoise,sauge,terracotta,bordeaux,sable,nuit}.svg`, six `manifest-*.webmanifest`, `version-b/sw.js` (cache shell, réseau prioritaire), 9 pages reliées. Le changement de thème met à jour favicon et manifeste ; les couleurs CSS s'appliquent aux composants principaux. **Limites** : emojis d'origine non recolorables, couverture esthétique exhaustive à contrôler ; manifestes SVG seulement, installabilité réelle Chrome Android non testée ; DATAtourisme distant non disponible hors ligne ; aucune preuve de test navigateur ni d'installation. Contrôler ressources, contraste, retour en arrière, page réglages, icônes 192/512 PNG si nécessaire. Registres à jour. Prompt reprise : « Reprendre didoun31770-ui/portail-papa, lire REGISTRE-A-FAIRE.md et REGISTRE-REPRISE.md ; vérifier sur GitHub les commits PAPA-077/078 ; effectuer tests Android six thèmes, manifestes, SW, installation PWA et non-régression avant toute autre modification. »

## 18/12/2026 — PAPA-079 fermeture des réglages
Sur les neuf pages principales, `assets/js/bottom-nav.js?v=3` mémorise la dernière URL interne hors Réglages en `sessionStorage["portail-papa:last-page:v1"]`. Sur `parametres.html`, le lien en-tête Réglages devient « ✕ Fermer » et renvoie à cette URL ; si l'item Réglages est choisi dans la barre du bas, un deuxième clic a le même effet. À défaut de dernière page valide, retour Accueil. URL contrôlée même origine et préfixe `/version-b/` pour éviter redirection externe. **À valider** sur smartphone : ouvrir depuis Souvenirs/Carburants/Actualités, fermer, lancement direct Réglages et retour Accueil. Aucune modification du raccourci maison/Accueil.

## 18/12/2026 — PAPA-079 Réglages basculants
`version-b/assets/js/bottom-nav.js` v3 mémorise la dernière URL du portail hors `parametres.html` dans sessionStorage `portail-papa:settings-return:v1`. Sur Réglages, bouton supérieur « ✕ Fermer » et raccourci inférieur Réglages renvoient à cette URL ; repli sûr vers `index.html`. Contrôle de même origine et de chemin sous `version-b/` avant retour. Branché sur neuf pages, cache JS v3. Non testé sur smartphone ; vérifier les parcours de navigation et l'absence de régression.

## 18/12/2026 — PAPA-080 albums partagés
Utilisateur confirme : Papa et Sylvain doivent tous deux créer des albums et ajouter des photos aux albums existants. État constaté : `version-b/souvenirs/index.html` affiche bouton « Créer un album (bientôt) » désactivé ; `version-b/assets/js/albums.js` lit les photos statiques Cascade d'Ars (7) et Via Ferrata (6). Aucune écriture distante n'est actuellement raccordée. Décision : stockage collaboratif sécurisé via ATC Documents / Drive si faisable, deux identités autorisées, mêmes droits de création/ajout, auteur par photo, confirmation de suppression ; droits de suppression des photos de l'autre non décidés. Ne pas simuler une synchronisation locale comme partagée. Prochaine reprise : auditer Worker ATC Documents existant, droits et API Drive, puis implémenter sans casser albums historiques. Tests de bout en bout avec deux comptes indispensables.

## 18/12/2026 — PAPA-081 messages photos Ispagnac
Sources lues dans `didoun31770-ui/ispagnac-demo` : `js/family-albums.js` (messageBox, états working/outcome, progression et verrouillage fermeture pendant traitement), `css/message-box.css` (masques SVG animés), `css/contribution-dialog.css`, `js/atc-photo-optimize.mjs` (validation/optimisation, 10 photos par lot). Ressources copiées dans `portail-papa/version-b/assets/animations/` : album, photo, trash, paper, beacon, beaconrays (SVG externes). Portage isolé dans `assets/css/photo-messages.css` et `assets/js/photo-messages.js`, chargés sur les trois pages Souvenirs. API `window.PapaPhotoMessages.open({title,message,operation,working,progress,onCancel})`, retour `update(...)` et `close()`. **Non raccordé** à des opérations photos, car backend collaboratif PAPA-080 non encore intégré. Ne pas prétendre que l'import ou l'arrière-plan fonctionne. À faire : portage de la sélection, optimisation, traitement asynchrone réel, upload Drive, erreurs et tests multi-comptes, sans dégrader les albums historiques.

## 18/12/2026 — PAPA-082 début implémentation photos
Audit : Ispagnac `js/family-albums-api.mjs` utilise le Worker `atc-documents.wispy-dust-cc1c.workers.dev` avec Firebase ID token et routes `/family/photo-*`, spécifiques aux albums familiaux Ispagnac. Ne pas les utiliser directement pour Papa : autorisations et isolation à définir pour deux utilisateurs. Réemploi effectué de `js/atc-photo-optimize.mjs` en `version-b/assets/js/photo-optimize.mjs`. Nouveau `photo-prepare.mjs` branché sur `version-b/souvenirs/index.html` : sélection de 1 à 10 photos, validation des formats et tailles, boîte de message animée, progression des vérifications, compte-rendu. Aucun upload ni enregistrement réel ; UI l'indique clairement. `photo-messages.css` enrichi. Étapes suivantes : vérifier API Worker/identité Papa, créer espace de stockage isolé et endpoints autorisés, créer/ajouter albums, importation avec optimisation et messages d'avancement, deux comptes testés, contrôles sécurité, migration éventuelle albums historiques.

## 18/12/2026 — PAPA-083 sélection photos PC et smartphone
`version-b/assets/js/photo-prepare.mjs` accepte désormais les fichiers via input multiple (natif mobile/PC) ou glisser-déposer sur PC, avec même traitement de vérification, sans sauvegarde distante. CSS `photo-messages.css?v=2` et JS `photo-prepare.mjs?v=2` dans Souvenirs. Tests manuels PC/Android non effectués. Prochaine étape inchangée : API d'upload partagé isolée, deux contributeurs authentifiés, création albums et import effectif.

## 18/12/2026 — PAPA-084 préparation d'albums
`version-b/assets/js/album-drafts.js` crée des brouillons locaux via boîte de dialogue, valide titre, enregistre/supprime dans localStorage distinct du code, et indique clairement « non partagé ». Branché dans `version-b/souvenirs/index.html`. Le module `photo-prepare.mjs` continue de vérifier les photos sans upload. Aucun changement sur les deux albums historiques. **Non opérationnels** : création distante, ajout effectif de photos, synchronisation entre les deux utilisateurs, authentification. Prochaine reprise : auditer Worker ATC Documents et ses sources (API family/photo-* Ispagnac non réutilisable telle quelle), définir espace isolé Papa, autorisations deux comptes, puis connecter le composant message box aux transferts réels. Tests de bout en bout PC/Android nécessaires.

## 18/12/2026 — Registres de pilotage structurés
L'utilisateur demande trois registres : idées, reprise et feuille de route. `REGISTRE-REPRISE.md` préexiste et est conservé ; `REGISTRE-IDEES.md` et `REGISTRE-FEUILLE-DE-ROUTE.md` sont créés à la racine du dépôt. `REGISTRE-A-FAIRE.md` reste le registre opérationnel obligatoire. Roadmap R0–R5 : R2 audit Worker ATC Documents / stockage isolé Papa est la priorité ; R3 albums partagés non implémentés. Consulter systématiquement les quatre registres au début de la prochaine reprise. Prompt actualisé disponible dans la feuille de route.

## 18/12/2026 — PAPA-085 audit de sécurité
Audit du client `ispagnac-demo/js/family-albums-api.mjs` : Worker ATC Documents, Firebase `getIdToken()`, routes `/family/photo-*` ; contrôle client présent mais **ne prouve pas** l'isolation serveur. Recherche des sources Worker dans GitHub connecté infructueuse. Création de `docs/PAPA-085-STOCKAGE-PARTAGE.md` avec contrat d'isolation, autorisations, tests et prompt de reprise. Aucun déploiement serveur, aucun transfert Papa, aucune confirmation de sécurité backend. Prochaine action : retrouver la source du Worker réellement déployé ; ne pas réutiliser les routes Ispagnac sans vérification.

## 18/12/2026 — PAPA-086 simplification de Souvenirs
Demande utilisateur : pas d'encart de préparation ni de brouillons sur la page ; un bouton unique ouvre la message box. `version-b/souvenirs/index.html` n'inclut plus `album-drafts.js` ni `photo-prepare.mjs`, mais charge `photo-actions.js` (modal informative, aucune opération réseau). Les modules historiques restent dans le dépôt pour reprise technique, non chargés. **À réaliser après PAPA-085** : formulaire direct création/ajout, 10 photos max, optimisation en arrière-plan comme Ispagnac, animation avec état réel photo par photo (vérification, retraitement, transfert, confirmation). Les brouillons localStorage anciens ne sont pas supprimés, mais ne sont plus affichés. Tests PC/Android non effectués.

## 18/12/2026 — PAPA-087 vues des albums
Modification `version-b/souvenirs/index.html`, `version-b/assets/css/albums.css`, `version-b/assets/js/photo-actions.js` et création de `version-b/assets/js/album-views.js`. Barre compacte titre + bouton « + Nouvel album ». Vues `list` (une vignette + titre), `grid` (couverture par carte), `expanded` (toutes les miniatures historiques) ; choix enregistré en localStorage `portail-papa:album-view:v1`. Les albums et photos ne sont pas modifiés ; tests visuels Android/PC à effectuer. Le bouton ouvre toujours l'information de PAPA-086, sans import réel avant R2.

## 18/12/2026 — PAPA-088 barre unique Souvenirs
Titre « Nos souvenirs » masqué visuellement mais maintenu en h1 accessible. Barre horizontale : icônes Liste/Mosaïque/Étendue à gauche (aria-label et title), bouton « + Album » à droite. Modification `version-b/souvenirs/index.html`, `version-b/assets/css/albums.css` (cache v1.0.5), `version-b/assets/js/photo-actions.js` (suppression écrasement du libellé). Aucun changement aux 13 photos, aux albums, aux modes ou à l'upload. Tests navigateur mobile non effectués.

## 18/12/2026 — PAPA-089 à PAPA-091 : accueil et Venir
- Accueil `version-b/index.html` allégé : hero, souvenirs, escapade, cartes Jalberterie/Savignac-Mona ; suppression des gros blocs actualités et services. Nouvelle CSS `version-b/assets/css/home-visit.css`. Le moteur DATAtourisme reste accessible via `tourisme.html`.
- Trois raccourcis dans le hero : appel existant, WhatsApp via `api.whatsapp.com/send?text=...` **sans destinataire imposé** (numéro WhatsApp à confirmer avant lien direct), et nouvelle page `venir.html`.
- `version-b/venir.html` : météo existante `meteo.html`, Waze/Google Maps vers les coordonnées Jalberterie validées, WhatsApp de proposition de date. **Pas encore de calendrier réel** : aucune disponibilité inventée ou persistée.
- `version-b/jalberterie.html` et `version-b/savignac.html` : pages dédiées avec liens officiels et actualités ; médias/PDF et livrets non vérifiés donc pas de faux liens.
- `version-b/assets/js/bottom-nav.js` : `venir` pointe désormais sur `venir.html` au lieu du GPS externe ; correction d'une double déclaration const (bug de syntaxe potentiel). Versions du script passées à `?v=4` sur les pages principales.
- Tests : commits GitHub réalisés, **aucun test réel Android/PC, aucune validation utilisateur**. À vérifier : navigation et menu personnalisable, carte responsive, météo, liens externes, photos souvenirs, pages domaine, WhatsApp. Prochain développement : réemploi Firebase Ispagnac pour agenda privé à deux, après audit des règles de sécurité.

## 18/12/2026 — PAPA-092 météo intégrée à Venir
Création `version-b/assets/js/visit-forecast.js`, modification `version-b/venir.html` et `version-b/assets/css/home-visit.css`. Prévisions réelles Open-Meteo (5 jours, coordonnées Jalberterie), conditions, probabilité de pluie, min/max ; erreur explicite et lien vers `meteo.html`. Pas de clé API ni de données fictives. Commit GitHub réalisé, **chargement réseau et rendu mobile à vérifier par l'utilisateur**. Calendrier collaboratif toujours en attente d'authentification sécurisée.

## 18/12/2026 — PAPA-093 préparation agenda privé
Création `version-b/assets/js/visit-proposal.js` ; formulaire intégré à `version-b/venir.html`, CSS `home-visit.css`. Choix arrivée/départ, vérification des dates, texte facultatif, prévisualisation, ouverture WhatsApp avec message préparé (aucun destinataire ni envoi automatique). **Ce n'est pas encore un agenda collaboratif : pas de Firebase, pas de disponibilité connue, pas de sauvegarde.** Réutilisation du calendrier Ispagnac et authentification privée à deux toujours à auditer et développer ; éviter de brancher les règles Ispagnac directement sur Papa. Tests mobile/WhatsApp à valider.

## 18/12/2026 — PAPA-094 audit réel Ispagnac
Audit direct GitHub de `js/sejours-famille.js`, `js/firebase-family-stays.js`, `js/calendar-dates.js`, `js/family-whatsapp.js`, `js/firebase-auth.js` et `firestore.rules` d'Ispagnac. Les composants de calendrier et de préparation WhatsApp sont réutilisables, **mais les fonctions Firestore sont couplées à Ispagnac**. Le `firestore.rules` de la branche consultée refuse par défaut les autres collections ; il ne prouve pas l'état des règles déployées. Décision : ne pas brancher Papa sur `stays` et `stayProjects` d'Ispagnac. Plan de sécurité, modèle de données, tests et prompt de reprise : `docs/PAPA-094-AGENDA-COLLABORATIF.md`. Aucune connexion backend ni authentification Papa mise en service. Étape suivante : obtenir/valider un espace Firebase Papa isolé et les deux comptes autorisés avant toute synchronisation.

## PAPA-095 — décision validée
L'utilisateur exclut la gestion des chevauchements. Ne pas reproduire les conflits, avertissements ou règles de priorité du calendrier Ispagnac. Seuls dates valides, propositions, confirmations, WhatsApp et sécurité d'accès restent dans le périmètre. Voir docs/PAPA-094-AGENDA-COLLABORATIF.md.

## PAPA-096 — simplification validée
Agenda privé à deux, **sans approbation**. Chacun peut créer, modifier, confirmer et supprimer les rendez-vous, deux statuts proposé/confirmé, WhatsApp facultatif. Aucun chevauchement à gérer. Cette décision prévaut sur les exigences d'accord, de conflits et de permissions asymétriques décrites antérieurement. Backend Firebase isolé toujours à réaliser.

## PAPA-097 — nouveau besoin métier validé
Le calendrier père/fils devra intégrer ultérieurement le flux iCal de réservation Lodgify du pigeonnier pour bloquer les jours incompatibles avec des sorties. Source en lecture seule, lien iCal privé côté serveur, affichage de périodes « indisponible » sans données voyageurs. Règle métier à préciser : toutes les dates réservées ou seulement arrivées/départs. Les conflits avec Lodgify sont à signaler ; toujours aucune gestion de chevauchement entre propositions familiales. Voir `docs/PAPA-094-AGENDA-COLLABORATIF.md`. **Aucune connexion Lodgify effectuée.**

## PAPA-098 — décision métier confirmée
Bloquer **toute la période d'occupation** du pigeonnier issue du futur iCal Lodgify, car la visite du père à la maison inclut la découverte des travaux. Pas seulement les arrivées/départs. Respecter les dates de fin exclusives iCal ; les nouvelles propositions sont empêchées pendant l'occupation ; un rendez-vous existant devenu incompatible est signalé, non supprimé. La connexion Lodgify reste à développer.

## 18/12/2026 — PAPA-099 calendrier visuel local
Création `version-b/assets/js/visit-calendar.js` : calendrier mensuel accessible avec sélection de deux dates, navigation par mois, dates passées désactivées, synchronisation des champs de `visit-proposal.js`. `version-b/venir.html` et `version-b/assets/css/home-visit.css` mis à jour. Date du jour calculée dans le fuseau Europe/Paris. **Pas de flux Lodgify ni de stockage Firebase actif** ; aucun jour affiché ne constitue une disponibilité garantie. Règle PAPA-098 (bloquer toute durée des réservations du pigeonnier) à implémenter lors du raccordement. Rendu Android, JS et non-régression à vérifier.

## 18/12/2026 — PAPA-100 parseur iCal Lodgify préparé
Ajout `server/lodgify-ical.mjs`, `tests/lodgify-ical.test.mjs`, `docs/PAPA-100-ICAL-LODGIFY.md`. Parseur serveur ESM sans accès réseau, événements journée entière, DTEND exclusif, fusion des plages, annulations ignorées, refus explicite des formats horaires/récurrents non pris en charge. **Tests présents mais non exécutés ; pas de backend, pas d'URL iCal ni de synchronisation réelle ; aucune indisponibilité affichée.** Suite : exécuter les tests, vérifier le flux réel Lodgify, connecter un backend privé et les deux comptes autorisés avant toute activation.

## 18/12/2026 — PAPA-101 accueil compact validé pour mise en œuvre
Demande : accueil Version B visible sans défilement, retirer le footer « Portail Papa · Notre espace familial. », réduire les espaces entre souvenirs et prochaine escapade, **conserver impérativement les deux logos miniatures Jalberterie et Savignac-Mona**. Modifications GitHub : `version-b/index.html` (classe `home-screen`, footer supprimé, CSS v5), `version-b/assets/css/home-visit.css` (styles ciblés sur accueil, grilles souvenirs et domaines à 2 colonnes, logos conservés, densité adaptative selon hauteur). Autres pages non modifiées. **Validation réelle sur smartphone et tests de non-régression non exécutés**, aucune garantie de zéro défilement pour toutes les hauteurs/polices. URL : https://portail.papa.latelierdescuriosites.fr/version-b/

## PAPA-102 — rééquilibrage accueil après capture Android
Capture utilisateur : zone vide importante entre cartes d'actualités et menu inférieur ; photos souvenirs et cartes domaines trop comprimées. CSS `version-b/assets/css/home-visit.css` complété par des règles mobiles `max-width:680px` et `min-height:740px` : photos 130–195px selon hauteur, marges plus généreuses, bandeau escapade plus aéré, cartes domaines 83px min et logos 52px ; écrans plus bas gardent le compact. Cache CSS accueil passé à v6 dans `version-b/index.html`. **Aucun test visuel réel après modification ; validation utilisateur attendue.**

## PAPA-103 — choix d'origine Carburants
Sur demande utilisateur, le module Carburants ne lance plus automatiquement la géolocalisation au chargement. Ajout `version-b/assets/js/mobility-origin-dialog.js` : dialogue natif à trois choix (GPS, domicile mémorisé sous `portail-papa.home-address`, adresse libre), rappel d'autorisation de localisation, saisie/modification de domicile persistée en localStorage et visible dans `parametres.html`, adresse libre non persistée, bouton « Départ… » pour changer d'origine. Le choix déclenche l'événement change du sélecteur d'origine existant et sa recherche automatique ; les filtres et vues existants sont conservés. Modifiés : `version-b/assets/js/mobility.js` (retrait du démarrage implicite), `version-b/carburants.html` (chargement JS et cache CSS), `version-b/assets/css/mobility.css` (dialogue). **Tests smartphone/GPS/API et non-régression non exécutés.** Attention : la recherche de domicile utilise le géocodage externe GéoPF, mais le texte d'adresse reste stocké localement.

## PAPA-104 — origine Carburants conditionnelle
Décision utilisateur : tant qu'aucune adresse domicile n'est enregistrée, ouvrir le dialogue de choix d'origine à l'entrée dans Carburants. Dès qu'une adresse est mémorisée dans Réglages (clé locale `portail-papa.home-address`), ne plus ouvrir automatiquement le dialogue ; sélectionner systématiquement `home` comme origine à chaque chargement et lancer automatiquement la recherche avec les préférences carburant/rayon déjà conservées. Bouton « Départ… » toujours disponible pour choisir ponctuellement GPS ou adresse libre. Implémentation : `version-b/assets/js/mobility.js`, `version-b/assets/js/mobility-origin-dialog.js`, cache scripts v1.0.8/v3 dans `version-b/carburants.html`. **Tests réels et validation utilisateur en attente.** Le domicile reste enregistré localement sur cet appareil, non synchronisé entre appareils.

## PAPA-105 — accueil Actualités simplifié
`version-b/actualites.html` refondu : suppression du titre « Des nouvelles de chez nous », sous-titre, bloc « Les articles » et footer « Version B expérimentale ». Suppression du chargement `news.js`/`articles.js` sur cette page (fichiers conservés, aucune suppression de données). Deux cartes avec logos locaux `../assets/images/jal-logo.webp` et `../assets/images/sav-logo.webp`, destinations **identiques** à celles des cartes d'accueil : `jalberterie.html` et `savignac.html`. Styles dédiés dans `version-b/assets/css/home-visit.css?v=7`. Les pages détaillées demeurent inchangées. **Tests mobile/non-régression non exécutés ; validation utilisateur attendue.**

## 18/12/2026 — V1.0.7, carrefour Actualités
Décision utilisateur validée et implémentée dans `version-b/actualites.html` et `version-b/assets/css/style.css` : deux cartes superposées, logos WebP existants agrandis, liens directs vers sites officiels, boutons d'accès aux pages détaillées Jalberterie/Savignac. Les livrets restent visiblement « À venir » et non cliquables, leurs URL étant encore nulles dans `data/actualites.json`. Modification commitée sur main, ancienne version récupérable via Git ; aucune ressource graphique Base64 ajoutée. Contrôle navigateur smartphone, propagation Pages et liens externes encore à valider. Prochaine action : vérifier les deux URL des livrets et effectuer recette Android.

Prompt de reprise : « Lire les deux registres dans didoun31770-ui/portail-papa. Vérifier V1.0.7 sur version-b/actualites.html : deux cartes verticales, logos, sites officiels et accès aux actualités. Tester smartphone et non-régression. Rechercher les URL officielles des livrets avant activation. »

## 18/12/2026 — V1.0.8 Actualités plus aérées
Suite à capture Android V1.0.7, augmentation ciblée des espaces internes des cartes, entre les cartes, autour des identités et des actions ; logos légèrement agrandis. `version-b/assets/css/style.css` et `version-b/actualites.html` modifiés avec cache CSS renouvelé. Aucun lien ni contenu métier modifié. Commit GitHub effectué ; validation visuelle Android et non-régression restent à confirmer.

## 18/12/2026 — PAPA-109, défilement complet des photos Souvenirs
Capture Android : la dernière rangée de photos est masquée par la barre de navigation inférieure fixe. Ajout de `padding-bottom:calc(110px + env(safe-area-inset-bottom, 0px))` sur `.album-list` dans `version-b/assets/css/albums.css`, sans modifier le contenu ni la disposition des photos. Cache CSS renouvelé dans `version-b/souvenirs/index.html` et `version-b/souvenirs/via-ferrata.html`. Commits GitHub effectués ; test sur Android et les trois modes d'affichage à valider.

## 18/12/2026 — PAPA-110, retrait du bouton Départ…
Dans `version-b/assets/js/mobility-origin-dialog.js`, suppression de l'injection du bouton « Départ… » dans `.mob-compact`. La boîte de choix d'origine et son écouteur `mobility:origin-request` sont conservés ; le sélecteur natif d'origine reste en place. Cache JS incrémenté v4 dans `version-b/carburants.html`. Vérifier sur Android première visite sans domicile, sélection domicile mémorisé et changement d'origine ; non-régression non exécutée.

## 18/12/2026 — PAPA-111, fin de défilement pages domaines
Capture Android : le dernier bloc « Partager une remarque » est masqué par la barre fixe. Ajout d'une classe de page `domain-detail-page` à `version-b/jalberterie.html` et `version-b/savignac.html` ; règle CSS ciblée dans `version-b/assets/css/home-visit.css` : `padding-bottom:calc(120px + env(safe-area-inset-bottom, 0px))` sur `main.wrap`. Cache CSS passé à v8. Aucun autre contenu ni lien modifié. Vérification réelle Android en attente.

## 18/12/2026 — PAPA-112, défilement complet Venir me voir
Application de la classe CSS `domain-detail-page` à `version-b/venir.html` pour réutiliser le dégagement de 120px + safe-area déjà présent dans `home-visit.css` (PAPA-111). Cache CSS actualisé à v8. Calendrier, météo, itinéraires et JS inchangés. Validation Android en attente.

## 18/12/2026 — PAPA-113, nettoyage des mentions expérimentales
Audit des pages HTML principales de `version-b/` (Météo, Remarques, Accueil, Actualités, Carburants, Venir, Jalberterie, Savignac, Paramètres, Tourisme, Souvenirs et albums historiques). Suppression des deux pieds de page « Version B expérimentale » dans `meteo.html` et `remarques.html` ; retrait de « Version B » dans l'en-tête des pages `venir.html`, `jalberterie.html`, `savignac.html` et dans le titre navigateur de `index.html`. Conservation des mentions utiles concernant les prix carburants et les originaux des photos. Modifications commitées ; contrôle visuel et exploration exhaustive des sous-pages non réalisés.

## 18/12/2026 — ATC Portails, initialisation administrateur
L'utilisateur a confirmé la création du compte Authentication et du document Firestore `users/{uid}` avec `role=superadmin` et `active=true`. Règles Firestore toujours `allow read, write: if false` ; aucun droit effectif et aucune connexion du site au backend n'ont été testés. Décision validée : père et fils disposent de droits égaux sur les souvenirs Papa, administration générale réservée au superadmin. Contrat de conception : `docs/ATC-PORTAILS-AUTORISATIONS.md`. Aucun déploiement de règles ni création de compte père effectué.

Prompt de reprise : « Lire les deux registres et `docs/ATC-PORTAILS-AUTORISATIONS.md` ; vérifier l'état réel du dépôt et de Firebase. Préparer les règles par portail et leurs tests sans ouvrir Firestore avant validation ; préserver la version B et Ispagnac. »

## 18/12/2026 — PAPA-115, règles Firestore étape 1 préparées
Création de `firebase/firestore.rules` et `firebase/TESTS-SECURITE.md` dans le dépôt. Règles restrictives : lecture de son profil, lecture globale pour superadmin actif, lecture de sa propre appartenance, aucune écriture client, aucun accès albums/photos/commentaires. **Aucun test d'émulateur exécuté, aucun déploiement Firebase, aucun changement de l'interface Version B.** Les règles de production restent deny-all. Prochaine action : implémenter/exécuter les tests automatisés d'émulateur avant toute publication.

## 18/12/2026 — PAPA-116, tests automatisés préparés
Suite Node `firebase/tests/firestore.test.mjs` avec tests d'accès anonyme, admin, contributeur, compte désactivé, escalade, isolation albums et portails ; configuration `firebase.json`, `package.json` et aide `firebase/package-info.md`. **Aucune exécution réussie confirmée : dépendances Firebase CLI et émulateur absents de l'environnement courant.** Production deny-all inchangée. Prochaine action : installer dépendances et lancer `npm run test:rules`, corriger tout échec, puis envisager déploiement contrôlé.

## 18/12/2026 — PAPA-117, exécution réelle des tests Firestore
GitHub Actions `.github/workflows/firebase-security.yml` lancé automatiquement (run `50316578644`, job `155208116307`) ; émulateur Firestore local, Node 22 et Java 21. **Résultat vérifié dans les journaux : 7 tests, 7 réussites, 0 échec, code de sortie 0.** Refus d'accès anonymes, escalade, séparation des rôles et verrouillage des albums validés pour les scénarios écrits. Aucun déploiement Firebase, règles de production toujours deny-all. L'audit du Worker et des photos, les tests de comptes réels et l'intégration restent en attente. Lien : https://github.com/didoun31770-ui/portail-papa/actions/runs/50316578644

## 18/12/2026 — PAPA-118, page de connexion préparée
Page `version-b/compte.html`, `version-b/assets/js/account.js`, `version-b/assets/css/account.css`, lien depuis Réglages. Authentification e-mail/mot de passe via SDK Firebase client ; affiche l'état connecté sans prétendre autoriser l'accès aux albums. Google non proposé tant que liaison des comptes au même UID non auditée. Aucune écriture Firestore, aucune publication des règles, aucune activation des souvenirs privés. **Tests fonctionnels navigateur/Android et domaine réel non exécutés.** Prochaine étape : tester connexion existante, vérifier le domaine autorisé et envisager la publication contrôlée des règles de lecture après validation.

## 18/12/2026 — PAPA-119, authentification réelle confirmée et diagnostic ajouté
L'utilisateur a confirmé sur le site réel le message « Authentification réussie ». Le bouton de diagnostic Firestore en lecture seule a été ajouté dans `version-b/compte.html` et `version-b/assets/js/account.js`. Il lit uniquement `users/{uid}` du compte authentifié et affiche le rôle/état sans exposer l'UID ni modifier les données. **Le diagnostic n'a pas encore été testé par l'utilisateur.** Les règles de production n'ont pas été déployées : deny-all maintenu. Prochaine étape : constater le refus attendu, puis déployer les règles de première phase après accord opérationnel et vérifier le profil ; albums toujours fermés.

## 18/12/2026 — PAPA-120, préparation du déploiement réel
Ajout de `firebase/DEPLOIEMENT-PHASE-1.md` : prérequis, règles candidates déjà testées (7/7), contrôle de l'UID et du profil, publication depuis Firebase Console, validation depuis le site définitif et retour arrière deny-all. Aucun outil de déploiement Firebase direct disponible dans cette session : **production non modifiée**. Prochaine action utilisateur : publier les règles candidates dans le projet `atc-portails` uniquement, puis utiliser le bouton « Vérifier mes droits Firestore » sur la page Mon compte. Ne pas modifier `ispagnac-famille`.

## 18/12/2026 — PAPA-121, validation de la phase 1 en production
Après publication manuelle des règles Firebase, l'utilisateur confirme sur le véritable Portail Papa : « Profil actif et rôle superadmin confirmé par Firestore. Les albums restent verrouillés. » Authentification et lecture du document utilisateur superadmin **validées par l'utilisateur**. Les 7 tests émulateur précédents restent verts ; aucun test réel d'accès refusé avec un compte tiers n'a encore été réalisé. Phase suivante : vérifier le backend ATC Documents V0.6.4 et les accès Drive avant d'activer albums/photos/commentaires, puis créer l'appartenance du père sur la base de son UID confirmé. Les photos historiques publiées sur GitHub restent publiques. Ne pas redévelopper les services existants sans audit.

## 18/12/2026 — PAPA-123, recherche Worker ATC Documents
Dépôts GitHub accessibles inventoriés ; recherches ciblées `DOC-007` dans `ispagnac-demo` et `ATC Documents` dans `ispagnac-demo`, `atelier-des-curiosites`, `jalberterie-wiki`. La documentation du second cerveau mentionne le projet mais le code source du Worker V0.6.4 n'a pas été identifié par ces recherches. **Aucun audit du code serveur effectué**, aucune intégration d'API photos ni modification des permissions. Prochaine étape : obtenir l'emplacement exact du code Worker dans GitHub ou Cloudflare (export), puis auditer ses routes, contrôle Firebase et isolation Drive avant réutilisation.

## 18/12/2026 — PAPA-124, code Worker récupéré et audit initial
L'utilisateur a transmis une copie du code compilé Cloudflare `ATC Documents`, 2206 lignes, version annoncée `0.6.24` (plus récente que V0.6.4). Syntaxe JS vérifiée. Le code cible exclusivement `ispagnac-famille` et l'origine `https://ispagnac.latelierdescuriosites.fr` ; contient Durable Object `OAuthStore`, OAuth Drive `drive.file`, routes photos/albums/documents. **Point de vigilance :** exemption d'authentification pour les routes `...photo-thumb-batch` en façade (l. 821), autorisant potentiellement l'accès à des miniatures avec leurs IDs opaques. Audit complet et tests nécessaires avant réutilisation. Une sauvegarde ZIP locale `ATC-Documents-Sauvegarde-Cloudflare.zip` a été créée (source et rapport d'audit) mais **pas encore téléversée dans GitHub**. Aucune modification du Worker déployé. Prochaine étape : sauvegarder la source dans un dépôt privé, sécuriser les routes images et préparer une isolation du Portail Papa.

## 18/12/2026 — PAPA-125, sauvegarde et durcissement préparé
Le code ATC Documents 0.6.24 est archivé dans le dépôt privé `didoun31770-ui/atelier-des-curiosites/archives/atc-documents/2026-12-18/`. Audit approfondi : `photos()` et `recipePhotos()` contrôlent l'identité avant accès au cache ; **corrige** la première suspicion de fuite anonyme, non démontrée. Un candidat de durcissement de la façade et un test statique 4/4 sont archivés dans le même dossier ; **aucun déploiement**. Reprise : consulter `AUDIT-INITIAL.md` et `atc-documents-hardening-candidate.js`, préparer service Papa isolé de `ispagnac-famille`, tester les autorisations et la non-régression avant mise en production.

## 18/12/2026 — PAPA-126, architecture backend Papa isolée
Document `docs/ARCHITECTURE-SOUVENIRS-PAPA.md` créé et `version-b/CONTRAT-SOUVENIRS.md` actualisé : Worker Cloudflare Papa séparé de celui d'Ispagnac, Firebase `atc-portails`, dossier Drive et Durable Object distincts, droits superadmin/contributor, API albums/photos/commentaires, plan de tests et prompt de reprise. **Conception uniquement** : aucune route Papa active, aucune configuration Cloudflare/Firebase/Drive modifiée, aucune photo déplacée. Reprendre par implémentation du Worker Papa et tests, sans changer Ispagnac.

## 18/12/2026 — PAPA-127, premier backend Papa codé
Créé `backend/papa-worker/src/index.js` : Worker indépendant d'Ispagnac, Firebase `atc-portails`, vérification Identity Toolkit et Firestore, droits superadmin ou contributor actif, API `GET/POST /v1/papa/albums`, stockage Durable Object `PapaAlbums`, limite 100 albums. Créés `backend/papa-worker/wrangler.toml.example`, `README.md`, 9 tests Node et workflow `.github/workflows/papa-worker-tests.yml` avec contrôle Base64/Data URI. **Code préparatoire non déployé ; résultats CI à vérifier.** Ne pas brancher le frontend avant tests réels. Reprise : vérifier le workflow CI, corriger si besoin, ajouter photos/Drive/commentaires, configurer service Cloudflare séparé et vérifier identité père.

## 18/12/2026 — PAPA-128, CI backend Papa validée
Workflow `Papa Worker checks` GitHub Actions : https://github.com/didoun31770-ui/portail-papa/actions/runs/50320866899 ; job `155223074189` terminé avec succès. Journaux vérifiés : 9 tests Node réussis sur 9, syntaxe et absence de Data URI/Base64 image validées. **Ce sont des tests unitaires simulés, pas des tests d'intégration Firebase/Cloudflare/Drive.** Aucun déploiement. Prochaine étape : compléter backend photos/commentaires et tester les autorisations avec vrais comptes avant activation.

## 18/12/2026 — PAPA-129, commentaires d'albums
`backend/papa-worker/src/index.js` : routes `GET/POST /v1/papa/albums/:id/comments` et `DELETE /v1/papa/albums/:id/comments/:commentId`, autorisation Firebase préalable, stockage Durable Object, suppression par auteur ou superadmin, limite 200 commentaires par album. Trois tests supplémentaires ajoutés dans `backend/papa-worker/tests/worker.test.mjs`. CI GitHub Actions https://github.com/didoun31770-ui/portail-papa/actions/runs/50321165658 : logs consultés, **12/12 tests réussis**, syntaxe et contrôle Base64 réussis. Une erreur de syntaxe intermédiaire a été corrigée (commit `d73babd`). **Pas de déploiement ni test Firebase/Drive réel**. Prochaine étape : photos privées, commentaires par photo, tests d'intégration et activation contrôlée.

## 18/12/2026 — PAPA-130, contrôles Firebase simulés et prévalidation images
Créés `backend/papa-worker/tests/auth.test.mjs` (9 tests simulés : contributeur, superadmin, profil inactif, membre absent, email non vérifié, mauvais projet, UID incohérent, jeton expiré, compte désactivé), `src/photos.js` (reconnaissance JPEG/PNG/WebP et limite 20 Mio), `tests/photos.test.mjs` (7 tests). Workflow `.github/workflows/papa-worker-tests.yml` modifié pour lancer tous les tests. Exécution https://github.com/didoun31770-ui/portail-papa/actions/runs/50321655026 **en attente au moment de la vérification**, ne pas annoncer les tests comme réussis sans consulter les logs. Aucun accès Google Drive, photo ou miniature réellement implémenté ; aucun déploiement. Reprise : vérifier CI, corriger erreurs, poursuivre backend Drive séparé et tests réels.

## 18/12/2026 — PAPA-131, adaptateur Drive Papa préparé
Le précédent workflow GitHub Actions 50321655026 est **réussi : 28/28 tests**, syntaxe et contrôle images Base64 réussis. Créés `backend/papa-worker/src/drive.js` (upload multipart Google Drive privé, lecture avec vérification du dossier racine Papa, refus IDs/nom MIME invalides) et `tests/drive.test.mjs` (9 tests simulés). Documentation `backend/papa-worker/README.md` actualisée. Nouveau run https://github.com/didoun31770-ui/portail-papa/actions/runs/50321972234 lancé ; résultat à contrôler. **Module non raccordé aux routes, OAuth non configuré, pas d'upload réel ni déploiement.** Reprise : vérifier CI ; créer fournisseur OAuth indépendant et stockage index, relier routes après tests sécurité, puis tester Drive réel sans toucher à Ispagnac.

## 18/12/2026 — PAPA-132, CI adaptateur Drive validée
Workflow https://github.com/didoun31770-ui/portail-papa/actions/runs/50321972234 terminé avec succès (job 155226892763). Journaux vérifiés : 37 tests Node réussis sur 37 ; syntaxe et contrôle d'absence d'images Base64 réussis. **Tests simulés seulement**, aucun accès Drive réel et aucun déploiement. Reprendre par OAuth Papa isolé, index privé, intégration et tests réels.

## 18/12/2026 — PAPA-133, OAuth Papa préparé
Ajout `backend/papa-worker/src/oauth.js` : validation configuration `PAPA_GOOGLE_CLIENT_ID`, `PAPA_GOOGLE_CLIENT_SECRET`, `PAPA_GOOGLE_REFRESH_TOKEN`, `PAPA_DRIVE_ROOT_FOLDER_ID`, renouvellement via Google OAuth. Sept tests simulés ajoutés. GitHub Actions https://github.com/didoun31770-ui/portail-papa/actions/runs/50322218221 : job 155227753207, **44/44 tests réussis**, syntaxe et contrôle Base64 OK. Aucun secret enregistré dans GitHub, aucun consentement OAuth réel, aucun appel Drive réel, aucun Worker déployé. Reprise : préparer consentement Google et dossier Drive Papa sans réutiliser les secrets Ispagnac, puis raccorder OAuth/Drive aux routes authentifiées et tester en conditions réelles.

## 18/12/2026 — PAPA-134, orchestration d'import privé préparée
Créé `backend/papa-worker/src/upload.js` : signature JPEG/PNG/WebP, limite 20 Mio, UUID nom, jeton OAuth serveur, adaptateur Drive et retour de métadonnées sans secret. Créé `tests/upload.test.mjs` (5 tests). GitHub Actions https://github.com/didoun31770-ui/portail-papa/actions/runs/50322737778 : logs vérifiés, **49/49 tests réussis**, syntaxe et contrôle Base64 réussis. Module hors routes HTTP, non déployé ; aucun accès Drive réel. Avant mise en service : index photos atomique, quotas, décodage dimensions, miniatures, mécanisme de reprise des uploads et OAuth/dossier Drive réels.

## 18/12/2026 — PAPA-135, index photos et route de lecture
Créés `backend/papa-worker/src/photo-index.js` et `tests/photo-index.test.mjs` (8 tests) ; index transactionnel de métadonnées photos avec quotas et non-exposition des IDs Drive. `backend/papa-worker/src/index.js` raccordé pour la route authentifiée `GET /v1/papa/albums/:id/photos`. Action interne `photos/register` créée mais aucune route HTTP d'upload publique. GitHub Actions https://github.com/didoun31770-ui/portail-papa/actions/runs/50322996090 en cours à la rédaction ; vérifier résultat avant validation. Aucun déploiement ni transfert Drive réel. Prochaines étapes : contrôle d'intégrité photo et index, compensation après upload Drive, miniatures, tests réels.

## 18/12/2026 — PAPA-136, index photos validé en tests unitaires
CI GitHub Actions https://github.com/didoun31770-ui/portail-papa/actions/runs/50322996090, job 155230460182 : **57/57 tests Node réussis**, syntaxe et contrôle Base64 réussis. Pas de test Firebase/Drive réel ni de déploiement. Reprendre par compensation Drive après échec d'index, miniatures, commentaires par photo et tests d'intégration.

## 18/12/2026 — PAPA-137, compensation après upload Drive
Créé `backend/papa-worker/src/upload-transaction.js`, ajouté `deletePrivatePhoto` dans `src/drive.js` avec contrôle du dossier Papa avant DELETE, créé `tests/upload-transaction.test.mjs` (7 tests). Si l'index échoue après upload, tentative de suppression du fichier ; si elle échoue, retour `reconciliationRequired` mais **pas encore de file durable de réparation**. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50323266599 en cours à vérifier. Aucun raccordement à la route HTTP ni déploiement. Reprise : vérifier CI, construire file d'incidents durable, puis préparer API et tests intégration.

## 18/12/2026 — PAPA-138, CI compensation validée
Workflow https://github.com/didoun31770-ui/portail-papa/actions/runs/50323266599 terminé avec succès (job 155231415865). Logs vérifiés : **64/64 tests Node réussis**, syntaxe et contrôle Base64 réussis. Les scénarios Drive utilisent des simulations, pas des identifiants réels. Prochaines étapes : file de réconciliation persistante, contrôle préalable de l'album et du quota, route d'upload, miniatures, tests réels.

## 18/12/2026 — PAPA-139, file de réconciliation durable
Créé `backend/papa-worker/src/reconciliation.js` : file d'orphelins Drive en stockage Durable Object, idempotence, limite 1 000, tentatives et revue manuelle après 12 échecs. Huit tests `tests/reconciliation.test.mjs`, deux tests ajoutés à `tests/upload-transaction.test.mjs`. Actions internes DO `/reconciliation/enqueue`, `/reconciliation/list`, `/reconciliation/resolve`. Orchestrateur supporte callback de mise en file, **non encore fourni par une route HTTP**. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50323608622 en attente à la rédaction. Reste réparation planifiée, alertes, intégration upload, Drive réel, tests bout-en-bout et déploiement.

## 18/12/2026 — PAPA-140, tests file de réconciliation validés
CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50323608622 terminée avec succès, job 155232598400, logs vérifiés : **74/74 tests réussis**, syntaxe et contrôle Base64 réussis. Toujours aucun transfert réel ni déploiement. Reprendre par raccordement sécurisé des composants, mécanisme de réparation et miniatures, puis intégration OAuth/Drive réelle.

## 18/12/2026 — PAPA-141, route import préparée derrière verrou
Créé `backend/papa-worker/src/photo-preflight.js` et cinq tests. Dans `src/index.js`, route authentifiée `POST /v1/papa/albums/:albumId/photos` : précontrôle album/quota, vérification type/longueur binaire, orchestration OAuth+Drive+index, compensation et file d'incidents. **Désactivée par défaut** : `PAPA_UPLOAD_ENABLED` doit valoir exactement `true` pour l'utiliser. Le contrôle n'est pas une validation d'intégration. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50324058659 : 79/79 tests réussis, syntaxe et contrôle Base64 réussis. Test supplémentaire du verrou ajouté dans `tests/auth.test.mjs`, nouveau run à vérifier. Aucun déploiement. Reprise : vérifier test verrou, mettre en place retraitement incidents, tests réels OAuth/Drive et validation images, puis déployer uniquement après autorisation explicite.

## 18/12/2026 — PAPA-142, verrou d'import testé
GitHub Actions https://github.com/didoun31770-ui/portail-papa/actions/runs/50324133821 : job 155234443162, **80/80 tests réussis**, syntaxe et contrôle Base64 réussis. Test supplémentaire vérifie qu'un membre Firebase authentifié obtient `503 photo_upload_not_enabled` sans activation explicite. Aucun déploiement ni transfert réel. Reprise : préparer essais OAuth/Drive réels et récupération automatique des incidents, puis décider du déploiement après revue de sécurité.

## 18/12/2026 — PAPA-143, retraitement planifié des incidents
Ajout `backend/papa-worker/src/reconciliation-runner.js`, `tests/reconciliation-runner.test.mjs` (7 tests), handler `scheduled()` désactivé par défaut et exemple cron commenté dans `wrangler.toml.example`. Runner lit 10 incidents, renouvelle OAuth, tente suppression Drive Papa, persiste les résultats. GitHub Actions https://github.com/didoun31770-ui/portail-papa/actions/runs/50324490679 : logs vérifiés, **87/87 tests réussis**, syntaxe et contrôle Base64 réussis. Aucun cron ni Worker déployé. Points critiques : réservation atomique des incidents, suppression idempotente après accusé perdu, surveillance/alertes, validation d'images, tests Drive réels.

## 18/12/2026 — PAPA-144, sécurisation des reprises concurrentes
Modifié `src/reconciliation.js` : claim atomique des incidents, lease 5 minutes, jeton UUID, refus de résolution avec jeton obsolète. `src/index.js` expose uniquement l'action interne `/reconciliation/claim`; `src/reconciliation-runner.js` réserve avant traitement et considère HTTP 404 de métadonnées Drive comme fichier déjà supprimé. Ajout 3 tests lease et 2 tests idempotence. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50324810868 à vérifier. Aucun cron ou Worker déployé. Reprise : contrôle CI, scénarios de concurrence et latence Drive, tests OAuth réels, observabilité, activation progressive.

## 18/12/2026 — PAPA-145, validation CI des baux de réconciliation
GitHub Actions https://github.com/didoun31770-ui/portail-papa/actions/runs/50324810868, job 155236792732 : **92/92 tests réussis**, syntaxe et contrôle Base64 réussis. Réservation concurrente et suppression idempotente testées en simulation. Aucun cron déployé, aucun transfert Drive réel. Prochaines étapes : tests d'intégration et sécurité d'images, supervision, vérification OAuth et Drive réels avant activation.

## 18/12/2026 — PAPA-146, requêtes Drive lentes
Dans `backend/papa-worker/src/drive.js`, `deletePrivatePhoto` applique `AbortSignal.timeout(20000)` à la lecture des métadonnées et au DELETE, avec borne configurable 1–60 secondes. Deux tests ajoutés dans `tests/upload-transaction.test.mjs`. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50325086014 en cours à la rédaction. Aucun déploiement. Attention : l'abandon réseau n'annule pas nécessairement une suppression distante, mais le runner sait résoudre l'absence HTTP 404. Tester les latences réelles et le bail de cinq minutes avant activation.

## 18/12/2026 — PAPA-147, CI timeouts validée
Workflow https://github.com/didoun31770-ui/portail-papa/actions/runs/50325086014, job 155237760558 : **94/94 tests réussis**, syntaxe et contrôle Base64 réussis. Prochaine étape : tests de latence simulée réellement bloquante, sécurité des dimensions et décodage image, puis essais Drive avec environnement séparé. Aucun Worker Papa déployé.

## 18/12/2026 — PAPA-148, prévalidation dimensions image
Création `backend/papa-worker/src/image-dimensions.js` (PNG IHDR, JPEG SOF, WebP VP8X/VP8L/VP8), neuf tests `tests/image-dimensions.test.mjs`, intégration dans `src/upload.js` avant OAuth/Drive. Limites 12 000 pixels/côté et 40 millions de pixels. Fixtures JPEG de tests adaptées. CI 50326090133 : 102/103, échec WebP VP8X dû à lecture big-endian de longueur RIFF ; correction commit `4ef2a9c16d5686ecbe823f12144e060e3f1fcc25`, revalidation CI à faire. Aucun déploiement. Attention : lecture des dimensions sans décodage complet ni vérification CRC/EXIF. Prochaine étape : valider CI, contrôler images complètes et tests Drive réels.

## 18/12/2026 — PAPA-149, validation CI dimensions
Workflow https://github.com/didoun31770-ui/portail-papa/actions/runs/50326189602, job 155241589065 : **103/103 tests réussis**, syntaxe et contrôle Base64 réussis après correction de l'endianness WebP. Le contrôle ne décode pas les fichiers intégralement. Aucun déploiement, route upload désactivée. Reprise : contrôle intégrité des images, supervision incidents, essais Google Drive dédiés.

## 18/12/2026 — PAPA-150, contrôle CRC et structure PNG
Créé `backend/papa-worker/src/png-integrity.js`, six tests dans `tests/png-integrity.test.mjs`, branché à `src/upload.js` avant OAuth/Drive pour les PNG. Contrôles signature, chunks, IHDR/IDAT/IEND, CRC32, données terminales et plafond 4096 chunks. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50326770758, job 155243639920 : **109/109 tests réussis**, syntaxe et contrôle Base64 réussis. Pas de décodage IDAT ni validation EXIF/JPEG/WebP complète. Aucun déploiement, route upload désactivée. Reprise : contrôle de fichiers réels et intégrité des autres formats, puis tests OAuth/Drive dédiés.

## 18/12/2026 — PAPA-151, validation du conteneur WebP
Ajout `backend/papa-worker/src/webp-integrity.js` et sept tests dans `tests/webp-integrity.test.mjs`. Vérification de la taille RIFF, des chunks et de la charge VP8/VP8L avant OAuth/Drive, via `src/upload.js`. Les fichiers animés sans charge principale sont refusés ; décodage des pixels non réalisé. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50327123153 en cours à cette étape. Aucun déploiement, route upload désactivée. Prochaine reprise : vérifier CI, intégrer tests de vraies images, renforcer JPEG/EXIF et essais Drive dédiés.

## 18/12/2026 — PAPA-152, CI WebP validée
Workflow https://github.com/didoun31770-ui/portail-papa/actions/runs/50327123153, job 155244891112 : **116/116 tests réussis**, syntaxe et contrôle Base64 réussis. Validation WebP RIFF intégrée au chemin d'upload, mais pas de décodage complet ni de tests sur un corpus réel. Aucun déploiement, route upload désactivée. Reprise : contrôle JPEG/EXIF et tests réels OAuth/Drive.

## 18/12/2026 — PAPA-153, en-têtes JPEG et métadonnées EXIF
Création `backend/papa-worker/src/jpeg-integrity.js`, six tests `tests/jpeg-integrity.test.mjs`, branchement dans `src/upload.js` avant OAuth/Drive. Refus des segments malformés, SOF dupliqué, cumul EXIF APP1 >256 Kio. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50327467406, job 155246046173 : **122/122 tests réussis**, syntaxe et contrôle Base64 réussis. Limites : aucun décodage complet, EXIF/GPS non supprimés. Ne pas activer les imports avant politique confidentialité EXIF, tests réels et déploiement isolé. Ispagnac inchangé.

## 18/12/2026 — PAPA-154, confidentialité des photos avant Drive
Ajout `backend/papa-worker/src/image-privacy.js` et onze tests `tests/image-privacy.test.mjs`, intégrés au chemin d'import. Politique conservatrice : refuser JPEG APP1/APP2/APP13, PNG chunks non autorisés (dont EXIF/texte) et WebP EXIF/XMP/ICCP ; **aucune suppression des EXIF** n'est prétendue. Nombreuses photos de smartphone risquent d'être refusées : normalisation/réencodage à développer avant usage familial. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50327806074 en cours. Aucun Worker Papa déployé, uploads désactivés. Reprise : vérifier CI, corriger échecs éventuels, puis préparer décodage/réencodage sécurisé et tests d'images réelles.

## 18/12/2026 — PAPA-155, validation CI de la confidentialité
Workflow https://github.com/didoun31770-ui/portail-papa/actions/runs/50327806074, job 155247212279 : **133/133 tests réussis**, syntaxe et contrôle Base64 réussis. La politique de refus des métadonnées sensibles est validée en simulation ; elle ne supprime pas les EXIF et peut refuser des photos de smartphone. Aucun déploiement. Reprise : préparer pipeline sécurisé de décodage/réencodage, puis tests de vrais fichiers et Drive.

## 18/12/2026 — PAPA-156, regroupement des tests
Pour éviter les validations au compte-gouttes, ajout d'une batterie d'intégration `backend/papa-worker/tests/image-pipeline.integration.test.mjs` couvrant dix scénarios JPEG, PNG et WebP, métadonnées EXIF/IPTC/texte, CRC corrompu, taille RIFF, MIME falsifié, et contrôle du refus avant OAuth/Drive. Ce sont des fixtures synthétiques, pas des photographies réellement décodées. Workflow https://github.com/didoun31770-ui/portail-papa/actions/runs/50328306454 lancé ; vérifier conclusion avant toute validation. Le chantier reste organisé en trois batteries : images, stockage/sécurité, parcours utilisateur. Aucun déploiement.

## 18/12/2026 — PAPA-157, première batterie élargie validée
Workflow https://github.com/didoun31770-ui/portail-papa/actions/runs/50328534415, job 155249750180 : **143/143 tests réussis**, syntaxe et contrôle Base64 réussis. Dix scénarios intégrés JPEG/PNG/WebP validés. Deux échecs intermédiaires provenaient d'une fixture WebP incorrecte (signature VP8, padding RIFF), corrigée sans assouplir les contrôles de production. Aucun vrai fichier smartphone ni Drive réel testé, aucun déploiement. Reprise : préparer deuxième lot d'intégration sécurité/stockage et tests réalistes d'images, sans solliciter l'utilisateur à chaque micro-étape.

## 18/12/2026 — PAPA-158, batterie sécurité et transfert borné
Correction préventive de l'exposition possible de `driveFileId` dans la réponse publique POST : sérialisation en liste blanche via `publicPhoto()` dans `src/upload-boundary.js`, appliquée dans `src/index.js`. Remplacement de `request.arrayBuffer()` par lecture streaming bornée à 20 Mio, avec Content-Length facultatif et contrôle de cohérence si fourni. Sept tests d'intégration dans `tests/upload-boundary.integration.test.mjs`. Un premier échec a identifié une regex Content-Length incorrecte ; corrigée puis CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50329271248, job 155252320396 : **150/150 tests réussis**. Aucun déploiement, route upload désactivée. Suite : tests droits et index/reconciliation avec mocks, essais réels Drive et OAuth séparés, contrôles images réelles.

## 18/12/2026 — PAPA-159, suppression d'orphelins sécurisée
`src/photo-index.js` ajoute `isDriveFileIndexed`, action interne DO `photos/is-indexed` dans `src/index.js`, `src/reconciliation-runner.js` vérifie l'index avant toute suppression Drive. Si indexé, résout l'incident sans supprimer ; si lookup impossible, conserve le fichier et réessaie. Deux tests dans `tests/reconciliation-runner.test.mjs`. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50330337698, job 155256006942 : **152/152 réussis**. Attention : la compensation immédiate dans `upload-transaction.js` ne vérifie pas encore un commit incertain ; priorité au prochain lot avec journal durable préalable. Aucun déploiement.

## 18/12/2026 — PAPA-160, compensation immédiate sécurisée
`uploadAndIndexPhoto` requiert `checkIndexed` et vérifie l'index avant suppression compensatoire Drive. Indexation confirmée => conservation ; absence confirmée => nettoyage ; index indisponible ou résultat invalide => aucune suppression, signalement et tentative d'enregistrement durable en file. Trois tests ajoutés (réponse d'index perdue après commit, panne lookup, réponse malformée). CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50332213456, job 155262573602 : **155/155 tests réussis**. Limites : l'intention d'upload n'est pas encore journalisée AVANT Drive ; si queue inaccessible, intervention manuelle requise. Aucun déploiement ; uploads désactivés.

## 18/12/2026 — PAPA-161, journal d'intention durable (write-ahead)
Nouveau `backend/papa-worker/src/upload-intents.js` : réserve dans Durable Object l'ID d'intention, l'album, l'auteur et le nom déterministe avant OAuth/Drive ; enregistre ensuite l'ID Drive reçu. Les endpoints internes `upload-intents/reserve`, `/mark`, `/list` sont raccordés dans `src/index.js`. `src/upload.js` exige la réservation avant transfert et la confirmation du journal avant indexation, via `src/upload-transaction.js`. Huit tests ajoutés. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50332669655, job 155264183310 : **163/163 réussis**. Limites critiques : les intentions `reserved` après réponse Drive perdue ne sont PAS encore réconciliées automatiquement par recherche Drive sur nom ; les intentions restent dans le journal et capacité 1000 ; pas de déploiement ni d'essais Drive réels. Reprise : recherche Drive par nom dans dossier Papa et réconciliation sûre, gestion du cycle de vie, essais réels et UI.

## 18/12/2026 — PAPA-162, récupération des réponses Drive perdues
`findPrivatePhotoByName` recherche le nom déterministe dans le seul dossier Papa, vérifie parent/MIME/ID et refuse résultats ambigus ou pagination non gérée. `inspectUploadIntents` parcourt les réservations et enregistre le Drive ID retrouvé, sans suppression ni nouvel upload. Huit tests intégrés ; CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50333618631, job 155267489216 : **171/171 réussis**. Important : module de récupération disponible mais PAS encore branché au cron ; récupération non encore exécutée automatiquement. Journal sans cycle de clôture ni purge, capacité 1000 ; essais OAuth/Drive réels à faire. Aucun déploiement.

## 18/12/2026 — PAPA-163, planification opt-in et garde temporelle
Le gestionnaire `scheduled()` appelle désormais `inspectUploadIntents` si et seulement si `PAPA_INTENT_RECOVERY_ENABLED === "true"`, indépendamment de la réconciliation des orphelins. Aucune option activée dans `wrangler.toml.example`, aucun cron déployé. Le module ignore les intentions `reserved` de moins de 10 minutes pour ne pas interférer avec un upload en cours. Deux tests supplémentaires ; CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50334540680, job 155270757489 : **173/173 réussis**. La clôture et la purge des intentions, les essais Drive réels, l'activation Cloudflare et le parcours utilisateur restent à réaliser.

## 18/12/2026 — PAPA-164, clôture et rétention des intentions
`closeUpload` permet seulement `indexed` ou `deleted` pour un fichier Drive connu et interdit les changements de statut terminal ; `pruneClosedUploads` purge uniquement les entrées clôturées depuis au moins 30 jours (seuil minimum 7 jours), conserve toutes les intentions ouvertes. `upload-transaction.js` ferme le journal après indexation ou suppression confirmée ; échec de clôture n'entraîne jamais suppression d'une photo indexée ni mise en file d'un fichier déjà supprimé. DO interne `/upload-intents/close` et `/prune` raccordé, mais **purge non planifiée**. Neuf tests ; CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50335441584, job 155273907888 : **182/182 réussis**. À faire : brancher purge sur une tâche planifiée opt-in, résoudre le cycle de vie des intentions récupérées, essais Drive réels et déploiement. Aucun déploiement.

## 18/12/2026 — PAPA-165, clôture différée et purge planifiable
`upload-intent-recovery.js` vérifie après récupération de l'identifiant Drive si le fichier est indexé, et ne ferme le journal qu'après confirmation. Erreur de lecture index => entrée conservée. `scheduled()` accepte `PAPA_INTENT_PRUNE_ENABLED === "true"` indépendamment des autres options ; appelle le DO interne de purge des états terminaux après 30 jours. L'option reste commentée/désactivée dans `wrangler.toml.example`, aucun cron actif. Deux tests ; CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50335843253, job 155275281753 : **184/184 réussis**. Attention : les intentions `uploaded` non indexées ne sont pas encore automatiquement clôturées, et les réservations non résolues persistent ; tests réels et déploiement toujours à faire.

## 18/12/2026 — PAPA-167, diagnostic privé des journaux
`upload-intents.js` : `summarizeUploadIntents` produit uniquement des compteurs par état (`reserved`, `uploaded`, `indexed`, `deleted`), incidents anciens (>24h par défaut), anomalies de données et capacité restante sur 1000 ; aucun identifiant de fichier ou utilisateur n'est retourné. DO privé `/upload-intents/summary` raccordé dans `index.js`. Trois tests ajoutés. CI https://github.com/didoun31770-ui/portail-papa/actions/runs/50336452956, job 155277406311 : **193/193 réussis**. L'endpoint n'est pas exposé publiquement ; dashboard superadmin, Drive réel, tests E2E et déploiement restent à faire.

## 18/12/2026 — PAPA-168, raccordement de l'interface privée
Créés `version-b/souvenirs/prives.html`, `version-b/assets/js/private-albums.js`, `version-b/assets/js/private-albums-config.js`. Lien ajouté à `version-b/souvenirs/index.html`, sans modifier les albums historiques. La page reprend la session Firebase `atc-portails`, transmet le jeton ID au Worker, utilise `GET/POST /v1/papa/albums`, `GET/POST /photos`, `GET /photos/:id`, `GET/POST /comments` ; les images sont récupérées sous forme de blobs et affichées par URL temporaire en mémoire (aucune image Base64). Le formulaire de commentaire utilise la clé `body` requise par l'API. `workerOrigin` reste vide, aucun secret côté client. **Non validé E2E** : aucun Worker Papa déployé, OAuth/Drive Papa non configuré, import désactivé. Reprise immédiate : déployer Worker Papa isolé, créer autorisation OAuth Drive et dossier privé, définir l'origine Worker, tester photo JPEG/PNG/WebP réelle depuis téléphone, lecture sur second appareil et droits des deux membres, puis activer l'upload. Conserver les deux registres et la version B fonctionnelle.

## 18/12/2026 — PAPA-169, normalisation des photos smartphone
Le Worker Papa rejette intentionnellement les métadonnées EXIF, présentes sur de nombreuses photos mobiles. Le client `version-b/assets/js/private-albums.js` normalise maintenant le fichier en mémoire par `createImageBitmap({imageOrientation:"from-image"})`, canvas 3000px max et `toBlob("image/jpeg",0.86)`. Pas de Base64/Data URI ni stockage local des photos. Cette modification n'est pas encore testée sur smartphone réel. Le Worker Papa n'est toujours pas déployé, `workerOrigin` est volontairement vide. Pour reprendre : créer le Worker Cloudflare indépendant avec Durable Object `PAPA_ALBUMS`, configurer secrets OAuth Papa + dossier Drive privé, renseigner l'origine publique du Worker, activer `PAPA_UPLOAD_ENABLED` uniquement après test authentifié, tester 2 photos et leur lecture sur second appareil. Ne jamais modifier le Worker Ispagnac.

## 18/12/2026 — PAPA-170, Worker réellement déployé
L'utilisateur a exécuté `npx wrangler deploy` : succès confirmé, Worker `atc-papa-documents`, version `66caf65c-6e87-4628-9b25-b86ca9dd5f96`, liaison `env.PAPA_ALBUMS (PapaAlbums)`, `FIREBASE_WEB_API_KEY` et `PAPA_UPLOAD_ENABLED=false`. URL `https://atc-papa-documents.wispy-dust-cc1c.workers.dev`. Le fichier `version-b/assets/js/private-albums-config.js` référence maintenant cette URL (commit `d45f2cb`). L'endpoint `/health` n'a pas encore été vérifié avec succès par navigateur ; le navigateur web de l'assistant n'a pas pu accéder au site. Restent à configurer les secrets OAuth Papa et dossier Drive, puis test réel de deux photos. Ne pas modifier le Worker Ispagnac. Prompt de reprise : « Reprends Portail Papa à partir des registres PAPA-170, vérifie le Worker déployé et configure le Drive Papa privé, puis valide deux transferts réels et leur lecture. »

## 18/12/2026 — PAPA-171, point de reprise confirmé avant nouveau fil
L'utilisateur a ouvert `https://atc-papa-documents.wispy-dust-cc1c.workers.dev/health` et obtenu exactement `{"service":"atc-papa-documents","phase":"albums","deployed":true}`. Worker Papa indépendant déployé avec liaison `PAPA_ALBUMS`, Firebase `atc-portails` et `PAPA_UPLOAD_ENABLED=false`. Frontend `version-b/souvenirs/prives.html`, entrée depuis Souvenirs, configuration `version-b/assets/js/private-albums-config.js` pointant sur ce Worker ; affichage photos via blobs, normalisation JPEG côté client sans Base64. **Nouvelle décision utilisateur** : utiliser le compte Google ATC Documents déjà employé pour Ispagnac, mais avec un dossier privé Papa distinct ; cela ne signifie PAS réutiliser les secrets OAuth ni modifier le Worker Ispagnac. Prochaine étape : identifier le compte Google autorisé, créer/autoriser un dossier Drive dédié compatible scope `drive.file`, configurer `PAPA_GOOGLE_CLIENT_ID`, `PAPA_GOOGLE_CLIENT_SECRET`, `PAPA_GOOGLE_REFRESH_TOKEN` comme secrets Cloudflare, `PAPA_DRIVE_ROOT_FOLDER_ID` comme variable, tester les accès réels et deux photos, puis activer l'upload. Vérifier les droits Firebase de l'utilisateur et du père ; aucun test photo réel effectué à ce jour. Éviter les multiples tests théoriques.

### Prompt de reprise immédiate
« Reprends le projet Portail Papa (`didoun31770-ui/portail-papa`) en consultant d'abord `REGISTRE-REPRISE.md` et `REGISTRE-A-FAIRE.md`. Le Worker Cloudflare `atc-papa-documents` est réellement déployé et `/health` confirmé, Durable Object `PAPA_ALBUMS` opérationnel, clé Firebase présente, upload désactivé. L'interface albums privés est déjà sur GitHub et reliée au Worker. Décision validée : utiliser le compte Google ATC Documents existant, avec un dossier Google Drive distinct et privé pour Papa. Termine la configuration OAuth et Drive du Worker Papa sans modifier Ispagnac, puis fais un test réel de deux photos et de leur consultation. Ne redéveloppe pas ce qui existe ; limite les tests aux derniers points indispensables, maintiens les deux registres et respecte l'interdiction Base64. »


### 2026-12-18 — Diagnostic Drive OAuth (non déployé)
- Secrets Cloudflare confirmés par utilisateur : PAPA_GOOGLE_CLIENT_ID, PAPA_GOOGLE_CLIENT_SECRET, PAPA_GOOGLE_REFRESH_TOKEN ; PAPA_DRIVE_ROOT_FOLDER_ID corrigé à partir du lien Drive fourni (casse `...LUivK3...`). Ne jamais consigner les secrets.
- 404 Google OAuth Playground avant correction d'identifiant ; cause non encore vérifiée après correction.
- Commit `bf48047316530accb8fadd5236f0b71d8c65f28f` : ajout de `GET /v1/papa/admin/drive-diagnostic` dans `backend/papa-worker/src/index.js`, protégé par Firebase et rôle superadmin, lecture seule. Réponse sans jeton ni ID Drive ; états oauth/drive et code HTTP Drive seulement.
- État : code GitHub modifié ; **déploiement Cloudflare et tests réels non réalisés** ; `PAPA_UPLOAD_ENABLED=false` à conserver.
- Prochaine action : vérifier syntaxe/tests, déployer Worker Papa uniquement, tester endpoint avec authentification superadmin ; corriger toute anomalie puis décider activation upload.
- Prompt de reprise : « Reprends didoun31770-ui/portail-papa, lis REGISTRE-REPRISE.md et REGISTRE-A-FAIRE.md ; vérifie le commit bf480473 et le déploiement effectif du Worker atc-papa-documents ; valide le diagnostic Drive superadmin sans divulguer les secrets ; laisse PAPA_UPLOAD_ENABLED=false jusqu'aux tests. »


### 2026-12-18 — Déploiement diagnostic confirmé par journal utilisateur
- Version Cloudflare `3a0f3fa0-1b22-4846-97b4-2861024e1bba` du Worker `atc-papa-documents` déployée avec Wrangler (`--keep-vars`).
- Test local `node --test tests/*.test.mjs` : **193/193 réussis**, aucun échec. Syntaxe JS vérifiée.
- Bindings annoncés : PAPA_ALBUMS, FIREBASE_WEB_API_KEY, PAPA_UPLOAD_ENABLED=false, PAPA_DRIVE_ROOT_FOLDER_ID corrigé. Les secrets OAuth ne sont pas affichés par Wrangler et leur présence effective reste à vérifier par diagnostic.
- **En attente :** test /health puis diagnostic Drive authentifié superadmin ; OAuth et accès au dossier non encore validés en production. Ne pas activer les uploads.


### 2026-12-18 — Interface de diagnostic Drive ajoutée (GitHub uniquement)
- `version-b/compte.html` : bouton « Tester la connexion Google Drive » visible après connexion.
- `version-b/assets/js/account.js` : appel GET avec Firebase ID token obtenu localement ; aucun jeton affiché ; résultat OAuth/Drive en texte.
- `backend/papa-worker/src/index.js` : CORS autorise maintenant l'origine GitHub Pages et le domaine personnalisé `https://portail.papa.latelierdescuriosites.fr` ; correction de la réponse OPTIONS.
- **Attention : changements committés dans GitHub mais non encore déployés sur Cloudflare et GitHub Pages ; tests non relancés.** Le Worker actuellement déployé reste version `3a0f3fa0-1b22-4846-97b4-2861024e1bba`.
- Prochaines étapes : récupérer `src/index.js` à jour, lancer tests Node, redéployer Wrangler avec `--keep-vars`, vérifier publication GitHub Pages et cache, cliquer bouton diagnostic ; maintenir uploads désactivés.


### 2026-12-18 — Déploiement CORS + diagnostic confirmé
- Version Worker Papa `d19f2118-0615-46d8-b58a-e864181a59c7` déployée en production (journal Wrangler utilisateur).
- Tests locaux : 193 réussis, 0 échec. Bindings : PAPA_ALBUMS, FIREBASE_WEB_API_KEY, PAPA_UPLOAD_ENABLED=false, PAPA_DRIVE_ROOT_FOLDER_ID corrigé.
- Interface diagnostic Mon compte commitée dans GitHub ; **publication GitHub Pages et test utilisateur encore à vérifier**.
- Étape suivante : ouvrir Mon compte en forçant actualisation, cliquer « Tester la connexion Google Drive » avec compte superadmin ; consigner réponse OAuth/Drive ; ne pas activer les uploads.


### 2026-12-18 — Diagnostic détaillé des autorisations déployé
- Worker `atc-papa-documents` version `f44b5bfc-30e1-465e-88e0-685c68a4797a` déployé, selon sortie Wrangler fournie.
- 193 tests sur 193 réussis avant déploiement ; PAPA_UPLOAD_ENABLED=false confirmé.
- Diagnostic de compte désormais capable de présenter un code de refus non sensible (`reason`) ; cause précise encore inconnue, attendre le prochain test réel sur Mon compte.


### 2026-12-18 — Correctif diagnostic JWT déployé
- Version Worker `2d3ae276-e6e0-42ec-9c9e-44858cf5f941` confirmée par sortie Wrangler utilisateur.
- Correction des échappements d'expressions régulières dans `diagnoseAuthorization` uniquement ; fonction `authorize` inchangée.
- Tests locaux : 193/193 réussis, `PAPA_UPLOAD_ENABLED=false` confirmé.
- Prochaine action : test manuel du diagnostic « Mon compte », relever le code exact ; OAuth/Drive pas encore validés.


### 2026-12-18 — Diagnostic d'en-tête déployé
- Worker `atc-papa-documents` version `bc538da8-04d5-4736-8dc5-88f28b87b3a8` : déploiement confirmé par la sortie Wrangler.
- `diagnoseAuthorization` distingue maintenant en-tête absent, schéma/format incorrect, longueur excessive et clé Firebase manquante. Aucun jeton affiché.
- `PAPA_UPLOAD_ENABLED=false` confirmé ; test manuel de connexion Drive attendu.


### 2026-12-18 — Vérification d'adresse Firebase (Portail Papa)
- Diagnostic Worker `firebase_email_unverified` : jeton reçu et identité reconnue, mais e-mail non confirmé.
- L'utilisateur indique que le premier lien de vérification a expiré.
- Ajout dans `version-b/compte.html` et `version-b/assets/js/account.js` des actions Firebase `sendEmailVerification`, `reload` et rafraîchissement du jeton, sans toucher aux permissions.
- Déploiement GitHub effectué ; validation navigateur utilisateur et envoi réel en attente. Upload toujours désactivé.

### 2026-12-18 — OAuth production validé, dossier Drive inaccessible
- Utilisateur a vérifié son e-mail Firebase ; session superadmin et diagnostic opérationnels.
- Google Cloud ATC Services : Branding complété, site public latelierdescuriosites.fr et politique de confidentialité publiés, OAuth passé du mode Test au mode Production.
- Nouveau Refresh Token émis après publication et enregistré dans le secret Cloudflare PAPA_GOOGLE_REFRESH_TOKEN ; **aucune valeur secrète consignée**.
- Test réel Mon compte : « OAuth réussi, mais accès Drive non validé (HTTP 404). » Donc rafraîchissement OAuth OK, mais dossier existant Papa non accessible à ce client avec la portée drive.file ; cause probable : dossier préexistant non créé/ouvert par l'application (ou identité/ID), non encore prouvée.
- Prochaine action : vérifier accès au dossier avec même identité et portée, puis privilégier un dossier créé par l'application via Drive API (ou accès explicitement accordé par Google Picker) sans élargir à drive global sans consentement. Préserver dossiers/photos existants et vérifier toute migration avant modification.
- PAPA_UPLOAD_ENABLED=false ; ne pas relancer OAuth ni toucher Ispagnac. Prompt : « Reprends Portail Papa, lis les deux registres ; OAuth Google en production et secret refresh actualisé ; diagnostic Drive OAuth OK mais HTTP 404 sur dossier Papa. Résoudre l'accès drive.file au dossier sans secrets ni élargissement injustifié, garder upload désactivé et préserver les dossiers existants. »

### 2026-12-18 — Dossier Drive créé par OAuth Playground
- Google Drive API POST /drive/v3/files sous portée drive.file : HTTP 200, dossier « Papa - ATC Documents » créé, ID 1Il5mS1lqvo5nIrLGfbYwMLUCw3UKFZsI. Dossier original 1eDFBuDX0USu_vGxIppagzLUivK3Ld0E2 inaccessible API (404), mais accessible dans Drive web ; ne pas le modifier.
- Incident sécurité : un access token Bearer Google a été collé dans le chat. Conseiller révocation de l'autorisation OAuth et nouvelle émission du Refresh Token Cloudflare avant activation de transferts ; ne pas enregistrer le jeton dans le dépôt.
- Prochaines étapes : GET du nouveau dossier avec OAuth Playground, puis remplacer uniquement PAPA_DRIVE_ROOT_FOLDER_ID côté Worker, vérifier diagnostic superadmin, préparer migration sans perdre les dossiers originaux, maintenir PAPA_UPLOAD_ENABLED=false.

### 2026-12-18 — Diagnostic Drive production réussi
- GET API du nouveau dossier OAuth : HTTP 200, nom « Papa - ATC Documents ».
- Variable Cloudflare PAPA_DRIVE_ROOT_FOLDER_ID remplacée par 1Il5mS1lqvo5nIrLGfbYwMLUCw3UKFZsI ; utilisateur a déployé.
- Diagnostic réel interface Mon compte : « Connexion OAuth réussie. Dossier Drive accessible : Papa - ATC Documents. » **Connexion Firebase/OAuth/Drive validée en production.**
- Bloquant sécurité : access token OAuth publié dans conversation ; révoquer autorisation Google de l'application ATC Documents, puis refaire OAuth Playground et enregistrer nouveau refresh token Cloudflare. Cette révocation invalidera le jeton actuellement stocké, donc ne pas tester Worker entre révocation et rotation.
- Upload reste désactivé ; sous-dossiers albums et transferts réels non testés. Ancien dossier Papa conservé intact.


### 2026-12-19 — Portail Papa : échec import photo, diagnostic préparé
- Sur PC, albums privés consultables, sélection d'album confirmée (« 0 photo(s) dans cet album »), upload activé dans Cloudflare (`PAPA_UPLOAD_ENABLED=true`).
- Envoi d'un PNG : `photo_upload_unavailable` ; requête POST HTTP 503 vers 05:39. Journaux HTTP disponibles, mais aucun journal Worker ; l'ancien catch masquait l'exception.
- Correctif ciblé commité sur main : `7b1b728`, `backend/papa-worker/src/index.js`, journal `papa_photo_upload_failed` avec code interne strictement filtré et nom de type ; réponse client inchangée. **Non déployé / non testé en production à ce stade.**
- L'utilisateur souhaite différer la rotation du jeton Google exposé ; ne pas relancer OAuth pour ce diagnostic. Ne pas modifier le Worker Ispagnac.
- **Reprise :** vérifier l'état réel du dépôt et le déploiement du Worker Papa, déployer le commit si nécessaire, refaire un seul envoi, consulter les journaux Worker, identifier la cause et corriger. Préserver les données et tester la non-régression.
- **Prompt de reprise :** « Reprends Portail Papa, consulte REGISTRE-A-FAIRE.md et REGISTRE-REPRISE.md puis le dépôt GitHub. Le POST photo retourne 503 photo_upload_unavailable ; un journal sûr a été ajouté au Worker Papa au commit 7b1b728, à déployer et diagnostiquer. Ne touche pas Ispagnac ni OAuth. »


### 2026-12-19 — Correctif diagnostic déployé sur Cloudflare
- L'utilisateur a confirmé `npx wrangler deploy` réussi : Worker `atc-papa-documents`, version Cloudflare `57961e2d-2085-4331-9c47-64cf40885cde`, URL `https://atc-papa-documents.wispy-dust-cc1c.workers.dev`.
- Configuration de production conservée : `PAPA_UPLOAD_ENABLED=true`, `PAPA_DRIVE_ROOT_FOLDER_ID=1Il5mS1lqvo5nIrLGfbYwMLUCw3UKFZsI` ; Durable Object `PAPA_ALBUMS` présent. Avertissement `cf` non bloquant.
- Le dossier Windows local est une archive ZIP sans `.git`; ancienne source `src/index.js` sauvegardée en `src/index.js.avant-diagnostic`; nouveau fichier téléchargé depuis GitHub et syntaxe `node --check` validée.
- Un premier déploiement a été annulé pour éviter l'écrasement de deux variables Cloudflare par des valeurs obsolètes dans `wrangler.toml`; fichier local corrigé puis déploiement réussi.
- **Prochaine action :** effectuer un seul nouvel envoi de photo, relever le résultat puis consulter les journaux Worker `papa_photo_upload_failed` si HTTP 503. Le transfert réel reste non validé.

### 2026-12-19 — Cause photo identifiée et correction GitHub non déployée
- `wrangler tail atc-papa-documents --format pretty` a montré : `papa_photo_upload_failed { code: 'image_metadata_not_allowed', type: 'Error' }` après préflight album réussi.
- `src/upload.js` appelait `rejectSensitiveMetadata` après les vérifications d'intégrité et avant OAuth/Drive ; cette règle rejetait les métadonnées courantes EXIF/XMP/ICC/IPTC.
- **Décision utilisateur explicite : conserver intégralement les métadonnées des photos du portail familial.** Commit `e53328f91bc25c67d8cb9bd66f4f88298ebe255d` : retrait de l'import et de l'appel à `rejectSensitiveMetadata` dans `backend/papa-worker/src/upload.js`. Les autres contrôles demeurent.
- **Non encore déployé** : le Worker Cloudflare tourne toujours sur la version `57961e2d-2085-4331-9c47-64cf40885cde`. Les tests et le transfert réel sont en attente.
- **Reprise immédiate :** depuis `backend\\papa-worker` du dossier Windows, sauvegarder `src\\upload.js`, télécharger la version GitHub corrigée via `curl.exe -fL https://raw.githubusercontent.com/didoun31770-ui/portail-papa/main/backend/papa-worker/src/upload.js -o src\\upload.js.nouveau`, copier vers `src\\upload.js` après sauvegarde, vérifier `node --check src\\upload.js`, déployer avec `npx wrangler deploy` (vérifier que `PAPA_UPLOAD_ENABLED=true` et le bon dossier Drive restent configurés), puis retester un envoi réel. Ne pas réinitialiser OAuth.

- **Déploiement confirmé par l'utilisateur le 19/12/2026 :** `npx wrangler deploy` réussi pour `atc-papa-documents`, version Cloudflare `63188b3b-389f-455c-a9d8-3212c63e90b5`. Bindings présents : `PAPA_ALBUMS`, `PAPA_UPLOAD_ENABLED=true`, `PAPA_DRIVE_ROOT_FOLDER_ID=1Il5mS1lqvo5nIrLGfbYwMLUCw3UKFZsI`. Sauvegarde locale de `src/upload.js` effectuée, téléchargement GitHub réussi, `node --check src/upload.js` réussi. **Test réel d'envoi d'une photo précédemment refusée encore attendu ; ne pas déclarer la fonctionnalité validée avant résultat.**

### 2026-12-19 — Import photo validé par l'utilisateur
- Après déploiement du correctif qui retire le rejet des métadonnées (version Worker `63188b3b-389f-455c-a9d8-3212c63e90b5`), nouvel essai réel : message utilisateur **« Photographie enregistrée. »**
- **PAPA-184 : transfert fonctionnel validé.** La politique conserve les octets originaux sans opération de suppression de métadonnées dans la chaîne d'import. Aucune nouvelle configuration OAuth ou Cloudflare nécessaire.
- Contrôles distincts non encore effectués : réouverture de la photo après actualisation et comparaison du fichier Drive avec l'original. Ne pas les déclarer validés.

### 2026-12-19 — Rectification de cadrage : optimisation photo et albums unifiés
- L'utilisateur rappelle la **spécification prioritaire documentée** (PAPA-030 et décisions 18/12) : conserver les originaux dans Drive, générer automatiquement une version optimisée pour l'affichage web (WebP préféré, ~1600–2000 px) et une miniature (~320 px), gérer orientation, compression, affichage fluide et albums collaboratifs père/fils. Le maintien des métadonnées visait avant tout à lever un refus inutile, pas à abandonner l'optimisation.
- Audit code : `version-b/assets/js/private-albums.js` réencode actuellement en JPEG qualité 0.86, côté maximum 3000 px, via canvas avant envoi ; il ne transfère donc **pas l'original** et supprime ses métadonnées. `version-b/assets/js/albums.js` présente seulement deux albums historiques statiques ; `souvenirs/prives.html` contient les albums dynamiques Drive, séparés de la galerie principale.
- La validation « Photographie enregistrée » prouve le transfert de la version réencodée, **pas** la conservation des métadonnées ou de l'original. Les déclarations antérieures selon lesquelles les métadonnées de la photo testée auraient été conservées sont à rectifier.
- Prochaine priorité : aligner architecture et UI sur PAPA-030, sans nouvelle sécurisation superflue : original Drive, dérivés optimisés/miniatures, albums dynamiques dans Souvenirs, tests réels et non-régression. Aucun changement de code supplémentaire effectué à cette étape.

### 2026-12-19 — Décision utilisateur définitive : stockage photo minimal
- **Remplace les hypothèses précédentes** de conservation de l'original Drive : NE PAS sauvegarder l'original. L'original reste uniquement sur l'appareil source de l'utilisateur.
- Avant transfert, le navigateur corrige l'orientation, redimensionne et compresse la photo pour obtenir une version d'affichage légère ; il génère aussi une petite miniature dérivée.
- Google Drive doit contenir **exactement deux ressources par photo** : la photo optimisée et sa miniature. Pas de troisième original, ni de duplication inutile. Les tailles cibles seront validées par des tests de qualité/poids.
- La galerie charge les miniatures en priorité et ne récupère la version optimisée que lors de l'ouverture. Garder les contrôles d'accès existants.
- État réel : le client `private-albums.js` ne transmet actuellement qu'un JPEG recompressé (max 3000 px, qualité .86) ; le couple photo optimisée + miniature et son affichage ne sont pas encore implémentés. Ne pas déclarer la fonction livrée sans test bout en bout.
- La mention précédente « original Drive + dérivés » est désormais **obsolète**. Priorité : raccordement minimal sans réécriture du système fonctionnel.

### 2026-12-19 — Première correction effective : réemploi optimiseur Ispagnac
- Commit `39c6f63524f9d236b3798d0060794a71fb5f93c0` : `version-b/assets/js/private-albums.js` importe désormais `optimizePhoto` et `photoIssue` du module déjà réutilisé `version-b/assets/js/photo-optimize.mjs`, à la place du convertisseur JPEG ad hoc. Contrôle JPEG/PNG/WebP jusqu'à 25 Mo en entrée ; résultat JPEG optimisé <= 2 Mo avant transfert. Aucun original n'est transféré par ce chemin.
- **Non réalisé** : miniature distincte dans Drive, liaison miniature/photo dans le Worker, galerie qui charge seulement les miniatures, affichage des albums privés dans `souvenirs/index.html`. Les routes actuelles du Worker ne prennent en charge qu'un seul fichier Drive indexé par photo. Ne pas envoyer une deuxième image via la route photo existante : elle serait indexée comme une photo supplémentaire, sans lien avec la première.
- **Tests non effectués** : navigateur, authentification, Drive réel, non-régression. Déploiement Worker inchangé. Prochaine étape : étendre index/route de manière compatible pour un couple image optimisée + miniature, puis intégrer les albums dans Souvenirs, avec tests.

### 2026-12-19 — Souvenirs : interface albums partagés raccordée
- Commits `d06f483`, `8c000f4`, `350a04e` : la page `version-b/souvenirs/index.html` contient maintenant les formulaires et albums privés existants, en plus des 13 photos historiques. Le bouton « + Album » mène au formulaire réel, remplaçant l'ancien dialogue fictif. Styles isolés `version-b/assets/css/private-albums.css`.
- Contrôles statiques réussis : tous les IDs requis par `private-albums.js` présents, CSS chargé, albums historiques et script conservés, ancien faux dialogue non chargé, aucun Data URI / Base64 d'image dans les fichiers modifiés.
- **Non validé en conditions réelles** : chargement Firebase, affichage Drive, création, upload, smartphone. La galerie privée charge encore les images optimisées entières et le backend ne sait toujours pas associer une miniature distincte ; ceci reste à implémenter et tester. Ancienne page `prives.html` conservée pour retour arrière.

### 2026-12-19 — Préparation miniatures sans régression backend
- Commit `1d716e7` : nouveau module indépendant `version-b/assets/js/photo-thumbnail.mjs` : miniature JPEG de 480 px maximum, cible 60 Ko maximum, dérivée exclusivement de la photo déjà optimisée. Aucun original, Data URI ou Base64. **Module créé mais non encore raccordé à l'upload.**
- L'API du Worker ne possède pas encore de contrat permettant de rattacher une miniature à une photo ; ne surtout pas utiliser la route POST /photos existante pour la miniature (elle créerait une deuxième photo). Nécessité d'une route/transaction associant les deux fichiers, avec compensation des échecs.
- Point bloquant à vérifier au déploiement : le Worker comporte le verrou `PAPA_UPLOAD_ENABLED` ; si la variable n'est pas `true`, l'upload renvoie 503. Aucun déploiement ni changement de variable effectué.

### 2026-12-19 — Couple photo optimisée + miniature raccordé (code, NON déployé)
- Commits `e173650`, `b9c6258`, `5dd99a5`, `86724ce`, `8c05d38` : l'index Durable Object conserve désormais `thumbnailDriveFileId` et `thumbnailSize` liés à la photo ; ajout routes authentifiées `POST/GET /v1/papa/albums/:albumId/photos/:photoId/thumbnail` ; lecture protégée, contrôle de propriétaire pour l'ajout, vérification MIME/poids, tentative de nettoyage d'une miniature non indexée et garde contre suppression sur réponse d'indexation incertaine.
- Client : génération d'une miniature depuis la photo optimisée, upload de la photo puis miniature associée, affichage paresseux via IntersectionObserver et ouverture de la photo optimisée sur clic. Compatibilité des photos anciennes sans miniature (fallback vers photo optimisée).
- **Attention** : deux appels réseau distincts ; si le second échoue, la photo principale demeure indexée sans miniature, erreur explicite. Pas de transaction globale atomique des deux fichiers. Un échec indéterminé peut nécessiter réconciliation manuelle.
- Contrôles de présence des routes, associations et absence de Base64 effectués sur sources GitHub ; **aucun test Node/browser réel ni déploiement Cloudflare effectué**. Variable `PAPA_UPLOAD_ENABLED` doit être vérifiée : si `false`, upload bloqué en production. Vérifier également l'absence de régression des tests Worker avant déploiement.

### 2026-12-19 — Renforcement miniatures et tests CI
- Commit `813acc5` : la génération de miniatures tente désormais plusieurs réductions de dimensions en plus des niveaux de compression pour respecter le plafond de 60 Ko.
- Commit `1ae5e5e` : ajout de `backend/papa-worker/test/photo-thumbnail.test.mjs` couvrant association unique, compatibilité anciennes photos, contrôle propriétaire, doublons et tailles invalides.
- Commit `7a87080` : ajout du workflow `.github/workflows/papa-photo-tests.yml` : tests Node 22, vérification syntaxique, absence de Base64/Data URI d'images et existence des ressources essentielles.
- **CI non encore confirmée** : la recherche de workflow run pour ce commit ne retournait aucun résultat au moment de la vérification. Ne pas annoncer tests passés. Worker Cloudflare non déployé ; la variable `PAPA_UPLOAD_ENABLED` et l'essai réel restent à contrôler.

### 2026-12-19 — CI confirmée et robustesse navigateur
- GitHub Actions run `50449110535` pour le commit `7a87080` : statut `completed`, conclusion `success`. Tests unitaires miniatures, syntaxe et vérifications statiques exécutés par le workflow ; ceci **ne vaut pas validation Firebase/Drive/Cloudflare en production**.
- Commit `a3d785b` : libération des IntersectionObserver lors du changement d'album et fallback sans IntersectionObserver pour navigateurs incompatibles.
- **Toujours non réalisé** : déploiement Worker Cloudflare et validation bout-en-bout avec photo réelle. Aucun outil de déploiement Cloudflare n'est connecté dans cette session. Vérifier la variable `PAPA_UPLOAD_ENABLED` avant essai ; une valeur `false` bloque volontairement les transferts.

### 2026-12-19 — Vérification avant déploiement (suite)
- CI précédemment validée : GitHub Actions run `50449110535`, conclusion `success`.
- Commit `e051f99` : correction d'un bug d'affichage : les commentaires privés renvoient `body` (et non `text`) ; formulaires de photo/commentaire masqués tant qu'aucun album n'est sélectionné ou si l'utilisateur est déconnecté.
- Commit `4310b25` : le workflow GitHub Actions lance désormais **tous les tests Worker existants** (`backend/papa-worker/tests/*.test.mjs`) en plus des nouveaux tests miniatures, avant vérifications syntaxiques et Base64.
- Résultat de cette nouvelle exécution : **non encore disponible** au moment de la vérification. Ne pas déployer sur la base de l'ancien succès seulement.
- Aucun accès de déploiement Cloudflare n'est disponible ici ; ne pas prétendre avoir déployé. L'exemple `backend/papa-worker/wrangler.toml.example` ne doit pas être confondu avec la configuration active. Avant activation de `PAPA_UPLOAD_ENABLED`, vérifier Worker, bindings Durable Object, secrets existants, réconciliation et essai réel.

### 2026-12-19 — Correction de 4 échecs CI (avant déploiement)
- Workflow étendu run `50449278325` : **échec** (193 tests réussis, 4 échoués sur 197), dans `tests/image-pipeline.integration.test.mjs` : les images JPEG EXIF, JPEG IPTC, PNG tEXt, WebP EXIF étaient acceptées alors que les tests exigent leur rejet avant OAuth/Drive. Ce résultat remplace le statut de tests complets « en attente ».
- Commits `d580297`, `513a388`, `4c1b8b1` : module `src/image-metadata.js` de détection des segments EXIF/IPTC/XMP/texte, refus côté `upload.js` avant jeton OAuth/Drive, contrôle identique pour la miniature JPEG. Les tests existants n'ont pas été modifiés ni affaiblis.
- Nouvelle CI **à confirmer** ; aucun déploiement Cloudflare effectué. Rester sur Worker existant en production jusqu'à tests verts et vérification de configuration.

### 2026-12-19 — Déploiement et transfert réel Papa (version actuelle)
- CI GitHub Actions `50450688575` : **success** pour le correctif ICC, commit `95bdde5`.
- Diagnostic réel initial via `wrangler tail` : `papa_photo_upload_failed { code: 'embedded_metadata_not_allowed', type: 'Error' }`. Cause : profil ICC d'un JPEG généré par navigateur refusé par le contrôle de métadonnées.
- Correction `backend/papa-worker/src/image-metadata.js` : autoriser APP2 `ICC_PROFILE` tout en refusant APP1 EXIF/XMP, APP13 IPTC, COM et APP2 non ICC. Test d'intégration ajouté/corrigé.
- Utilisateur a téléchargé le seul fichier modifié avec curl, puis exécuté `npx wrangler deploy`. Déploiement confirmé : Worker `atc-papa-documents`, version `86a0e312-da65-4409-83cb-3613f2ba2cc6`, `PAPA_UPLOAD_ENABLED=true`, liaison `PAPA_ALBUMS` présente.
- **Validation utilisateur en production :** « Photographie et miniature enregistrées. » Les deux uploads ont été acceptés. **Non encore validé indépendamment :** affichage des deux images après fermeture/réouverture de l'album ; ne pas annoncer un bout-en-bout complet avant cela.
- Décision actuelle : **ne jamais transférer l'original**, uniquement JPEG optimisé et miniature ; conserver l'original sur l'appareil local. Les anciennes notes PAPA-184 sur l'import d'originaux sont historiques et remplacées par cette décision.
- Reprise prochaine conversation : lire `REGISTRE-REPRISE.md` et `REGISTRE-A-FAIRE.md`, vérifier dépôt GitHub `didoun31770-ui/portail-papa` ; demander seulement si photo et miniature s'affichent après réouverture. Si oui, marquer la validation bout-en-bout. Ne pas modifier OAuth/Drive/Cloudflare sans anomalie constatée.

### 2026-12-19 — Validation finale de l'affichage privé
- Confirmation explicite de l'utilisateur : après fermeture et réouverture de l'album, la miniature est visible et la photographie s'ouvre en grand. Le parcours réel upload JPEG optimisé + miniature, persistance et consultation est **validé par l'utilisateur**.
- Aucun nouveau déploiement nécessaire pour ce point. Conserver la version Cloudflare validée `86a0e312-da65-4409-83cb-3613f2ba2cc6` et la possibilité de retour arrière.

### 2026-12-19 — Galerie Souvenirs unifiée (modifications GitHub non validées sur téléphone)
- Demande confirmée : abandon des invitations, conservation des droits existants ; « Mon compte » accessible depuis Réglages.
- Modifié `version-b/souvenirs/index.html`, `version-b/assets/js/private-albums.js`, `version-b/assets/css/private-albums.css`, `version-b/compte.html`, `version-b/parametres.html` : albums Drive ajoutés à `#albums`, création par bouton « + Album », import multiple, textes de compte actualisés.
- **Statut : code commité, pas de test réel ni validation utilisateur de cette nouvelle interface.** L'accès aux albums Drive reste conditionné à une session Firebase autorisée. Les anciens albums restent statiques.
- À reprendre : vérifier sur téléphone l'affichage de « Retest », l'ouverture, les trois vues, la création, l'import multiple et la connexion depuis Réglages. Contrôler la CI et corriger toute anomalie avant validation. Ne pas modifier le Worker opérationnel sans nécessité.
- Prompt de reprise : « Reprends Portail Papa depuis les registres GitHub ; vérifie les changements de galerie unique du 19/12, la CI et le comportement réel sur téléphone avant toute autre évolution. »

- 2026-12-19 : signalement téléphone v1.0.6 : lien « Mon compte » perçu comme texte non cliquable. Correction GitHub `859c8769` : bouton contrasté dans `version-b/parametres.html`, et correction lien bas de page Souvenirs. **Non encore validé sur téléphone** ; version affichée toujours 1.0.6.

### 2026-12-19 — Correction affichage albums Drive v1.0.16 (non validée utilisateur)
- Captures téléphone : albums Drive visibles mais cartes différentes ; clic sur Retest ouvrait le panneau d'import/commentaires au lieu du diaporama ; miniatures cassées dans le panneau.
- GitHub : `albums.js` fournit `window.papaAlbumViewer.openPrivate` pour réutiliser le diaporama historique avec récupération authentifiée des images ; `private-albums.js` affiche les photos Drive dans les mêmes `.album-card/.thumbs`, clic photo → diaporama ; gestion import/commentaires séparée sur bouton secondaire ; panneau masqué au repos. `souvenirs/index.html` passe en 1.0.16 ; CSS adapté.
- Vérification syntaxique JS OK. **Pas encore testé sur appareil ni CI confirmée.** Tester Retest, défilement, vue liste/mosaïque/étendue, import et commentaires ; vérifier absence de régression et disponibilité des miniatures. Ne pas modifier les fichiers Drive.

### 2026-12-19 — Souvenirs 1.0.17
- Retour utilisateur v1.0.16 : affichage photos validé mais action ajout/commentaire crée une ligne supplémentaire ; chargement photo Drive plus lent que les images statiques.
- GitHub : bouton d'action compact « ＋ » à droite du titre, sans ligne additionnelle ; cache mémoire des photos optimisées Drive déjà chargées, déduplication des requêtes en cours, préchargement de la suivante après affichage ; `souvenirs/index.html` v1.0.17 avec nouveaux paramètres de cache. Aucune modification du Worker ni de Drive.
- Syntaxe des deux JS contrôlée. **Tests fonctionnels sur téléphone et CI non confirmés.** Tester les trois vues, le diaporama, l'action +, le retour arrière, le chargement et la persistance des photos. Les photos Drive peuvent rester plus lentes au premier affichage.

### 2026-12-19 — Demande suppression albums et photos
- L'utilisateur demande la suppression des deux albums « test » et, de façon générale, la suppression d'albums créés dans l'application ainsi que de photos individuelles.
- Audit du Worker `backend/papa-worker/src/index.js` : routes albums actuellement GET/POST seulement ; photo individuelle GET seulement ; DELETE n'existe que pour commentaires. La suppression nécessite développement backend, gestion cohérente des fichiers Drive et index Durable Object, contrôles d'accès, confirmations UI et tests. **Aucune suppression effectuée et aucune fonctionnalité DELETE annoncée comme opérationnelle.**
- Préserver Cascade d'Ars et Via Ferrata (ressources statiques GitHub). Ne pas supprimer « test » sans confirmation utilisateur au moment de l'action. Prochaine étape : implémenter et tester les suppressions puis déployer le Worker avant test mobile.

### 2026-12-19 — Suppressions développées, non déployées
- `backend/papa-worker/src/index.js` : routes DELETE photo (Drive original optimisé + miniature, puis index DO), DELETE album vide (et commentaires). Vérification des identités ; suppression d'album rempli orchestrée côté client, photo par photo, puis album. Les albums statiques ne sont pas concernés.
- `version-b/assets/js/private-albums.js` : corbeille album, suppression photo, confirmations explicites et messages d'échec. `private-albums.css` : contrôles compacts.
- Syntaxe JS frontend et Worker vérifiée après correction de la route album. **Aucun déploiement Cloudflare, aucun test intégré/CI, aucune suppression réelle effectués**. Ne pas activer les boutons en production tant que Worker n'est pas déployé et testé. Version HTML actuelle 1.0.17 inchangée.
- Risques à tester : suppression partielle d'album rempli si un fichier Drive échoue, relance idempotente (404 Drive), droits propriétaire/superadmin, conservation des albums historiques, photos et miniatures, cache diaporama. Les deux albums « test » restent intacts.
- Reprise : contrôler CI, tests locaux backend et UI ; déployer Worker `atc-papa-documents` explicitement ; vérifier routes DELETE sur album de test ; ensuite actualiser URL JS et version Souvenirs, valider sur téléphone.

### 2026-12-19 — Contrôle avant activation des suppressions
- Correction critique commit `de488b0498662b8f8703452cf8e43207811c0fa3` : `photoParts` doit être initialisé avant `albumDeleteRoute` dans le Worker (évite ReferenceError sur les requêtes). Les workflows GitHub « Papa Worker checks » et « Papa - tests photos et ressources » étaient **en attente (queued)** lors du contrôle.
- Aucun accès de déploiement Cloudflare disponible ici ; ne pas affirmer que le Worker a été déployé. Ne pas incrémenter la version publique ni activer la suppression UI avant réussite CI et déploiement. Photos et albums inchangés.

### 2026-12-19 — CI suppressions : corrections de tests et garde-fou
- CI du commit `de488b0` : 193/194 et 197/198 réussis, échec unique du test ancien « DELETE non autorisé » (DELETE est désormais une méthode prévue). Test remplacé par PUT non autorisé ; tests supplémentaires d'accès anonyme ajoutés.
- CI `3225723` : tests supplémentaires ont révélé qu'en l'absence de binding `PAPA_ALBUMS`, le Worker retourne 503 avant vérification Firebase ; fixtures corrigées au commit `1de7a32`. Résultat de ce dernier commit à vérifier.
- **Sécurité** : contrôles de suppression explicitement masqués via `DELETE_ENABLED=false` et CSS `[hidden]`, jusqu'à tests et déploiement Cloudflare. Ne pas activer sans validation. Aucun fichier supprimé.

### 2026-12-19 — CI Worker réussie, publication suspendue
- GitHub Actions **Papa Worker checks** sur commit `1de7a3210bb13080cdf1b4e7f736cea19504d931` : **completed/success** (vérifié via GitHub). Les échecs précédents concernaient les tests devenus obsolètes et fixtures d'authentification.
- Contrôle du code : `DELETE` figure déjà dans CORS ; vérification propriétaire photo/superadmin ; album vide seulement côté DO ; fichiers Drive supprimés avant index ; `DELETE_ENABLED=false` et CSS `[hidden]` conservent les corbeilles invisibles.
- **Non validé** : tests bout-en-bout réels avec Drive/Cloudflare, déploiement du Worker, activation UI et test sur téléphone. Aucune suppression de donnée. Déploiement Cloudflare impossible depuis les outils actuellement accessibles ; intervention par environnement Wrangler authentifié requise.

### 2026-12-19 — Autorisations de suppression albums multi-auteurs
- Correction commit `0ebbc1d` : ajout de l'action interne `/photos/can-delete` ; autorise auteur de la photo, créateur de l'album ou superadmin, refuse les tiers ; contrôle **avant** toute suppression Drive et recontrôle transactionnel lors de la suppression d'index. Permet au créateur de supprimer un album contenant des photos ajoutées par d'autres.
- Tests commit `0b84c1f` : créateur/contributeur/tiers et photo inexistante. Workflow « Papa Worker checks » **queued** au dernier contrôle ; résultat à vérifier.
- **Aucun déploiement Cloudflare ni suppression réelle**. UI `DELETE_ENABLED=false` ; conservation des données. Reprendre par validation CI, tests intégrés et déploiement Cloudflare authentifié, puis activation UI.

### 2026-12-19 — CI permissions validée et géométrie des miniatures
- CI `Papa Worker checks` commit `0b84c1fd2cb2d1f72fa7c786d1a4b9503f701df1` : **completed/success** (vérification GitHub). Autorisations photo auteur / créateur album / superadmin testées.
- CSS commit `16b6b7d` : dimensions des miniatures et bouton de suppression album harmonisés avec les vues existantes ; aucun test sur smartphone.
- Déploiement toujours bloqué faute d'accès Cloudflare Wrangler. La configuration `backend/papa-worker/wrangler.toml.example` est un exemple et ne doit pas écraser la configuration de production ; utiliser le poste/environnement Wrangler déjà configuré pour `atc-papa-documents`.
- Suppressions frontend toujours `DELETE_ENABLED=false` ; aucun album ou photo supprimé.

### 2026-12-19 — Worker déployé, santé validée, UI activée
- L'utilisateur a déployé `atc-papa-documents` via `npx wrangler deploy` : version Cloudflare `be1b3fa1-4465-4c8a-bff7-05ff3b9d2c3f`, bindings `PAPA_ALBUMS`, `FIREBASE_WEB_API_KEY`, `PAPA_UPLOAD_ENABLED=true`, `PAPA_DRIVE_ROOT_FOLDER_ID` affichés. Pas de modification volontaire des secrets OAuth.
- Vérification fournie par l'utilisateur : `GET /health` retourne HTTP 200 et `{"service":"atc-papa-documents","phase":"albums","deployed":true}`.
- Frontend GitHub Pages : `DELETE_ENABLED=true` commit `11eff8834c8508f49670e6b4b9434e91c523a121` ; activation des corbeilles pour albums privés et photos. Publication Pages et test authentifié de suppression non encore confirmés.
- Prochaines étapes : actualiser Pages, supprimer un album test vide après confirmation utilisateur, vérifier disparition ; tester une photo test, vérifier droits et absence de régression. Aucun contenu supprimé par l'assistant.

### 2026-12-19 — Corbeilles absentes sur téléphone
- L'utilisateur confirme les corbeilles visibles sur ordinateur, absentes sur smartphone même dans Chrome avec paramètre `?maj=19122026` sur l'accueil.
- Diagnostic : `version-b/souvenirs/index.html` pointait encore sur `private-albums.js?v=1.0.17` et `private-albums.css?v=1.0.17` malgré activation ; risque de ressources anciennes via cache du navigateur/PWA.
- Correction commit `1f2485c` : passage des deux références à `?v=1.0.18`. Attendre propagation GitHub Pages et demander de tester directement `/version-b/souvenirs/index.html?maj=19122026b` dans Chrome mobile. Ne pas conclure avant confirmation.

### 2026-12-19 — Une couverture par album (mobile et bureau)
- Demande : en vue mosaïque ET liste, une seule miniature de couverture par album privé, pas toutes les photos les unes sous les autres.
- JS commit `c1def57` : la boucle de rendu des cartes limite à une photo ; le visualiseur garde l'ensemble `items` et sa navigation. Le panneau de gestion de l'album expose des commandes textuelles de suppression photo par photo, indépendamment de la couverture.
- CSS commit `9881a1b` : commandes photo dans panneau de gestion. Page Souvenirs commit `0694aca` : cache-busting JS/CSS `1.0.19` pour smartphone.
- Pas de test visuel réel encore confirmé ; aucune donnée supprimée. Les albums historiques restent inchangés.

### 2026-12-19 — Confirmation suppression personnalisée
- Utilisateur confirme : corbeilles visibles sur smartphone et PC ; suppression d'un album test réussie. La boîte `window.confirm` native est jugée disgracieuse.
- `photo-messages.js` commit `ba20497` : nouvelle API asynchrone `PapaPhotoMessages.confirmDelete` (dialog natif HTML stylisé, boutons Annuler/Supprimer, fermeture clavier, réponse booléenne).
- `private-albums.js` commit `f148238` : remplacement des trois confirmations natives (album, photo sur carte, photo depuis gestion) par `await PapaPhotoMessages.confirmDelete`.
- `photo-messages.css` commit `b64bafe` : charte du portail, SVG externe corbeille, adaptation mobile ; `souvenirs/index.html` commit `2184c25` : versions des assets actualisées.
- À confirmer sur téléphone : affichage de la nouvelle fenêtre, annulation sans suppression, validation effective. Aucun test visuel utilisateur effectué à ce stade.

### 2026-12-19 — Ajout de photos depuis le bouton +
- L'utilisateur demande une fenêtre modale guidée au lieu du défilement vers le panneau de gestion en bas de page.
- `private-albums.js` commits `91e4ee5`, `c3d5dcc` : clic + ouvre dialogue, choix multiple JPEG/PNG/WebP, étapes réelles optimisation/miniature/transfert/confirmation, progression par photo, succès/erreur, fermeture interdite pendant transfert. Logique de transfert partagée avec ancien formulaire (conservé pour compatibilité). Empêche double transfert en cliquant sur Terminer.
- CSS `photo-messages.css` commit `a9100ae`, publication cache-bust `souvenirs/index.html` commit `6fc6fcc` (`private-albums.js?v=1.0.21`, CSS v4).
- À tester sur mobile et ordinateur avec un petit fichier : sélection, progression, ajout effectif, miniature, fermeture, annulation et échec. Aucun upload utilisateur effectué par l'assistant.

### 2026-12-19 — Création d'album en message box
- L'utilisateur signale que le bouton + Album fait encore défiler la page vers la section basse. Souhaite la même fenêtre stylisée que pour ajouter des photos.
- `private-albums.js` commit `3526c9c` : clic + Album ouvre un dialogue de création (nom, Annuler, Créer, état réel de l'appel API, confirmation, Terminer) sans défilement pour utilisateur connecté ; le parcours connexion conserve l'aide existante. Pas de changement Worker.
- `photo-messages.css` commit `8ba49a7` : charte graphique et mobile ; `souvenirs/index.html` commit `deaccac` : cache-busting CSS v5, JS 1.0.22.
- À tester : affichage téléphone/PC, annulation, création unique, affichage nouvel album, erreur réseau ; ne pas confondre publication avec validation utilisateur.

### 2026-12-19 — Retrait du panneau bas de gestion des albums
- Demande utilisateur : retirer le panneau en bas de page, devenu redondant avec les modales ; ne pas retirer la barre de navigation fixe.
- `souvenirs/index.html` commit `8f0cc5b` : section `private-souvenirs-section` conservée techniquement pour les références JS, mais définitivement masquée (`hidden`, `display:none`) ; ressources JS v1.0.23/CSS v6.
- `private-albums.js` commit `17c80f6` : suppression photo par photo disponible depuis la modale + de chaque album (chargement réel de toutes les photos), connexion non établie renvoie aux paramètres.
- `photo-messages.css` commit `0df8f2f` : présentation de la gestion des photos dans la fenêtre. Aucune suppression de données effectuée. Test mobile à confirmer.

### 2026-12-19 — Dégagement des dernières sections sous la barre fixe
- Signalement utilisateur : dernière section masquée par le menu bas dans Souvenirs et Réglages.
- `version-b/assets/css/style.css` commit `e5d15a2` : réserve d'espace de défilement pour `main` des pages avec navigation fixe en mobile, incluant la zone safe-area ; priorité CSS sur anciens paddings inline.
- Cache-busting style `nav3` dans `version-b/parametres.html` commit `4168f0b` et `version-b/souvenirs/index.html` commit `a56a85a`.
- À confirmer sur smartphone en fin de page, y compris PWA. La barre reste fixe.

### 2026-12-19 — Ratio naturel du diaporama
- Signalement : dans l'album Retest, passage capture écran 16:9 vers photo téléphone portrait conserve une présentation trop large.
- `version-b/assets/css/albums.css` commit `c359bb3` : zone diaporama centrée, image à largeur/hauteur automatiques, maximums selon écran et viewport, flèches positionnées sans contraindre le ratio ; `souvenirs/index.html` commit `17924cf` : CSS albums v1.0.7.
- À tester avec l'album Retest sur smartphone : paysage → portrait → paysage, sans recadrage ni débordement ; les fichiers originaux ne sont pas modifiés.

### 2026-12-19 — Harmonisation des bandeaux hauts
- Signalement utilisateur : hauteurs incohérentes, versions différentes, page Venir sans version, Souvenirs avec Accueil à la place de Réglages.
- Sept pages corrigées directement : `index.html`, `carburants.html`, `venir.html`, `actualites.html`, `parametres.html`, `souvenirs/index.html`, `compte.html` ; en-tête commun `PORTAIL PAPA / Version 1.0.23 / ⚙ Réglages`.
- `assets/js/bottom-nav.js` commit `f4ede34` synchronise dynamiquement version et lien Réglages ; cache-busting v5. `assets/css/style.css` commit `15765dd` fixe dimensions/espacement ; cache-busting nav4.
- À tester visuellement sur mobile/PC, y compris pages secondaires non encore inventoriées ; vérifier également que la version affichée correspond à la politique de version du projet. Aucune modification du Worker.

### 2026-12-19 — Photo de couverture sélectionnable (préparée, non activée)
- Demande : première photo importée par défaut, choix ultérieur d'une autre photo parmi toutes celles de l'album, couverture commune aux vues Liste/Mosaïque et appareils.
- Backend `backend/papa-worker/src/index.js` commit `23354f5` : endpoint PATCH `/v1/papa/albums/{id}` avec `coverPhotoId`, validation de l'appartenance de la photo, autorisation créateur/superadmin, stockage transactionnel dans l'album Durable Object. **NON DÉPLOYÉ SUR CLOUDFLARE**.
- Frontend `private-albums.js` commits `3dc9ee9`, `4c37068` : préparation de la sélection dans la modale +, et lecture de la couverture dans la mosaïque/liste. **COVER_ENABLED=false** tant que le Worker n'est pas déployé ; comportement actuel inchangé.
- Reprise : vérifier JS et tests backend, déployer Worker via Wrangler sans toucher OAuth, activer `COVER_ENABLED=true`, cache-buster JS, vérifier sélection et persistance sur 2 appareils, tests suppression de la couverture (repli sur première photo).

### 2026-12-19 — Correction des mises à jour PWA
- Signalement : après fermeture/réouverture de la PWA, anciennes versions de bandeaux sur plusieurs pages jusqu'au rafraîchissement manuel.
- Audit : `version-b/sw.js` utilisait `portail-papa-shell-v2`, conservait les documents HTML et ressources en cache de secours, stratégie network-first ; risque de documents anciens servis après échec réseau. Le cache HTML du navigateur peut également conserver des pages.
- Correctif commit `2ed87e1` : cache shell v3, suppression des anciennes générations à l'activation, navigation HTML exclusivement en réseau avec `cache:no-store` ; images/CSS/JS restent disponibles depuis cache en cas d'échec réseau. Conséquence assumée : pages HTML non accessibles hors ligne.
- `theme-install.js` commit `89f6c9d` : enregistrement SW `updateViaCache:none` et contrôle `registration.update()` ; cache-busting v3 sur les sept pages principales.
- À tester sur PWA installée après publication : première ouverture (mise à jour SW), fermeture/réouverture, navigation sans rechargement manuel, comportements hors ligne, pages secondaires ; aucune validation utilisateur à ce stade.

### 2026-12-19 — Bandeau Accueil encore comprimé
- Cause vérifiée : `home-visit.css` conservait `.home-screen .top.wrap` (51px/5px) et `.home-screen .top .mark` (32px), plus spécifiques que les règles communes de `style.css`.
- Correctif commit `f9e6a97` : surcharge ciblée `header.top` pour rétablir les dimensions communes sans modifier la compacité du contenu d'accueil ; `index.html` cache-bust `home-visit.css?v=9`, commit `d07b7a3`.
- À confirmer sur smartphone.

### 2026-12-19 — Reprise sélection couverture
- Backend PATCH et interface de choix préparés précédemment ; Worker Cloudflare non déployé, `COVER_ENABLED=false`.
- Correction importante de syntaxe `private-albums.js` : séquence littérale `\\n` après commentaire `COVER_ENABLED` neutralisait la déclaration `DELETE_ENABLED` ; correction commit `9a3222c`. Ne pas activer couverture sans déploiement Worker et validation.

### 2026-12-19 — Couverture des albums activée
- Utilisateur a déployé Cloudflare Worker `atc-papa-documents`, version `80396ea6-6307-4b00-9716-cdf025b16d28` (Wrangler 4.176.0, succès rapporté).
- Activation `COVER_ENABLED=true` dans `version-b/assets/js/private-albums.js`, commit `12663e9`; cache-bust JS v1.0.24 dans `version-b/souvenirs/index.html`, commit `549c471`.
- Fonction : dans la fenêtre + d'un album, choisir une photo parmi la liste ; couverture affichée dans Liste/Mosaïque ; première photo par défaut. Backend limite changement au créateur ou superadmin.
- Validation utilisateur en conditions réelles encore à effectuer ; aucune confirmation d'un PATCH réussi à ce stade.

## POINT DE REPRISE PRIORITAIRE — 19/12/2026 (nouveau fil)
**État le plus récent, faisant foi sur les notes antérieures :** le Worker Cloudflare `atc-papa-documents` a été déployé avec succès par l'utilisateur, version `80396ea6-6307-4b00-9716-cdf025b16d28`. La fonctionnalité de sélection de photo représentative est ACTIVÉE côté frontend (`COVER_ENABLED=true`, commit `12663e9` ; cache-bust `private-albums.js?v=1.0.24`, commit `549c471`). Les mentions précédentes « non déployé / désactivé » sont historiques et OBSOLÈTES. **Aucun test réel du changement de couverture n'a encore été confirmé.**

**Première action dans le prochain fil :** demander à l'utilisateur le résultat du test dans l'album « Retest » (bouton +, sélectionner seconde photo comme couverture, vérifier vues Liste/Mosaïque et persistance après réouverture). En cas d'échec, inspecter le dépôt GitHub et la réponse PATCH, ne pas refaire les développements déjà réalisés.

**Autres validations encore ouvertes :** cohérence du bandeau Accueil après correctif `home-visit.css?v=9` ; PWA cache SW v3 sans actualisation manuelle ; adaptation portrait/paysage du diaporama ; dialogues d'ajout/suppression ; navigation mobile sans masquage de la dernière rubrique. Préserver les albums historiques Cascade d'Ars / Via ferrata, ne pas toucher aux secrets, OAuth ni `wrangler.toml` sans nécessité. Registres à tenir à jour.

**Dépôt :** https://github.com/didoun31770-ui/portail-papa
**Application :** https://didoun31770-ui.github.io/portail-papa/version-b/
**Souvenirs :** https://didoun31770-ui.github.io/portail-papa/version-b/souvenirs/index.html
**Worker :** https://atc-papa-documents.wispy-dust-cc1c.workers.dev

### PROMPT DE REPRISE À COPIER
« Reprenons le projet Portail Papa depuis les registres GitHub du dépôt didoun31770-ui/portail-papa, en particulier le point de reprise du 19 décembre 2026 dans REGISTRE-REPRISE.md et REGISTRE-A-FAIRE.md. Le Worker Cloudflare est déployé (version 80396ea6-6307-4b00-9716-cdf025b16d28) et la sélection de la photo de couverture est activée dans le frontend. Commençons par valider cette fonction dans l'album Retest, puis les correctifs du bandeau Accueil et du cache PWA. Vérifie l'état réel du dépôt avant toute modification ; évite de redévelopper les fonctions existantes, respecte les règles sans Base64 et mets à jour les deux registres. »

### Reprise du 19/12/2026 — Aperçus des couvertures
- Demande utilisateur : visualiser les photographies dans la fenêtre de sélection de couverture, plutôt que devoir compter « Photo 1, Photo 2 ».
- **Réalisé et commité sur la branche principale :** miniatures récupérées depuis les endpoints existants du Worker, associées au numéro et aux boutons « Choisir comme couverture » / « Supprimer ». CSS dédié ; versionnement du chargement JS `1.0.25`, CSS `1.0.20`.
- **Contrôles de code :** absence de ressources Base64/Data URI ajoutées ; nettoyage des URL d'aperçu ; fonctionnalités d'ajout/suppression et PATCH de couverture préservées.
- **Non validé en conditions réelles :** affichage des miniatures sur smartphone, changement de couverture et persistance après réouverture ; vérifier aussi les deux vues Mosaïque/Liste, l'en-tête et le cache PWA.
- **Prompt de reprise :** « Reprendre `didoun31770-ui/portail-papa` en lisant les deux registres et l'état GitHub. Vérifier avec l'utilisateur les miniatures de la fenêtre de gestion de l'album Retest, le choix et la persistance de la couverture, puis les vues Mosaïque/Liste, l'en-tête et la PWA. Préserver les fonctions existantes et actualiser les registres après validation. »

### Suivi du 19/12/2026 — Sélection de couverture non confirmée
- Retour utilisateur : les miniatures sont visibles dans la fenêtre de gestion, mais « Choisir comme couverture » ne semble pas agir.
- Analyse : la réponse succès/échec était affichée dans le statut de la page, masqué par la fenêtre modale. Correctif commité : retour dans la fenêtre, état d'attente et erreur explicite ; nettoyage de fermeture de la fenêtre de création corrigé.
- Versions frontend : `private-albums.js?v=1.0.26`, `private-albums.css?v=1.0.21`.
- **Reste à valider** : résultat réel du PATCH, persistance de la couverture et affichage dans les deux vues ; demander à l'utilisateur le texte affiché après clic.

### Diagnostic du 19/12/2026 — Échec réel de sélection de couverture
- L'utilisateur obtient « Choix non enregistré : Failed to fetch » en cliquant sur « Choisir comme couverture ». Le clic et le message d'erreur sont donc fonctionnels ; **sauvegarde non validée**.
- Piste prioritaire : préflight CORS de la requête `PATCH` vers `atc-papa-documents.wispy-dust-cc1c.workers.dev` (méthode et en-têtes `Authorization, Content-Type`), ou incident réseau. Hypothèse non confirmée.
- Code du Worker non trouvé dans les chemins GitHub courants du dépôt `portail-papa` ; tentative d'accès réseau au Worker impossible dans cet environnement (DNS indisponible). Aucun déploiement Worker effectué.
- Reprise : localiser le dépôt ou le fichier source du Worker, contrôler `OPTIONS`, `Access-Control-Allow-Methods` et la route PATCH, corriger si nécessaire, déployer et faire retester Retest.

### Correctif du 19/12/2026 — Origine de « Failed to fetch » retrouvée
- Source du Worker localisée dans le même dépôt : `backend/papa-worker/src/index.js`.
- Cause prouvée par inspection : les deux réponses CORS annonçaient `GET, POST, DELETE, OPTIONS` sans `PATCH`, alors que la route `PATCH /v1/papa/albums/:id` existe. Le préflight navigateur refuse donc la sélection de couverture.
- Correctif GitHub : `PATCH` ajouté aux deux listes CORS, commit `ac9e89e`. Test de régression ajouté, commit `ced13fa`.
- **Important :** code publié dans GitHub uniquement. Aucun déploiement Cloudflare ni test utilisateur post-correctif encore réalisé. Reprendre par tests puis déploiement Worker avec configuration existante, sans reconfigurer OAuth ou Drive ; ensuite vérifier Retest et persistance de la couverture.

### Validation utilisateur du 19/12/2026 — Couverture fonctionnelle
- Deux lignes CORS `PATCH` confirmées dans `backend/papa-worker/src/index.js` **local** par `findstr`, puis redéploiement Cloudflare effectué par l'utilisateur.
- Retour utilisateur après essai : « C'est bon, ça marche ». **Changement de couverture validé fonctionnellement.** Ne pas confondre avec validation de tous les cas de persistance et des autres vues.
- Cause des échecs précédents : le dossier local utilisé par Wrangler était resté à l'ancienne version, même après tentatives de `git pull`. GitHub dispose du correctif et du test.
- Prochaine reprise : poursuivre les autres points du Portail Papa ; conserver le Worker et les données, éviter de redéployer sans vérification préalable du fichier local.


### 19/12/2026 — Début du parcours d'activation réutilisable (PAPA-ACTIVATION-027)
- Décision : inscription autonome en cinq étapes depuis NFC/lien, réservée aux adresses préautorisées ; séparation de l'identité Firebase commune et des autorisations propres à chaque portail.
- GitHub publié : `version-b/activer.html` et `version-b/assets/css/activation.css`, lien `Mon compte → Activer mon accès` ; interface de démarrage uniquement, sans création de compte ni modification de l'authentification existante.
- Sécurité : interdiction d'implémenter une simple allowlist dans le JS client ; préautorisation côté serveur et activation des documents Firestore à implémenter après vérification des règles et des mécanismes existants. Worker Cloudflare non redéployé.
- **État réel :** étape 1 UI publiée, parcours complet non fonctionnel, aucun test utilisateur effectué. Prochaine étape : architecture de préautorisation côté serveur et création de compte Firebase, puis tests d'accès et de non-régression.
- **Prompt de reprise :** « Reprendre `didoun31770-ui/portail-papa` en lisant REGISTRE-A-FAIRE.md et REGISTRE-REPRISE.md, tâche PAPA-ACTIVATION-027. La page activer.html est une interface de démarrage sans inscription ; concevoir et implémenter une préautorisation serveur sûre par portail, puis inscription Firebase, e-mail vérifié, droits Firestore et tests, sans casser les albums ni redéployer OAuth/Worker sans nécessité. »

- **Progression technique activation (19/12) :** politique de validation des invitations publiée en module isolé avec tests unitaires. Aucun accès serveur Firebase ou invitation réelle configuré, aucun compte créé, aucune modification du Worker opérationnel. Prochaine étape : stockage privé des invitations et raccordement sûr au backend ; tester avant tout déploiement. Ne pas annoncer l'inscription fonctionnelle.

- **19/12/2026 — PAPA-ACTIVATION-028 :** module isolé d'invitations privées ajouté avec secret aléatoire, hachage SHA-256, validation par adresse et portail, expiration et usage unique. Tests écrits non exécutés. **Non intégré au Worker, non déployé, aucune invitation réelle créée.** Condition impérative pour l'étape suivante : lier l'usage unique à l'attribution effective des droits (éviter consommation prématurée), et contrôler l'identité Firebase avec e-mail vérifié. Aucun changement de la production albums.

- **19/12/2026 — PAPA-ACTIVATION-029 :** formulaire de première activation publié dans `version-b/activer.html` avec e-mail, mot de passe, confirmation, code d'invitation ; JS séparé `version-b/assets/js/activation.js`, validation locale et préremplissage du code depuis le lien. Soumission désactivée tant que le serveur ne sait pas valider l'invitation et provisionner les droits ; aucune inscription réelle possible. À reprendre : flux serveur sûr, vérification de l'e-mail, Firebase et tests. Worker de production non modifié ni déployé.

- **19/12/2026 — PAPA-ACTIVATION-030 :** correction du module d'invitations : la vérification n'épuise plus le code. Tests adaptés mais non exécutés. La consommation atomique après attribution de droits reste à concevoir avec identité Firebase vérifiée et écriture Firestore côté serveur ; ne pas raccorder directement la fonction de vérification à une route de création de compte. Worker déployé inchangé. Reprise : inspecter règles et identité de service Firestore, réaliser une opération idempotente, tester puis déployer prudemment.

- **19/12/2026 — PAPA-ACTIVATION-031 :** rejet explicite des invitations dont le rôle diffère de contributor ; test ajusté. Pas de déploiement. **Architecture en attente :** il manque un mécanisme serveur d'écriture Firestore avec identité de service autorisée et stratégie de finalisation idempotente ; ne pas exposer de clé privilégiée côté client. Les fichiers d'inscription demeurent désactivés tant que cette étape n'est pas prête.

- **19/12/2026 — PAPA-ACTIVATION-032 :** module `firestore-provisioning.js` ajouté : authentification OAuth de compte de service depuis secret Cloudflare (jamais dans le dépôt), commit atomique Firestore de profil et appartenance, préconditions de non-existence. Non testé, non raccordé et non déployé. Aucun compte de service ni secret confirmé. Il reste à obtenir les droits minimaux, valider les schémas, implémenter identité vérifiée et invitation, orchestrer la finalisation idempotente et tester les échecs partiels. Le Worker albums en production n'est pas touché.

- **19/12/2026 — PAPA-ACTIVATION-033 :** orchestrateur `activation-finalization.js` ajouté : réservation d'invitation par UID vérifié, attribution puis consommation, reprise en cas de réponse Firestore perdue ; `firestore-provisioning.js` vérifie les documents existants en cas de conflit. Modules préparatoires uniquement, sans route, test exécuté ou déploiement. Reprendre par audit des transactions DO et tests d'intégration, puis identité Firebase, secret service account, activation du formulaire. Ne pas annoncer le parcours opérationnel.

- **19/12/2026 — PAPA-ACTIVATION-034 :** contrôles du format de code et de confirmation de consommation ajoutés à l'orchestrateur ; nouveaux tests unitaires de finalisation. Non exécutés et non déployés. Reprise prioritaire : tests Node, audit de la réservation concurrente Durable Object et de la reprise Firestore, puis branchement serveur authentifié et essais de bout en bout. La page d'activation demeure volontairement inactive.

- **19/12/2026 — PAPA-TEST-035 :** GitHub Actions Papa Worker checks run 50470900453 : 208/209 tests réussis, échec unique regex PATCH dans `tests/worker.test.mjs`. Corrigé commit `fdc6165`. Nouvelle exécution CI non encore disponible lors de la consultation ; à contrôler. Les modules d'activation ne sont pas raccordés, le formulaire reste désactivé et aucun Worker n'a été déployé.

- **19/12/2026 — PAPA-ACTIVATION-036 :** règles Firestore inspectées (clients interdits de créer droits). Routes de création d'invitation administrateur et de finalisation ajoutées au Worker, sous double verrou `PAPA_ACTIVATION_ENABLED=true` + secret `GOOGLE_SERVICE_ACCOUNT_JSON`. Vérification Firebase des nouveaux comptes ajoutée, intégration DO, transaction imbriquée supprimée, tests de routes désactivées ajoutés. CI n°180 en attente. **Aucun déploiement Cloudflare, aucune activation de compte et aucun secret configuré.** Prochaines étapes : CI + tests de concurrence, prévalidation invitation, interface de création/validation de compte, provisionnement service account, puis déploiement supervisé. Prompt reprise : « Lis REGISTRE-REPRISE.md et REGISTRE-A-FAIRE.md du dépôt didoun31770-ui/portail-papa ; reprends PAPA-ACTIVATION-036 à partir des tests CI, termine la première activation Firebase sécurisée sans toucher aux albums fonctionnels. »

- **19/12/2026 — PAPA-ACTIVATION-037 :** ajout du précontrôle d'invitation (route et tests) avant création Firebase Auth ; formulaire navigateur désormais raccordé aux SDK Firebase et aux étapes de vérification de l'e-mail/finalisation, avec reprise en session et renvoi de confirmation. Origine publique portal.papa ajoutée aux CORS. **Aucune activation de production ni déploiement Cloudflare.** La fonctionnalité demeure bloquée par défaut et doit être auditée/testée de bout en bout avec compte de service et configuration Firebase. Reprise : contrôler GitHub Actions, exécuter tests intégration, vérifier secrets et autorisations Cloudflare/Firebase, puis ouvrir le parcours sur validation explicite.

- **19/12/2026 — PAPA-ACTIVATION-038 :** limitation de précontrôle ajoutée (8 essais/adresse/15 min, HTTP 429), stockage par hachage d'adresse et tests dédiés. Résultat CI à vérifier. Les inscriptions restent fermées en production. À reprendre : audit anti-abus et gestion de reprise des inscriptions, secret Google Cloudflare, test réel bout en bout. Ne pas confondre ces tests unitaires avec une validation de sécurité complète.

- **19/12/2026 — PAPA-ACTIVATION-039 :** durée de vie des nouvelles invitations : 7 jours par défaut, 30 jours maximum, date renvoyée à l'administrateur ; tests unitaires et intégration Durable Object ajoutés. Dernière CI antérieure n°186 réussie ; contrôle du nouveau commit en attente. Aucun déploiement. À reprendre : contrôle CI, audit des invitations anciennes sans expiration, configuration sécurisée du secret et test bout en bout, sans altérer la production albums.

- **19/12/2026 — PAPA-ACTIVATION-040 :** correction de reprise d'une réservation après expiration du code (même UID/adresse uniquement), contrôle d'adresse lors de la réutilisation d'une invitation consommée ; deux tests ajoutés. CI non confirmée au moment de la modification. Production inchangée. Prompt de reprise : « Lire les registres du dépôt portail-papa, vérifier la CI du commit 42afad5, finaliser l'activation Firebase sécurisée et ses tests sans déployer ni ouvrir les inscriptions prématurément. »

- **19/12/2026 — PAPA-ACTIVATION-041 :** ajout de tests de provisionnement Firestore simulé (atomique, idempotent, superadmin protégé, UID invalide), rejet des invitations historiques sans expiration. Contrôle CI en attente. Production inchangée. Prompt de reprise : « Lire les registres du dépôt portail-papa, contrôler la CI de PAPA-ACTIVATION-041, auditer le flux Firebase et la configuration secrète Cloudflare, poursuivre les tests sans déploiement prématuré. »

- **19/12/2026 — PAPA-ACTIVATION-042 :** CI n°194 réussie. Tests d'identité Firebase ajoutés, procédure complète de mise en service/rollback créée dans `backend/papa-worker/ACTIVATION-MISE-EN-SERVICE.md`. CI n°195 à confirmer. Pas de secret ni de déploiement. Prompt reprise : « Lire les registres du dépôt portail-papa et le guide ACTIVATION-MISE-EN-SERVICE.md ; vérifier la CI n°195 et terminer les contrôles d'intégration avant toute mise en service Cloudflare. »

- **19/12/2026 — PAPA-ACTIVATION-043 :** GitHub Actions contrôle désormais aussi le navigateur : syntaxe JS, présence des champs HTML, interdiction d'images Base64/Data URI, et relance sur modification de ces fichiers. CI n°197 à confirmer. Aucun changement de production. Prompt reprise : « Vérifier CI n°197, lire les deux registres et terminer la récupération de session et la validation de l'activation Portail Papa avant configuration Google Cloud/Cloudflare. »

- **19/12/2026 — PAPA-ACTIVATION-044 :** reprise navigateur améliorée : reconnexion explicite si session Firebase absente, contrôle UID, renvoi d'e-mail après échec initial, contrôles CI adaptés. Tests réels mobile/Firebase à faire. Production Worker non déployée. Prompt de reprise : « Vérifier la dernière CI du dépôt portail-papa, lire les registres et tester la reconnexion d'activation sur smartphone ; poursuivre la mise en service sécurisée selon ACTIVATION-MISE-EN-SERVICE.md, sans ouvrir les inscriptions prématurément. »

## 19/12/2026 — Invitations administrateur depuis Réglages
Worker atc-papa-documents version b85f5492 déployé ; /health et consultation des albums/photos confirmés par utilisateur. Secret GOOGLE_SERVICE_ACCOUNT_JSON présent et variable PAPA_ACTIVATION_ENABLED=true déclarée par utilisateur ; vérification HTTP réelle du flux d'invitation encore à faire. Interface ajoutée sur main dans `version-b/parametres.html` et `version-b/assets/js/admin-invitations.js` : affichage conditionnel après lecture Firestore du rôle superadmin actif, requête authentifiée POST `/v1/papa/admin/activation/invitations`, lien personnel copiable. Aucun changement Worker/Drive/albums. Compte invité test prévu : contact@chateaudesavignacmona.fr ; boîte accessible selon utilisateur. Vérifier en navigateur : panneau visible seulement administrateur, invitation créée, précontrôle, inscription Firebase et confirmation e-mail, droits Firestore et albums ; aucune validation end-to-end encore. Retour arrière : rétablir les deux fichiers frontaux antérieurs via GitHub ; pour couper les inscriptions, PAPA_ACTIVATION_ENABLED=false dans Cloudflare sans toucher à PAPA_UPLOAD_ENABLED. Prompt de reprise : « Lire les registres de didoun31770-ui/portail-papa, vérifier les derniers commits de main et la publication de /version-b/parametres.html, puis tester le formulaire administrateur d'invitation pour contact@chateaudesavignacmona.fr, sans afficher le lien secret dans la conversation. Préserver albums/photos et vérifier l'activation réelle avant validation. »

## 19/12/2026 — Diagnostic du formulaire d'activation
Suite au message générique malgré saisies correctes, remplacement par quatre messages ciblés dans `version-b/assets/js/activation.js` ; `version-b/activer.html` passe en `novalidate` et JS `?v=4`. Aucune donnée sensible affichée, aucune modification Worker/albums. Test réel attendu : recharger le lien d'invitation dans une fenêtre privée, renseigner l'adresse et deux mots de passe, relever uniquement le texte de l'erreur éventuelle sans divulguer code ni mots de passe. Prompt de reprise : « Lire les registres de portail-papa, vérifier les commits de correction du formulaire d'activation et effectuer le test utilisateur sur le domaine canonique portail.papa.latelierdescuriosites.fr, puis diagnostiquer l'erreur précise sans toucher au Worker ni aux albums. »


## 20/12/2026 — Audit d'expédition Firebase (PAPA-INV-003)
Consultation directe des consoles Firebase ATC Portails et Ispagnac : deux projets Spark, modèle de validation par défaut anglais identique hors identifiant de projet, SMTP personnalisé désactivé dans les deux selon confirmation utilisateur. ATC confirme les trois comptes existants dont les deux invitations test du 19/12, domaine canonique `portail.papa.latelierdescuriosites.fr` autorisé. La journalisation d'activité n'est pas disponible dans cette configuration sans passage à Identity Platform. Comparaison du code : les deux applications appellent `sendEmailVerification` sans ActionCodeSettings, Ispagnac SDK 13.5.0 et locale fr, Papa SDK 11.10.0. Différence de SDK/locale non démontrée comme cause. API acceptée selon les messages utilisateurs, réception non prouvée. Aucun changement de code, Worker, Firebase, comptes ou Ispagnac. Préparé mais NON envoyé : test natif d'e-mail de réinitialisation sur compte test Atelier, sans changement de mot de passe, soumis à autorisation explicite. But : distinguer expédition globale du projet et flux de validation. Ne pas renouveler les invitations. Cause racine non établie, activation de bout en bout non validée.
Prompt de reprise : « Lire les registres de portail-papa, poursuivre PAPA-INV-003. Ne pas toucher à Ispagnac, OVH, albums et Worker sans preuve. Vérifier le résultat d'un test d'expédition natif autorisé, sans réinitialiser effectivement le mot de passe. Conserver la vérification d'adresse obligatoire. »


- **20/12/2026 — PAPA-INV-003, suite.** Domaine GitHub `didoun31770-ui.github.io` constaté présent dans la console ATC après ajout côté utilisateur ; nouvelle invitation et navigation privée, renvoi sans réception selon utilisateur. Hypothèse domaine GitHub non confirmée ; retirer l'ajout temporaire si inutile. Page publique `version-b/activer.html` v1.0.23 charge `activation.js?v=4`, validation de champ réellement opérationnelle dans navigateur, aucune erreur propre à l'application au chargement. Trois simulations isolées du fichier exact GitHub (nouveau compte, compte existant, erreur Firebase) : précontrôle Worker, appel SDK initial et renvoi, erreurs propagées ; appel d'activation Worker uniquement après adresse vérifiée. Ces simulations ne prouvent pas la délivrance réelle. Aucune modification du code/Worker/compte. Prochaine vérification discriminante : envoi natif Firebase autorisé sur compte test existant, sans changer mot de passe. Cause non établie.
