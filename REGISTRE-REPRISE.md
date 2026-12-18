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
