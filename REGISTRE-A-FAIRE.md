# REGISTRE-A-FAIRE — Portail Papa

| ID | Priorité | Statut | Objet |
|---|---|---|---|
| PAPA-001 | Haute | Réalisé, validation navigateur en attente | Extraire les logos Base64 vers assets/images, CSS et JS vers assets. |
| PAPA-002 | Haute | En attente | Créer un dépôt GitHub dédié et téléverser le livrable. |
| PAPA-003 | Haute | En attente | Configurer GitHub Pages et le domaine portail.papa.latelierdescuriosites.fr, puis vérifier le certificat HTTPS. |
| PAPA-004 | Haute | En attente | Tester les fonctionnalités sur mobile et ordinateur, les appels aux services externes et tous les liens. |
| PAPA-005 | Normale | À décider | Conserver noindex,nofollow ou autoriser l'indexation publique. |
| PAPA-006 | Normale | En attente | Contrôler les coordonnées et destinations configurées avant partage au destinataire. |

| PAPA-007 | Haute | Développé, tests utilisateur en attente | Nouvelle rubrique « Nos moments ensemble » et trois pages accessibles depuis l’accueil. |
| PAPA-008 | Normale | En attente photos | Sélectionner les photos dans Drive Portails/Papa, optimiser en WebP, intégrer galerie et légendes. |
| PAPA-009 | Haute | À vérifier | Tester pages souvenirs sur mobile, navigation, chargement, absence de Base64 et non-régression des fonctions existantes. |
| PAPA-010 | Normale | À décider | Valider textes des deux récits et proposition de troisième sortie avec l’utilisateur. |

| PAPA-011 | Haute | Préparé, publication en attente | 13 photographies WebP optimisées (7 Ars, 6 via ferrata), ZIP Portail-Papa-Photos-Selection-V1.zip avec script de galerie; transfert des images binaires dans GitHub restant à faire. |
| PAPA-012 | Haute | En attente | Après transfert des images, activer le script de galerie et tester le chargement effectif des 13 photos, la navigation et la confidentialité des originaux Drive. |

| PAPA-013 | Haute | Réalisé, vérification publique à faire | Liens vers dossiers Drive en partage lecteur ajoutés aux deux pages d'albums (18/12/2026). |
| PAPA-014 | Haute | Bloqué par transfert binaire | Déposer 13 fichiers WebP depuis le ZIP dans assets/images/souvenirs/ sur GitHub ; les outils GitHub connectés ne prennent pas en entrée le ZIP local. Ne pas activer les galeries avant dépôt. |

| PAPA-015 | Haute | Développé, contrôle navigateur en attente | 13 images WebP vérifiées dans `assets/images/assets/images/souvenirs/` et activées dans `assets/js/souvenirs.js`; liens individuels vers originaux Drive. Réorganiser plus tard vers `assets/images/souvenirs/` sans casser les galeries. |

| PAPA-016 | Haute | Développé, validation utilisateur en attente | Maquette refonte dans `maquette/` : 6 pages, CSS/JS séparés, liens vers 13 photos et originaux Drive. Vérifier rendu réel GitHub Pages et ergonomie mobile. |
| PAPA-017 | Moyenne | À faire | Après validation de la maquette : réintégrer sans régression les outils fonctionnels (météo, carburants, visites, recommandations, réglages). |

| PAPA-018 | Haute | Développé, validation navigateur et utilisateur en attente | Version B indépendante dans `version-b/` : accueil contemporain, souvenirs, visite, actualités par domaine, sites, livrets à relier, formulaire de remarques à copier. Production inchangée. |
| PAPA-019 | Haute | À faire | Renseigner les URL vérifiées des dernières versions des deux livrets d'accueil dans `version-b/data/actualites.json`. |
| PAPA-020 | Haute | À faire | Publier de vrais articles avec textes/photos, puis mutualiser le JSON entre les portails sans données confidentielles. |
| PAPA-021 | Normale | À décider | Choisir le mode de transmission et de consultation des remarques (copie manuelle actuellement, pas de stockage). |
| PAPA-022 | Haute | À vérifier | Tester Pages `/version-b/` sur mobile/ordinateur, liens, images, JS, absence de Base64 et non-régression. |

| PAPA-023 | Haute | Corrigé dans le CSS, contrôle smartphone utilisateur en attente | Cartes « Quoi de neuf chez nous ? » empilées sous 760 px ; liens sur deux colonnes, une sous 360 px. |

| PAPA-024 | Haute | Développé, tests navigateur en attente | Version B.2 : reprise du moteur Ispagnac carburants/recharge (filtres, distances routières, liste/carte, animations jauge/batterie) dans `version-b/`. |
| PAPA-025 | Haute | Développé, validation en attente | Barre inférieure à cinq accès : Accueil, Carburants, Venir, Actualités, Souvenirs ; réglages domicile local. |
| PAPA-026 | Haute | À tester | Tests fonctionnels GPS, géocodage domicile, APIs carburants/IRVE, OSRM, Leaflet, affichage smartphone, permissions et liens externes. |
| PAPA-027 | Normale | À vérifier | Uniformiser le retour à l'accueil et les liens vers les albums racine ; vérifier les éventuelles limites des APIs et du navigateur. |

| PAPA-028 | Haute | Décision validée, développement à faire | Souvenirs collaboratifs : deux contributeurs authentifiés (père et fils), création/renommage d'albums, ajout de photos et commentaires par photo. |
| PAPA-029 | Haute | Audit préliminaire, code Worker non localisé | Vérifier API et autorisations ATC Documents/Drive avant réutilisation, isoler Portails/Papa et protéger les originaux. |
| PAPA-030 | Haute | À développer | Pipeline d'import : original Drive, miniature WebP, affichage optimisé, orientation EXIF, contrôle taille/type, gestion erreurs et doublons. |
| PAPA-031 | Haute | Galerie tactile développée en B, test navigateur en attente | Galerie responsive et diaporama tactile (chevrons, swipe, compteur, fermeture, légendes, retour à la position). |
| PAPA-032 | Haute | À développer | Stockage persistant et modération des commentaires par photo, attribution auteur, règles d'accès serveur. |
| PAPA-033 | Haute | À tester | Sécurité, permissions, partage Drive, accès anonyme, mobile, liens, absence Base64/Data URI, intégrité des 13 photos et non-régression B.2. |

| PAPA-034 | Haute | Développé en version B, tests en attente | Page météo indépendante : La Jalberterie et domicile enregistré, conditions actuelles, heures du jour et prévisions 7 jours. |
| PAPA-035 | Haute | À tester | Géocodage adresse domicile, API Open-Meteo, gestion d'erreur, rendu mobile, cohérence localisation et liens de navigation ; confirmer éventuel troisième bouton. |

| PAPA-036 | Haute | Documenté, intégration en attente | Contrat API et règles de sécurité dans `version-b/CONTRAT-SOUVENIRS.md` ; retrouver code du Worker déployé avant toute activation. |

| PAPA-037 | Haute | Développé, tests navigateur en attente | Carte carburants : repère distinct de la position de référence (GPS, adresse libre, domicile), visible même sans station ; recentrage sur repère et stations. |
| PAPA-038 | Haute | Développé partiellement, validation graphique en attente | En-têtes de la version B : pictogramme maison existant cliquable vers accueil et accès Réglages harmonisé ; choisir/valider un logo définitif. |
| PAPA-039 | Haute | À tester | Carte Leaflet : bascule liste/carte, changement d'origine, GPS refusé, adresse domicile modifiée, géocodage, 0 résultat, marqueur et centrage sur smartphone. |

| PAPA-040 | Haute | Déployé dans main, validation publique en attente | Version B désignée référence utilisateur ; racine `index.html` redirige vers `version-b/`, ancienne page archivée dans `archive-version-originale/index.html`. |
| PAPA-041 | Haute | À vérifier | Vérifier le domaine personnalisé, les liens, l'archive, les outils hérités, les fichiers et le parcours smartphone après bascule ; remplacer progressivement les renvois vers l'ancien portail. |
| PAPA-042 | Normale | Réalisé, contrôle visuel en attente | Titre de la rubrique actualités remplacé par « Des nouvelles de chez nous » sur l'accueil et la page actualités. |

| PAPA-043 | Haute | Développé, validation visuelle en attente | Restaurer la charte historique écrue/ivoire/vert et afficher les logos Jalberterie et Savignac-Mona dans les cartes d'actualités de la version de référence. |
| PAPA-044 | Haute | À tester | Contrôler l'affichage effectif des deux fichiers WebP historiques, les chemins relatifs depuis /version-b/, le responsive mobile et les contrastes après changement de palette. |

| PAPA-045 | Haute | Développé, vérification publique en attente | Affichage uniforme « Version 1.0.1 » sous PORTAIL PAPA dans le bandeau des huit pages principales de la version de référence ; incrémenter à chaque livraison visible. |

| PAPA-046 | Haute | Correctif commité, test utilisateur en attente | Logos non visibles signalés : fichiers WebP confirmés présents dans GitHub, forçage rechargement CSS/JS des actualités par ?v=1.0.2 ; version 1.0.2 harmonisée sur huit pages. Vérifier affichage réel et réseau si problème persiste. |

| PAPA-047 | Haute | Développé, tests mobile en attente | Les deux cartes souvenirs de l'accueil pointent vers des pages d'album dédiées en version B, mosaïque à deux colonnes, angles arrondis, diaporama au clic, navigation flèches et balayage. |
| PAPA-048 | Normale | Développé, validation visuelle en attente | Logos des domaines réduits (58 px et 52 px sur petits écrans) ; version visible 1.0.3. |

| PAPA-049 | Normale | Développé, test smartphone en attente | Bandeau supérieur sticky compact écru sur dix pages de référence, avec logo cliquable, version 1.0.4 et accès rapide ; vérifier cohabitation avec barre basse et diaporama. |

| PAPA-050 | Normale | Couleur validée par utilisateur, intégration commitée, vérification publique en attente | Encadré « Bonjour Papa » bleu ardoise #526B7A, boutons #3D5666, textes contrastés, version 1.0.5. |

| PAPA-051 | Haute | Développé, tests réels en attente | Recherche Carburants/Recharge automatique lors du changement de motorisation, origine, carburant, rayon et puissance ; adresse saisie temporisée 650 ms ; tri local sans nouvel appel routier. |
| PAPA-052 | Haute | Développé, tests réels en attente | Étiquettes carte : prix ou puissance + distance routière OSRM en km, indépendamment du tri. Distances de la liste déjà routières. Tester lisibilité et performance avec nombreux marqueurs. |

| PAPA-053 | Normale | Développé, vérification mobile en attente | Supprimer le titre « Carburants et recharge » et son paragraphe d'introduction pour afficher les filtres immédiatement sous le bandeau fixe. Page Carburants V1.0.7. |

| PAPA-054 | Haute | Développé, rendu smartphone à vérifier | Accueil V1.0.8 : encart « Bonjour Papa ! » compact bleu ardoise, deux icônes SVG téléphone (lien tel: autorisé explicitement pour site public) et itinéraire Waze. « Préparer une visite » reste accessible via « Notre prochaine sortie ». |

| PAPA-055 | Normale | Proposition intégrée, validation visuelle en attente | Carte « Notre prochaine escapade » fond ivoire, accent bleu ardoise, texte personnel, lien « Trouver une idée » vers Visites ; accueil V1.0.9. |

| PAPA-056 | Haute | Développé, recette navigateur en attente | V1.0.10 : « Trouver une idée » ouvre `version-b/tourisme.html` intégré au portail. Catalogue mutualisé Jalberterie en lecture seule, filtres rayon/recherche/catégorie, mosaïque/liste/carte, itinéraires. Vérifier format réel des champs, CORS, performance de chargement, détails/photos/crédits à compléter. |

## Feuille de route validée — dynamisation du Portail Papa (18/12/2026)

| ID | Priorité | Statut | Objet |
|---|---|---|---|
| PAPA-057 | Critique | À faire — jalon 0 | Auditer V1.0.10 sur le site public : URL/format/CORS du catalogue Jalberterie, cartes et filtres, liens, affichage mobile, performance et absence Base64/Data URI. Conserver point de retour V1.0.10. |
| PAPA-058 | Haute | À faire — jalon 1 | Finaliser DATAtourisme intégré en réutilisant le moteur Ispagnac et la base mutualisée : schéma exact, fiches détaillées, photos distantes/crédits, catégories pertinentes, filtres, recherche, carte/mosaïque/liste, erreurs et accessibilité ; ne pas réimplémenter ce qui existe. |
| PAPA-059 | Haute | À faire — jalon 2 | Découverte renouvelée sur l'accueil depuis les fiches Jalberterie valides : rotation stable (ex. quotidienne), photo si disponible, titre, commune, distance et lien fiche ; repli si données indisponibles, sans charger tout le catalogue une seconde fois. |
| PAPA-060 | Haute | À faire — jalon 3 | Actualités familiales plus vivantes : réutiliser data/actualites.json et news.js, cartes de dernière nouvelle, dates lisibles, liens sites/livrets validés, photos autorisées et historique ; définir un circuit de publication simple sans inventer d'articles. |
| PAPA-061 | Normale | À faire — jalon 4 | Météo compacte Jalberterie sur l'accueil, en réutilisant assets/js/weather.js et Open-Meteo ; lien vers météo détaillée, état indisponible discret, pas de requêtes inutiles. |
| PAPA-062 | Haute | À faire — transversal | À chaque jalon : contrôles automatiques liens locaux, ressources, Base64/Data URI, syntaxe JS, non-régression des autres pages, recette mobile puis validation utilisateur distincte. Actualiser les deux registres et préserver rollback. |

| PAPA-063 | Haute | Décision fonctionnelle validée, développement à faire | « Nos envies de sorties » : réutiliser les favoris DATAtourisme comme carnet de projets, sans module indépendant. Favori d'une fiche → carnet, statuts À découvrir / On prévoit d'y aller / Déjà visité, remarques courtes facultatives. Conserver référence UUID, territoire, données source, éviter doublons ; partage inter-appareils à concevoir et sécuriser, pas de fausse synchronisation locale. |

| PAPA-064 | Haute | Développé V1.0.11, tests réels en attente | Corriger le chemin catalogue (l'URL V1.0.10 était erronée) vers `data/tourisme-index-60/jalberterie/`. Ajouter une page de fiche touristique `fiche-tourisme.html` et chargement du détail par UUID depuis l'index mutualisé, médias distants avec crédits, lien itinéraire. Vérifier schéma réel des champs, visibilité des photos, CORS et rendu mobile ; pas encore validé. |

| PAPA-065 | Haute | Développé V1.0.12, tests utilisateur et partage en attente | Ajout des favoris DATAtourisme sur liste et fiche, filtre « Nos envies de sorties », persistance locale par UUID, garde contre coordonnées nulles. ATTENTION : favoris uniquement dans le navigateur courant, PAS de synchronisation entre appareils ; backend sécurisé et permissions restent à réaliser. Vérifier affichage et schéma de l'index réel. |

| PAPA-066 | Haute | Correctif développé V1.0.13, recette navigateur en attente | Retour utilisateur : liste et mosaïque identiques, mosaïque sans photo. Différenciation CSS réelle (mosaïque 2 colonnes sur mobile, photos et cartes visuelles ; liste compacte pleine largeur), chargement progressif de médias HTTPS via `detail` depuis l'export mutualisé (4 requêtes simultanées), crédit photo et repli visuel. À vérifier : noms/champs réels, droits/chargement des médias, qualité réseau, fluidité et absence de régression. |

| PAPA-067 | Haute | Correctif V1.0.14 développé, validation navigateur en attente | Retour utilisateur : fiches non renseignées et accès par lien trop indirect. Schéma réel vérifié sur l'export source Ispagnac `data/tourisme-index-60/jalberterie/` (index : label, taxonomy.groups, location.lat/lon, detail ; détail : normalized.name/description/shortDescription/mediaCandidates/addresses/phones/websites/extended). Adapter la fiche et rendre toute la carte (photo/texte) cliquable, clavier accessible, sans navigation sur les boutons favoris/itinéraire. Vérifier navigateur et publication Pages, photos distantes, coordonnées et crédits. |

| PAPA-068 | Critique | Source Ispagnac identifiée, migration non réalisée | Réutiliser le module réellement optimisé `ispagnac-demo/prototype-tourisme-v92/` (`index.html`, `app.js`, `gallery.js`, `v99.css`, `settings.css`, `mobile.css`, `v97.css`, `explorer.css`, dépendances) pour les vues liste/mosaïque/carte et les fiches complètes. Adapter au portail Papa (zone Jalberterie, charte, navigation, favoris isolés), sans recopier la base mutualisée ; vérifier les dépendances avant bascule, conserver la V1.0.14 pour retour arrière. |

| PAPA-069 | Haute | Portage développé, validation navigateur en attente | Module Ispagnac V9.9.10 copié dans `version-b/explorer/`, source mutualisée Jalberterie, accès depuis `tourisme.html`, sauvegarde `tourisme-v1.0.14.html`. Contrôler carte/mosaïque/liste, ouverture des fiches complètes, photos/crédits, téléphone, sites, itinéraire, favoris, retour, mobile et console. Supprimer les dépendances Firebase Ispagnac mortes après audit, sans perte fonctionnelle. Vérification statique absence Data URI dans HTML/JS importés réalisée ; pas de test HTTP/browser. |

| PAPA-070 | Critique | Correctif développé, vérification utilisateur en attente | Aucune photo constatée après portage Ispagnac. Correction : repli détail JSON sur le catalogue publié Ispagnac (au lieu de réessayer la même URL mutualisée), unification du chargement photo pour mosaïque, essais avec/sans Referer, messages diagnostiques, cache JS renouvelé. Vérifier en conditions réelles ; disponibilité des photos sur serveurs tiers et droits non démontrés. Ne pas déclarer résolu avant constat visuel. |

| PAPA-071 | Haute | Correctif code livré, recette smartphone en attente | Vignettes d'icônes vides : 21 SVG présents dans Ispagnac `prototype-tourisme-v92/assets/icons/` absents du portage ; fichiers recopiés dans `version-b/explorer/assets/icons/` (catégories, téléphone, web, itinéraire, géolocalisation, tri, recentrage). Miniatures liste : condition `view===list && explorerMode` désactivait les images en mode autonome ; condition élargie à `view===list`. Cache JS v3. Les médias externes DATAtourisme restent à vérifier réellement (exemple Jardins de Quercy : URLs enaveyron.fr, droitsVerified:false) ; ne pas garantir la disponibilité ou les droits. |

| PAPA-072 | Normale | Développé, contrôle navigateur en attente | Par défaut, catégories `hebergements`, `services`, `autres` décochées dans DATAtourisme Papa ; elles restent dans la liste des filtres et peuvent être réactivées. Choix ultérieurs conservés en localStorage `portail-papa:tourisme:categories:v1`. Autres catégories activées. Cache app.js v4. Vérifier filtres sur smartphone et absence de régression. |

| PAPA-073 | Haute | Développé, tests Android et liens à valider | Bouton Partager sur les fiches DATAtourisme : Web Share API Android, sinon copie lien/prompt ; URL `?zone=jalberterie&fiche=<id>` ouvre la fiche après chargement du catalogue (rayon 60 km sur lien partagé). Bouton favori sur la fiche. Bouton `Mon Top` affiche les favoris personnels triés alphabétiquement, sans inventer de classement collectif. Tester partage WhatsApp/SMS, ouverture fiche, favoris, retour et vues. |
| PAPA-074 | Haute | Nouveau besoin validé ; stockage partagé à développer | Deux Top 10 personnels indépendants (Papa et Sylvain), édition de son propre classement, consultation de l'autre et mode Les deux avec pictogrammes/couleurs différenciés et doubles rangs si lieu commun. Réutiliser identité Firebase et droits de membre ; protéger le classement de l'autre en écriture. Stockage local actuel à conserver/migrer sans écrasement ; règles et tests à préparer avant mise en production. Pas de partage simulé. |

| PAPA-075 | Haute | Correctif développé et test logique réussi ; validation en ligne/mobile en attente | Top 10 personnel : classement local conservé, mode indépendant du filtre Favoris, retour « Toutes les destinations » en carte/liste/mosaïque et dans le dialogue ; « Afficher les résultats » des catégories quitte le Top 10. Vérifier rendu réel et retour aux catégories sélectionnées sur PC/mobile. |
| PAPA-ERG-001 | Haute | Développé, tests logiques réussis ; rendu mobile à vérifier | Deux lignes DATAtourisme : filtres compacts avec libellés, modes Carte/Mosaïque/Liste et tri si pertinent ; retour Top 10 « Tout » dans la seconde ligne. Ne pas ajouter de source Découvrir visible dans le mode normal Papa. Dialogue Top 10 harmonisé. |
| PAPA-FAV-001 | Haute | Correctif développé, tests simulés réussis, validation en ligne à faire | Mosaïque/liste : clic cœur sans reconstruction des cartes ni relance des photos en catalogue ordinaire ; garder le comportement des filtres/tri Favoris et Top 10. |

| PAPA-076 | Haute | Développé sur GitHub, recette smartphone en attente | Menu bas personnalisable via Réglages : 1 à 5 liens parmi Accueil, Carburants, Venir, Actualités, Souvenirs, Découvertes, Météo, Réglages ; choix d'un pictogramme, ordre ↑↓, enregistrer/réinitialiser ; stockage local `portail-papa:bottom-nav:v1`. Script partagé `version-b/assets/js/bottom-nav.js` branché sur 9 pages principales, CSS `style.css`. Vérifier navigation, icônes, sous-dossiers souvenirs, persistance, affichage mobile. Contrôle statique : aucune chaîne Base64/Data URI dans le script ; contrôle réseau/browser non effectué. |

| PAPA-077 | Haute | Développé, recette mobile en attente | Six chartes (ardoise, sauge, terre cuite, bordeaux, sable, nuit) ; préférences locales, CSS thématique et 6 logos SVG dédiés. `theme-install.js` applique couleurs, favicon et manifeste PWA correspondant ; `themes.css`. Vérifier contraste, images et pictogrammes sur toutes pages. Les emojis existants ne sont pas recolorables : harmonisation complète des pictogrammes à finaliser. |
| PAPA-078 | Haute | Développé, installation Android à valider | Réglages : consignes favoris navigateur, raccourci écran d'accueil, PWA et iPhone, bouton d'installation lorsque `beforeinstallprompt` disponible, tentative plein écran via Fullscreen API et copie URL. 6 manifestes, `sw.js` cache interface uniquement, pas de promesse de DATAtourisme hors ligne. Vérifier installabilité Chrome Android (icônes SVG ; PNG 192/512 à ajouter si exigés), service worker et mise à jour. |

| PAPA-079 | Haute | Développé, recette mobile en attente | Réglages comme bascule : depuis `parametres.html`, deuxième clic sur le bouton d'en-tête « ✕ Fermer » ou sur le raccourci Réglages de la barre basse renvoie à la dernière page interne consultée (sessionStorage), sinon Accueil. La dernière page est mémorisée sur les neuf pages du portail. Vérifier retour depuis chaque page et lancement direct des réglages. |

| PAPA-079 | Haute | Développé, test Android en attente | Bouton roue crantée Réglages basculant : sur page paramètres, nouvel appui ferme et revient à la dernière page du portail enregistrée en session ; accueil en repli. Bouton supérieur affiche « ✕ Fermer », raccourci inférieur Réglages suit la même logique. Vérifier parcours depuis pages profondes, rechargement, retour navigateur et accès direct aux réglages. |

| PAPA-080 | Haute | Besoin validé, implémentation en attente du raccordement sécurisé | Albums photos collaboratifs pour deux contributeurs (Papa et Sylvain), mêmes droits de création d'albums et ajout multiple de photos, conservation des albums Cascade d'Ars et Via Ferrata, attribution de l'auteur et affichage sur tous appareils autorisés. Réutiliser ATC Documents / Drive après vérification des droits, OAuth, identité et sécurité ; aucune clé ni URL d'upload publique dans le dépôt. Suppression de ses propres photos avec confirmation ; politique de suppression croisée à valider. Vérifier quotas, formats, compression, contrôle d'accès, gestion des erreurs et reprise. |

| PAPA-081 | Haute | Socle graphique développé, intégration métier en attente | Réemploi vérifié des messages photos Ispagnac : `js/family-albums.js`, `css/message-box.css`, `css/contribution-dialog.css`, `js/atc-photo-optimize.mjs`. Six animations SVG copiées sans Base64 dans `version-b/assets/animations/` ; composant `photo-messages.js` avec états working/success/error et progression réelle optionnelle ; CSS `photo-messages.css` chargé sur trois pages Souvenirs. À connecter aux véritables créations d'albums, importations, vérifications et suppressions lors de PAPA-080. Aucun upload distant opérationnel à ce stade. Ne pas simuler de pourcentage ni annoncer un traitement en arrière-plan sans file de tâches réelle. Tests navigateur/Android en attente. |

| PAPA-082 | Haute | Préparation locale développée, backend non raccordé | Réemploi du module Ispagnac `atc-photo-optimize.mjs` en `version-b/assets/js/photo-optimize.mjs` ; `photo-prepare.mjs` dans Souvenirs : sélection multiple 10 max, contrôle JPEG/PNG/WebP et taille, message box animée, progression réelle de vérification, bilan sans upload. Aucun transfert, album partagé ni sauvegarde distante à ce stade. Vérifier navigateur mobile, intégrité des liens et comportements d'erreur. Prochaine priorité : isoler le stockage Papa avec authentification deux contributeurs et API dédiée ; ne jamais pointer vers le dossier Ispagnac sans autorisation explicite. |

| PAPA-083 | Moyenne | Sélection PC/mobile développée, tests en attente | Même sélection de photos pour PC (explorateur Windows, multi-sélection, glisser-déposer depuis dossier) et smartphone (sélecteur natif galerie/fichiers). Zone drop et clavier dans `photo-prepare.mjs`, CSS responsive. Contrôle local uniquement ; aucun upload serveur encore activé. Priorité ergonomique smartphone, tests PC Windows/Chrome et Android requis. |

| PAPA-084 | Haute | Brouillons locaux développés ; synchronisation en attente | Bouton « Préparer un album » dans Souvenirs : saisie et validation du titre, création/suppression de brouillons locaux dans localStorage `portail-papa:album-drafts:v1` (maximum 30), identification explicite « non partagé ». Albums historiques et galerie inchangés. Ne pas confondre brouillon avec création distante ; raccordement Worker ATC Documents, authentification Papa/Sylvain, droits et stockage isolé à développer. Tests navigateur mobile/PC à faire. |

| PAPA-085 | Critique | Audit client documenté ; backend introuvable, implémentation bloquée | Contrat d'isolation/authentification/autorisation du stockage Papa dans `docs/PAPA-085-STOCKAGE-PARTAGE.md`. API Ispagnac `/family/photo-*` identifiée mais non réutilisable telle quelle ; source Worker réellement déployée non localisée dans les dépôts accessibles. Localiser le backend, vérifier droits, puis implémenter routes Papa et tester deux comptes. |

| PAPA-086 | Haute | Interface simplifiée développée ; test navigateur en attente | Souvenirs : suppression des grands encarts de préparation et brouillons ; un bouton « + Créer un album / Importer » ouvre une message box d'information. Aucun upload simulé. Après sécurisation du Worker : transformer cette fenêtre en flux direct (album, sélection 10 max, optimisation automatique, animation et détail des étapes par photo). Vérifier mobile/PC. |

| PAPA-087 | Moyenne | Développé sur GitHub ; tests mobile/PC à valider | Souvenirs : titre compact, bouton « + Nouvel album » aligné à droite ; trois vues Liste / Mosaïque / Étendue ; mémorisation locale du mode ; 13 photos et diaporama préservés. Vérifier rendu responsive et non-régression. |

| PAPA-088 | Moyenne | Développé sur GitHub ; contrôle smartphone à faire | Fusionner titre/actions/vues de Souvenirs en une seule barre : titre masqué visuellement mais accessible, trois boutons icônes avec libellés accessibles, bouton « + Album » ; CSS responsive, vérifier sur petit écran. |

| PAPA-089 | Haute | Développé sur GitHub ; tests smartphone/PC à valider | Accueil épuré : bonjour, souvenirs, escapade, deux cartes domaines ; suppression blocs actualités/services pratiques ; pictogramme WhatsApp (partage sans destinataire présélectionné, numéro à confirmer). |
| PAPA-090 | Haute | Page créée ; calendrier collaboratif en attente | Nouvelle page Venir : météo existante, Waze/Maps, proposition WhatsApp ; prochain chantier réutilisation sécurisée du calendrier Ispagnac (authentification deux personnes, propositions, confirmations, disponibilités). |
| PAPA-091 | Moyenne | Presse et chronologies intégrées ; contrôle en ligne restant | Article de La Dépêche du 11/08/2026 préservé. Deux pages `actualites-jalberterie.html` et `actualites-savignac.html` avec retour domaine, flux JSON séparés, affichage chronologique et état vide. Autres publications et livrets à compléter. |

| PAPA-092 | Moyenne | Développé sur GitHub ; test réseau réel à effectuer | Afficher sur Venir les prévisions Open-Meteo réelles des cinq prochains jours, températures min/max, conditions et risque de pluie ; lien météo détaillée conservé, message d'erreur prévu. |

| PAPA-093 | Haute | Proposition WhatsApp développée ; calendrier partagé en attente | Formulaire dates arrivée/départ non passées, contrôle départ > arrivée, message facultatif, aperçu et WhatsApp. Aucune réservation simulée, aucune donnée persistée. À tester sur Android. |

| PAPA-094 | Haute | Audit effectué ; backend non déployé | Agenda privé à deux : audit Ispagnac réalisé, conception sécurisée dans docs/PAPA-094-AGENDA-COLLABORATIF.md ; confirmer identités et accès Firebase, créer espace isolé, règles, tests et UI partagée. |

| PAPA-095 | Validé | Décision utilisateur | Supprimer entièrement la gestion des chevauchements du calendrier Papa ; plusieurs propositions aux mêmes dates sont acceptées sans alerte ni blocage. |

| PAPA-096 | Haute | Décision validée ; implémentation en attente | Agenda privé à deux sans approbation : deux statuts proposé/confirmé ; droits égaux pour créer, modifier, confirmer et supprimer ; WhatsApp facultatif. |

| PAPA-097 | Haute | Conception validée ; intégration ultérieure | Prévoir import privé iCal Lodgify du pigeonnier, périodes indisponibles dans l'agenda Papa, sans données clients ; règle exacte de blocage à préciser, flux secret côté serveur, synchro et alertes de conflit avec rendez-vous. |

| PAPA-098 | Validé (règle métier) | À implémenter avec PAPA-097 | Bloquer l'intégralité des périodes réservées au pigeonnier pour les visites à la maison ; respecter la fin exclusive iCal ; avertir en cas de réservation ultérieure sans supprimer les rendez-vous familiaux. |

| PAPA-099 | Moyenne | Calendrier local développé ; tests Android en attente | Calendrier mensuel interactif sur Venir, sélection arrivée/départ, mois précédent/suivant, dates passées désactivées ; aucune fausse disponibilité, synchronisation Lodgify et Firebase à réaliser. |

| PAPA-100 | Haute | Module serveur et tests créés ; tests à exécuter ; connexion non active | Parseur iCal Lodgify strict sans données voyageurs, plages fusionnées, DTEND exclusif, événements annulés ignorés ; service privé, secret iCal, authentification, synchronisation et validation du flux réel restent à réaliser. |

| PAPA-101 | Haute | Développé sur GitHub ; validation mobile en attente | Accueil Version B compact sur un écran : suppression footer textuel, réduction marges, photos souvenirs, bandeau escapade et cartes actualités ; logos miniatures Jalberterie et Savignac-Mona expressément conservés. Vérifier absence de scroll sur le smartphone cible et accessibilité petites hauteurs. |

| PAPA-102 | Haute | Correctif CSS publié dans le dépôt ; validation smartphone en attente | Après capture Android, redonner de la hauteur aux photos souvenirs et aux cartes d'actualités, logos miniatures conservés ; garder le mode compact sur écrans bas. |

| PAPA-103 | Haute | Développé, tests Android en attente | Message box au lancement Carburants : GPS avec rappel autorisation, domicile modifiable et mémorisé dans les réglages, adresse libre non mémorisée ; recherche lancée après choix explicite, bouton Départ… pour rouvrir. Vérifier GPS, saisie, stockage, liste/carte et non-régression. |

| PAPA-104 | Haute | Développé sur GitHub ; test smartphone en attente | Message box Carburants seulement si aucune adresse domicile enregistrée ; dès qu'elle existe dans Réglages, origine domicile imposée par défaut à chaque ouverture et recherche automatique avec carburant mémorisé. Choix manuel d'origine toujours accessible. |

| PAPA-105 | Haute | Développé ; validation mobile en attente | Actualités : suppression titre introductif, paragraphe, Articles et footer expérimental ; deux cartes centrales Jalberterie/Savignac-Mona avec logos, liens identiques à ceux de l'accueil ; contrôle d'absence de défilement à réaliser. |

| PAPA-106 | Haute | Développé V1.0.7 ; recette smartphone en attente | Actualités : deux cartes verticales, logos originaux agrandis, liens directs vers sites officiels, emplacements livrets désactivés tant que leurs URL ne sont pas vérifiées, accès aux pages détaillées. Tester rendu, liens et non-régression. |
| PAPA-107 | Normale | À faire | Retrouver et vérifier les URL publiées des deux livrets d'accueil, puis activer les boutons correspondants sans lien fictif. |

| PAPA-108 | Normale | Correctif V1.0.8 commité ; validation Android en attente | Aérer la page Actualités d'après capture smartphone : marges intérieures, écart entre cartes, identité/logo et boutons. Contrôler absence de débordement et visibilité de la barre fixe. |

| PAPA-109 | Haute | Correctif GitHub commité ; recette Android en attente | Souvenirs : ajout d'un espace de défilement sous les albums (110px + safe-area) pour rendre la dernière rangée visible au-dessus de la barre fixe ; cache CSS actualisé. Vérifier les trois vues et les pages albums sur téléphone. |

| PAPA-110 | Normale | Correctif commité ; recette mobile en attente | Supprimer le bouton redondant « Départ… » de Carburants ; conserver la boîte de choix initiale et le sélecteur d'origine existant. Vérifier recherche domicile et première utilisation. |

| PAPA-111 | Haute | Correctif commité ; recette Android en attente | Pages détaillées Jalberterie/Savignac : dégager le bas des contenus de la barre fixe, pouvoir scroller jusqu'au bouton « Donner mon avis » ; vérifier les deux pages sur smartphone. |

| PAPA-112 | Haute | Correctif commité ; recette Android en attente | Venir me voir : même dégagement bas de page que les deux domaines pour voir complètement météo et itinéraires au-dessus de la barre fixe. |

| PAPA-113 | Normale | Nettoyage commité ; vérification visuelle en attente | Supprimer les pieds de page « Version B expérimentale » dans Météo et Remarques ; retirer les mentions « Version B » des en-têtes Venir/Jalberterie/Savignac et du titre HTML accueil. Conserver les pieds de page informatifs. Audit des pages HTML principales réalisé, autres chemins secondaires à vérifier si nécessaire. |

| PAPA-114 | Haute | Conception documentée ; implémentation et tests en attente | ATC Portails : compte administrateur créé dans Authentication et users/{uid} (superadmin, active), règles Firestore toujours deny-all. Contrat de droits par portail dans docs/ATC-PORTAILS-AUTORISATIONS.md. Préparer règles, émulateur, Worker, liaison Google et non-régression avant activation. |

| PAPA-115 | Haute | Règles sources créées, non déployées ; tests d'émulateur à exécuter | Étape 1 ATC Portails : `firebase/firestore.rules` permet la lecture de son profil, et au superadmin actif la lecture des profils/appartenances ; aucune écriture client ni accès albums. Scénarios de recette dans `firebase/TESTS-SECURITE.md`. Ne pas déployer sans tests. |

| PAPA-116 | Haute | Suite de tests écrite, non exécutée | `firebase/tests/firestore.test.mjs`, `firebase.json` et `package.json` ajoutés. Exécuter `npm install && npm run test:rules` dans un environnement Node/Java avec dépendances Firebase et émulateur ; analyser les résultats avant déploiement. |

| PAPA-117 | Validé en émulateur ; production inchangée | 7 tests réussis, 0 échec | GitHub Actions exécution 50316578644 (18/12/2026) : suite de règles Firestore locale réussie (7/7). L'audit complet, le Worker photos et les essais sur comptes réels restent à faire ; ne pas confondre avec validation de production. |

| PAPA-118 | Haute | Page de connexion développée, recette réelle en attente | `version-b/compte.html` et ressources séparées ; accès depuis Réglages, connexion e-mail/mot de passe ATC Portails, déconnexion, états d'erreur. Google volontairement désactivé pour éviter un compte doublon. Aucune lecture Firestore ni ouverture des souvenirs ; règles de production deny-all. Tester le domaine réel et l'UID du compte. |

| PAPA-119 | En attente de validation réelle | Connexion Firebase e-mail/mot de passe confirmée par utilisateur sur le site ; diagnostic lecture seule du profil Firestore ajouté à `version-b/compte.html` (bouton « Vérifier mes droits Firestore »). Tant que production deny-all, refus attendu. Déploiement des règles testé en émulateur mais non exécuté en production ; ne pas ouvrir les albums. |

| PAPA-120 | Haute — prêt à publier, action console requise | Procédure de déploiement des règles Firestore phase 1 et retour arrière documentée dans `firebase/DEPLOIEMENT-PHASE-1.md`. Aucun accès technique de déploiement Firebase disponible depuis l'assistant ; publication en production non effectuée. Vérifier diagnostic sur site réel après publication. |

| PAPA-121 | Validé sur site réel | Le propriétaire confirme « Profil actif et rôle superadmin confirmé par Firestore. Les albums restent verrouillés. » après publication manuelle des règles phase 1. Connexion et lecture de son profil autorisées ; les refus multi-comptes réels et l'API souvenirs restent à tester. |
| PAPA-122 | Haute — en attente | Auditer Worker ATC Documents et droits Google Drive avant d'activer albums/photos/commentaires. Confirmer UID du père et provisionner appartenance ; ne pas exposer les 13 photos du dépôt public comme privées. |

| PAPA-123 | À vérifier | Recherche ciblée du Worker ATC Documents V0.6.4 : aucun code source confirmé dans les dépôts accessibles (`ispagnac-demo`, `atelier-des-curiosites`, `jalberterie-wiki`). Ne pas brancher le Portail Papa à un endpoint non audité. Identifier le dépôt/code source ou exporter le Worker depuis Cloudflare avant intégration des photos. |

| PAPA-124 | Audit initial réalisé ; sécurisation haute priorité | Code Cloudflare reçu, version annoncée 0.6.24 (2206 lignes). Archive ZIP locale créée, non publiée sur GitHub. Vérifier et corriger exemption d'authentification des routes `...photo-thumb-batch` avant mutualisation ; archiver le code dans dépôt privé et préparer backend Papa séparé. |

| PAPA-125 | Haute | En cours | Worker ATC Documents 0.6.24 archivé dans dépôt privé `atelier-des-curiosites`; audit approfondi : contrôles d'identité internes présents sur miniatures (pas de fuite anonyme démontrée). Durcissement de façade préparé et 4 contrôles statiques réussis, non déployé. Préparer isolation Firebase `atc-portails` et Drive Papa, tests réels requis. |

| PAPA-126 | Haute | Conception réalisée | Architecture de service Papa indépendant documentée dans `docs/ARCHITECTURE-SOUVENIRS-PAPA.md` ; contrat `version-b/CONTRAT-SOUVENIRS.md` actualisé. Reste à implémenter Worker indépendant, Drive privé, provisionner père et tester API avant activation. |

| PAPA-127 | Haute | Code initial créé, tests à confirmer | Worker indépendant `backend/papa-worker/src/index.js` : Firebase `atc-portails`, contrôle superadmin/contributor, liste/création d'albums via Durable Object dédié. 9 tests Node ajoutés et workflow CI ; vérifier exécution GitHub Actions et tests d'intégration avant tout déploiement. Photos, commentaires, Drive et compte père restent à implémenter. |

| PAPA-128 | Haute | Tests unitaires réussis ; intégration en attente | GitHub Actions `Papa Worker checks`, run 50320866899, job 155223074189 : 9/9 tests réussis, syntaxe et contrôle absence d'images Base64 réussis. Aucun test Firebase/Cloudflare/Drive réel, aucun déploiement. |

| PAPA-129 | Haute | Tests unitaires réussis ; non déployé | Commentaires d'albums : API lecture/création/suppression, auteur ou superadmin, quota et validations. GitHub Actions run 50321165658 : 12/12 tests Node, syntaxe et absence d'images Base64 réussis. Photos et commentaires par photo, Drive, tests Firebase réels et déploiement restent à faire. |

| PAPA-130 | Haute | Code et tests ajoutés ; CI en attente | Ajout `backend/papa-worker/tests/auth.test.mjs` (9 cas Firebase simulés), `src/photos.js` (signatures JPEG/PNG/WebP, 20 Mio) et `tests/photos.test.mjs` (7 cas). Workflow CI étendu à tous les fichiers `*.test.mjs` ; exécution 50321655026 encore en file d'attente lors de la vérification. Pas d'upload Drive ni de déploiement. |

| PAPA-131 | Haute | Module Drive créé, tests CI en attente | `backend/papa-worker/src/drive.js` : adaptateur upload multipart et lecture privée avec vérification d'appartenance au dossier Papa ; neuf tests simulés dans `tests/drive.test.mjs`. CI run 50321972234 lancée, résultat à vérifier. Fournisseur OAuth Papa, dossier réel, intégration routes, index atomique, miniatures et tests réels non réalisés. |

| PAPA-132 | Haute | Tests simulés validés | CI GitHub Actions run 50321972234, job 155226892763 : **37/37 tests réussis**, syntaxe et contrôle Base64 réussis. Restent OAuth réel, Drive privé, upload et lecture intégrés, miniatures, commentaires par photo et tests réels. |

| PAPA-133 | Haute | Module OAuth préparé ; tests simulés réussis | `backend/papa-worker/src/oauth.js` : renouvellement jeton Google Drive via credentials Papa dédiés, sans secrets committés ; 7 tests `tests/oauth.test.mjs`. CI run 50322218221 : 44/44 tests réussis, syntaxe et contrôle Base64 réussis. Autorisation OAuth initiale, secrets Cloudflare, dossier Drive réel, branchement upload et déploiement toujours à faire. |

| PAPA-134 | Haute | Chaîne d'import préparée, tests unitaires réussis | `backend/papa-worker/src/upload.js` relie signature photo, OAuth serveur et upload Drive privé ; 5 tests dans `tests/upload.test.mjs`. CI run 50322737778 : 49/49 tests réussis, syntaxe et contrôle Base64 réussis. Pas de route upload exposée, ni de transfert réel, ni d'index photo, ni de miniatures. |

| PAPA-135 | Haute | Index photos créé ; CI en cours | `backend/papa-worker/src/photo-index.js` : index transactionnel, quotas 500 photos/album et 250/contributeur/album, vérification album, refus doublons Drive, lecture sans identifiants Drive ; 8 tests unitaires. `GET /v1/papa/albums/:id/photos` raccordé au Worker. CI run 50322996090 à vérifier. Pas d'upload HTTP ni Drive réel, pas de déploiement. |

| PAPA-136 | Haute | Tests unitaires réussis | CI run 50322996090, job 155230460182 : 57/57 tests réussis, syntaxe et contrôle Base64 réussis. L'intégration Drive réelle et le déploiement restent non réalisés. |

| PAPA-137 | Haute | Compensation codée, CI à confirmer | `src/upload-transaction.js` orchestre upload Drive puis index ; en cas d'échec, suppression contrôlée par vérification du dossier Papa via `deletePrivatePhoto`. Sept tests ajoutés. Run 50323266599 en cours. **À faire** : file durable de réconciliation pour suppressions échouées, précontrôle album/quota, intégration HTTP, miniatures, Drive réel. |

| PAPA-138 | Haute | Tests simulés validés | CI run 50323266599, job 155231415865 : 64/64 tests réussis, syntaxe et contrôle Base64 réussis. Compensation Drive encore non raccordée, pas de test réel ni de déploiement. |

| PAPA-139 | Haute | File durable préparée ; CI en attente | `src/reconciliation.js` et 8 tests, actions internes Durable Object, `upload-transaction.js` enrichi pour callback de mise en file, 2 tests de compensation. CI run 50323608622 à vérifier. Pas encore de worker de reprise automatique ni de raccordement de l'upload HTTP. |

| PAPA-140 | Haute | Tests unitaires validés | CI 50323608622, job 155232598400 : 74/74 tests réussis, syntaxe et contrôle Base64 réussis. File d'incidents non raccordée à une route d'upload, aucun retraitement automatique ni déploiement. |

| PAPA-141 | Haute | Route import protégée, intégration réelle non validée | `src/photo-preflight.js` (contrôle album/quota avant Drive), route `POST /v1/papa/albums/:id/photos` avec contrôle Firebase, MIME, longueur, indexation et compensation, **désactivée par défaut** sauf `PAPA_UPLOAD_ENABLED=true`. Cinq tests précontrôle validés dans CI 50324058659 : 79/79. Test supplémentaire de verrouillage ajouté, CI à vérifier. Restent intégration réelle, réparation automatique, validation dimensions/miniatures et activation manuelle. |

| PAPA-142 | Haute | Tests du verrou validés | CI 50324133821, job 155234443162 : 80/80 tests réussis, syntaxe et contrôle Base64 réussis. Route photo encore désactivée, non déployée et sans tests Drive réels. |

| PAPA-143 | Haute | Retraitement différé codé et testé, non activé | `src/reconciliation-runner.js` (lot 10, OAuth serveur, suppression contrôlée et journalisation) et `scheduled()` derrière `PAPA_RECONCILIATION_ENABLED=true`. Exemple cron 30 min commenté. CI 50324490679 : 87/87 tests, syntaxe et contrôle Base64 réussis. À faire avant activation : verrouillage concurrent/lease, idempotence si suppression réussie mais accusé non enregistré, alertes de file pleine, tests réels. |

| PAPA-144 | Haute | Lease transactionnel et reprise idempotente codés, CI à vérifier | `claimPendingOrphans` réserve jusqu'à 50 incidents avec bail 5 min et jeton unique ; le runner passe ce jeton pour résoudre. Absence Drive HTTP 404 traitée comme suppression déjà effectuée, 403/5xx restent erreurs. 5 tests supplémentaires. Restent tests Drive réels, contention après expiration du bail, supervision et déploiement. |

| PAPA-145 | Haute | Tests unitaires lease validés | GitHub Actions 50324810868, job 155236792732 : 92/92 tests réussis, syntaxe et contrôle Base64 réussis. Aucun déploiement, tests Drive réels encore nécessaires. |

| PAPA-146 | Haute | Timeouts Drive codés, CI à confirmer | `deletePrivatePhoto` borne les deux requêtes Drive à 20 s chacune par AbortSignal, configurable 1–60 s. Deux tests ajoutés. CI 50325086014 à vérifier. Restent simulations de vraies latences et d'expiration des baux, tests OAuth/Drive réels, supervision. |

| PAPA-147 | Haute | Tests timeouts réussis | CI 50325086014, job 155237760558 : 94/94 tests réussis, syntaxe et contrôle Base64 réussis. Aucune validation Google Drive réelle ni déploiement. |

| PAPA-148 | Haute | Validation dimensions PNG/JPEG/WebP intégrée, CI en cours | Nouveau module `src/image-dimensions.js`, neuf tests, contrôle avant OAuth/Drive ; maximum 12 000 px/côté et 40 Mpx. Premier run 50326090133 : 102/103, échec WebP VP8X (endianness), correctif commit 4ef2a9c à revalider. Reste décodage complet, EXIF, vérification intégrité CRC et tests fichiers réels. |

| PAPA-149 | Haute | Tests dimensions validés | CI 50326189602, job 155241589065 : 103/103 tests réussis, contrôle syntaxe et Base64 validés. Décodage complet et contrôles EXIF/CRC restent en attente. Aucun déploiement. |

| PAPA-150 | Haute | Contrôle CRC PNG opérationnel en tests | Module `src/png-integrity.js` vérifie chunks PNG, CRC32, limites, IHDR/IDAT/IEND ; intégré à `src/upload.js` avant OAuth/Drive. Six tests ajoutés. CI 50326770758 : 109/109 tests réussis. À faire : décodage complet IDAT, intégrité JPEG/WebP, EXIF et tests de vrais fichiers. Aucun déploiement. |

| PAPA-151 | Haute | Vérification WebP RIFF codée, CI à confirmer | `src/webp-integrity.js` valide taille RIFF, chunks, charge VP8/VP8L et refus des WebP sans charge ; sept tests, branchement avant OAuth/Drive. CI 50327123153 en cours. À faire : validation JPEG et décodage complet de fichiers réels, EXIF et tests Drive. |

| PAPA-152 | Haute | Tests WebP validés | CI 50327123153, job 155244891112 : 116/116 tests réussis, contrôles syntaxe et Base64 réussis. Aucun transfert Drive réel, route désactivée. |

| PAPA-153 | Haute | Contrôles JPEG/EXIF codés et tests validés | `src/jpeg-integrity.js` valide segments avant SOF et plafonne EXIF APP1 à 256 Kio ; intégré à `src/upload.js` avant OAuth/Drive. Six tests ajoutés. CI 50327467406 : 122/122 tests réussis. Reste décodage complet et politique de retrait GPS/EXIF, essais images réelles et Drive. |

| PAPA-154 | Haute | Politique de refus des métadonnées sensibles intégrée, CI à confirmer | `src/image-privacy.js` refuse JPEG APP1/2/13, PNG chunks textuels/EXIF et WebP EXIF/XMP/ICCP avant OAuth/Drive ; 11 tests. Important : photos smartphone avec EXIF rejetées, normalisation à développer. CI 50327806074. Aucun déploiement. |

| PAPA-155 | Haute | Tests confidentialité validés | CI 50327806074, job 155247212279 : 133/133 tests réussis, syntaxe et contrôle Base64 réussis. À faire : réencodage sans EXIF et décodage complet pour accepter photos smartphone. |

| PAPA-156 | Haute | Batterie intégrée multi-format | `tests/image-pipeline.integration.test.mjs` : dix scénarios JPEG/PNG/WebP (fichiers avec/sans métadonnées, CRC, RIFF, MIME), vérification qu'aucun OAuth ni Drive n'est sollicité si rejet. CI 50328306454 à confirmer. Prochain lot : décodage réel, import borné, droits, Drive et essais bout-en-bout. |

| PAPA-157 | Haute | Batterie intégration validée | CI 50328534415, job 155249750180 : **143/143 tests réussis**, dix nouveaux scénarios intégrés ; fixtures WebP corrigées (signature et padding RIFF). À faire : décodage/réencodage réels, import borné, autorisations, essais Google Drive dédiés et UI bout-en-bout. |

| PAPA-158 | Critique | Fuite potentielle d'identifiant Drive corrigée et lecture bornée | `src/upload-boundary.js` : DTO public en liste blanche et lecture streaming plafonnée à 20 Mio, Content-Length facultatif, erreurs de taille ; `src/index.js` raccordé. 7 tests intégration. CI 50329271248 : 150/150 tests réussis. À faire : tests authentification/stockage bout-en-bout et OAuth réel ; route upload toujours désactivée. |

| PAPA-159 | Critique | Protection des photos indexées contre suppression orphelins validée | Recherche interne `photos/is-indexed` avant suppression Drive, refus si index indisponible, maintien fichier si indexé ; 2 tests. CI 50330337698 : 152/152 réussis. À faire : fiabiliser perte réponse d'index lors de compensation immédiate, journal durable avant upload, tests réels et déploiement. |

| PAPA-160 | Critique | Compensation immédiate sécurisée et validée | `upload-transaction.js` vérifie l'index avant suppression, ne supprime pas en cas de réponse perdue ou contrôle indisponible, signale incident et tente mise en file. `index.js` raccordé. 3 tests. CI 50332213456 : 155/155 réussis. À faire : journal durable préalable à l'upload, cas d'incident si file inaccessible, images smartphone réelles, OAuth/Drive, tests de parcours. |

| PAPA-161 | Critique | Journal durable préalable au transfert implémenté et tests validés | `upload-intents.js` réserve identifiant/nom avant OAuth/Drive, marque le fichier après upload ; `upload.js`, `upload-transaction.js`, `index.js` raccordés ; 8 tests nouveaux. CI 50332669655 : 163/163 réussis. **Reste** : résoudre automatiquement les intentions réservées sans Drive ID (recherche par nom), cycle de vie des entrées, suppression des entrées clôturées, essais Drive réels ; aucun déploiement. |

| PAPA-162 | Haute | Récupération non destructive des intentions par nom Drive | `drive.js` : recherche exacte dans dossier Papa, contrôle parents/MIME/ambiguïtés/pagination, timeout ; `upload-intent-recovery.js` : inspecte les réservations et marque les fichiers retrouvés. 8 tests, CI 50333618631 : 171/171 réussis. À faire : connecter au cron sous option dédiée, traiter intentions expirées et clôturées, essais Drive réels ; ne jamais supprimer sans contrôle index. |

| PAPA-163 | Haute | Récupération des intentions raccordée au gestionnaire planifié, désactivée par défaut | `index.js` : `PAPA_INTENT_RECOVERY_ENABLED` indépendant de `PAPA_RECONCILIATION_ENABLED` ; `upload-intent-recovery.js` : ne traite que les réservations âgées de 10 minutes ; configuration exemple documentée. Deux tests ; CI 50334540680 : 173/173 réussis. À faire : cycle de clôture/purge et journal opérationnel, tests Drive réels, configuration cron et déploiement validé. |

| PAPA-164 | Haute | Clôture et purge contrôlée des intentions de transfert | `upload-intents.js` : états terminaux `indexed`/`deleted`, purge après 30 jours minimum, aucune purge des entrées ouvertes ; `index.js` actions DO internes ; `upload-transaction.js` clôture après indexation ou suppression confirmée. 9 tests ; CI 50335441584 : 182/182 réussis. À faire : automatiser purge sous contrôle, clôturer les journaux lors des récupérations différées et des réconciliations, essais Drive réels. |

| PAPA-165 | Haute | Clôture différée et purge planifiable | Récupération Drive : contrôle `photos/is-indexed` après `mark`, clôture seulement si indexé ; erreur d'index conserve journal. Cron `PAPA_INTENT_PRUNE_ENABLED` indépendant, désactivé par défaut. 2 tests, CI 50335843253 : 184/184 réussis. Restent : journaux `uploaded` non indexés à réconcilier, capacité 1000, intégration Drive réelle et activation sécurisée. |

| PAPA-167 | Haute | Diagnostic opérationnel des journaux de transfert | `summarizeUploadIntents` compte états, réservations/fichiers anciens >24h et capacité restante, sans exposer IDs ; DO privé `/upload-intents/summary`. 3 tests ; CI 50336452956 : 193/193 réussis. À faire : interface admin authentifiée pour incidents, politiques de traitement des entrées anciennes, tests Drive réels, activation Worker séparé. |

| PAPA-168 | Haute | Raccordement interface albums privés | Page `version-b/souvenirs/prives.html` créée ; modules `private-albums.js`, `private-albums-config.js` ; lien depuis Souvenirs ; création/liste, envoi et consultation photo, commentaires câblés sur API Worker, avec session Firebase existante. **Code non testé en conditions réelles**, origine Worker volontairement vide. À faire : déployer Worker Papa séparé, configurer OAuth/Drive, définir `workerOrigin`, vérifier vrais transferts et droits ; ne pas toucher Ispagnac. |

| PAPA-169 | Haute | Compatibilité photographies smartphone | `private-albums.js` décode et réencode localement en JPEG via `createImageBitmap` + `canvas.toBlob`, limite 3000 px et qualité 0,86, afin d'écarter les EXIF/GPS bloqués par le Worker ; aucun Base64 ni Data URI. Non validé sur téléphone réel. Bloquant : Worker Cloudflare Papa non déployé, OAuth Drive absent, `workerOrigin` vide. |

| PAPA-170 | Haute | Déploiement Worker Papa confirmé par sortie Wrangler utilisateur | Version Cloudflare `66caf65c-6e87-4628-9b25-b86ca9dd5f96`, `PAPA_ALBUMS` lié, clé Firebase présente, upload désactivé. UI configurée sur `https://atc-papa-documents.wispy-dust-cc1c.workers.dev`. Restent : vérifier `/health` depuis navigateur, OAuth Drive Papa, dossier Drive, activer import et tester deux photos réelles. |

| PAPA-171 | Haute | Reprise Google Drive après changement de conversation | Worker Papa `/health` confirmé par utilisateur (`service:atc-papa-documents`, `phase:albums`, `deployed:true`). Décision validée : utiliser le compte Google ATC Documents existant avec **dossier Papa distinct** et accès OAuth approprié ; ne pas recopier les secrets Ispagnac ni toucher son Worker. Restent OAuth/Drive Papa, `PAPA_DRIVE_ROOT_FOLDER_ID`, activation upload après validation, essais de deux photos réelles. |


### PAPA-172 — Validation OAuth Drive du Worker Papa
- **Priorité : haute ; statut : en attente de déploiement et tests.**
- [x] Corriger PAPA_DRIVE_ROOT_FOLDER_ID dans Cloudflare (confirmation utilisateur).
- [x] Ajouter route de diagnostic Google Drive en lecture seule et réservée au superadmin (commit `bf48047316530accb8fadd5236f0b71d8c65f28f`).
- [ ] Vérifier syntaxe et non-régression des tests existants.
- [ ] Déployer sur Worker Papa uniquement, sans toucher à Ispagnac.
- [ ] Tester rafraîchissement OAuth et accès au dossier réel ; analyser éventuel 403/404.
- [ ] Désactiver ou supprimer la route de diagnostic après validation si non nécessaire.
- [ ] Maintenir `PAPA_UPLOAD_ENABLED=false` jusqu'à validation des tests bout en bout.


### PAPA-173 — Déploiement diagnostic, tests production
- **Statut : en cours ; priorité haute.**
- [x] Tests backend locaux : 193 réussis / 193.
- [x] Déploiement Worker Papa confirmé, version `3a0f3fa0-1b22-4846-97b4-2861024e1bba`.
- [ ] Vérifier `/health` en production.
- [ ] Exécuter diagnostic Drive sous session Firebase superadmin et interpréter réponse.
- [ ] Vérifier présence et validité des secrets OAuth et droits `drive.file` sans jamais exposer les valeurs.
- [ ] Maintenir `PAPA_UPLOAD_ENABLED=false` tant que tests de bout en bout non validés.


### PAPA-174 — Interface de diagnostic Drive et CORS domaine personnalisé
- **Priorité : haute ; statut : code GitHub réalisé, non déployé/non testé.**
- [x] Bouton diagnostic dans Mon compte et JS Firebase avec message sans secrets.
- [x] CORS pour domaine personnalisé et GitHub Pages.
- [ ] Vérifier CI/publication GitHub Pages et apparition du bouton.
- [ ] Mettre à jour Worker local depuis GitHub, lancer tests et déployer avec --keep-vars.
- [ ] Tester le diagnostic réel sous compte superadmin, sans divulguer jetons.


### PAPA-175 — Test production du diagnostic Drive
- **Statut : en attente du résultat utilisateur ; priorité haute.**
- [x] Worker avec CORS domaine personnalisé déployé, version `d19f2118-0615-46d8-b58a-e864181a59c7`.
- [x] 193/193 tests locaux réussis.
- [ ] Confirmer que le bouton apparaît sur la page Mon compte publiée.
- [ ] Tester OAuth et accès au dossier Papa en production, diagnostiquer éventuel 403/404.
- [ ] Maintenir `PAPA_UPLOAD_ENABLED=false`.


### PAPA-176 — Résoudre refus Worker sur diagnostic Drive
- **Priorité : haute ; statut : diagnostic détaillé déployé, test utilisateur attendu.**
- [x] Diagnostic `reason` ajouté côté Worker et interface.
- [x] 193/193 tests locaux réussis.
- [x] Worker déployé version `f44b5bfc-30e1-465e-88e0-685c68a4797a`.
- [ ] Relancer diagnostic dans Mon compte, relever uniquement le code `reason`.
- [ ] Corriger la cause vérifiée, sans réduire les contrôles d'accès ni activer l'upload.


### PAPA-177 — Diagnostic Firebase après correction JWT
- **Priorité : haute ; statut : déployé, validation manuelle attendue.**
- [x] Correction regex de diagnostic, sans changement de la fonction d'autorisation.
- [x] 193/193 tests réussis.
- [x] Déploiement Worker version `2d3ae276-e6e0-42ec-9c9e-44858cf5f941`.
- [ ] Relancer « Tester la connexion Google Drive » depuis Mon compte et relever le message exact.
- [ ] Valider OAuth et accès au dossier Papa ; uploads toujours désactivés.


### PAPA-178 — Vérifier la cause précise du refus Firebase
- **Priorité : haute ; statut : déployé, test utilisateur attendu.**
- [x] Diagnostic détaillé d'en-tête déployé : `bc538da8-04d5-4736-8dc5-88f28b87b3a8`.
- [ ] Refaire « Tester la connexion Google Drive » dans Mon compte, relever uniquement le code d'erreur.
- [ ] Résoudre l'authentification puis valider OAuth/Drive ; uploads désactivés.


### PAPA-179 — Renouvellement du lien de vérification Firebase
- **Priorité : haute ; statut : code publié, validation utilisateur attendue.**
- [x] Boutons « Renvoyer un e-mail de vérification » et « Actualiser mon statut » ajoutés à Mon compte.
- [ ] Confirmer réception et ouverture du nouveau lien, puis statut e-mail vérifié.
- [ ] Relancer diagnostic Google Drive ; uploads toujours désactivés.


### PAPA-180 — Accès Drive HTTP 404 malgré OAuth opérationnel
- **Priorité : haute ; statut : bloqué sur autorisation du dossier.**
- [x] Vérification Firebase et rôle superadmin, nouveau Refresh Token enregistré dans Cloudflare après passage OAuth en production.
- [x] Diagnostic réel : OAuth OK, Drive 404.
- [ ] Vérifier que le dossier cible est accessible avec le compte OAuth et la portée drive.file ; ne pas supposer que la propriété Google du dossier suffit.
- [ ] Choisir solution à droits minimaux : sélection Google Picker ou dossier créé par l'application, avec préservation/migration explicite des sous-dossiers existants.
- [ ] Tester GET dossier puis les transferts contrôlés ; ne pas activer PAPA_UPLOAD_ENABLED avant validation.
- [ ] Supprimer les deux registres .md de /www public du site ATC en conservant les copies privées.


### PAPA-181 — Dossier OAuth Drive créé, vérifications et sécurité
- **Priorité : haute ; statut : en cours.**
- [x] POST Drive API avec drive.file : HTTP 200, dossier « Papa - ATC Documents » créé (ID 1Il5mS1lqvo5nIrLGfbYwMLUCw3UKFZsI).
- [ ] GET nouveau dossier par API et diagnostic Worker après mise à jour de PAPA_DRIVE_ROOT_FOLDER_ID.
- [ ] Traiter exposition d'un access token Bearer dans la conversation : révoquer autorisation OAuth, générer et enregistrer un nouveau Refresh Token Cloudflare avant activation.
- [ ] Préserver l'ancien dossier et ses sous-dossiers ; planifier migration contrôlée.
- [ ] Maintenir PAPA_UPLOAD_ENABLED=false jusqu'à validation de sécurité et transferts.


### PAPA-182 — Connexion OAuth/Drive validée en production
- **Priorité : haute ; statut : validation connexion réussie, sécurité restante.**
- [x] GET nouveau dossier via Drive API : HTTP 200.
- [x] Variable PAPA_DRIVE_ROOT_FOLDER_ID mise à jour et déployée.
- [x] Diagnostic réel Mon compte : OAuth réussi, dossier « Papa - ATC Documents » accessible.
- [ ] Révoquer autorisation Google ATC Documents en raison de la divulgation du Bearer ; émettre un nouveau Refresh Token et le remplacer via Wrangler sans le publier.
- [ ] Revérifier diagnostic OAuth/Drive après rotation ; contrôler sous-dossiers et essais réels avant activation upload.
- [ ] Maintenir PAPA_UPLOAD_ENABLED=false ; préserver dossier historique.


### PAPA-183 — Diagnostic échec import photo (19/12/2026)
- **Priorité : haute ; statut : correctif code commité, déploiement et validation en attente.**
- [x] Essai utilisateur : sélection album OK, POST photo = HTTP 503 `photo_upload_unavailable` ; PAPA_UPLOAD_ENABLED=true.
- [x] Ajout journal serveur minimal `papa_photo_upload_failed` (code interne filtré et type, aucun secret) dans `backend/papa-worker/src/index.js`, commit `7b1b728`.
- [ ] Déployer le Worker Papa uniquement et confirmer que la version est active.
- [ ] Refaire un seul envoi de petite photo, relever le journal Worker, identifier la cause et corriger.
- [ ] Tests automatisés et régression, validation réelle d'import et lecture ; ne pas toucher Ispagnac.
- **Décision utilisateur :** différer la rotation du jeton précédemment exposé ; risque résiduel accepté pour le moment.

- **PAPA-184 — Import des photos avec métadonnées intégrales** — priorité haute ; statut **corrigé, déployé et transfert réel validé par l'utilisateur**. Erreur observée `image_metadata_not_allowed` dans `wrangler tail` le 19/12/2026. Décision utilisateur : conserver toutes les métadonnées des photos familiales, y compris EXIF/GPS. Suppression du refus `rejectSensitiveMetadata` dans `backend/papa-worker/src/upload.js` (commit `e53328f`). Conserver validation MIME, taille, dimensions, intégrité PNG/JPEG/WebP, authentification et Drive privé. À faire : synchroniser ce fichier dans le dossier Windows de déploiement, vérifier syntaxe/tests, déployer et tester photo originale.

- **Validation PAPA-184 (19/12/2026)** — utilisateur : « Photographie enregistrée. » après déploiement Worker `63188b3b-389f-455c-a9d8-3212c63e90b5`. Import réel réussi avec photo auparavant rejetée pour métadonnées. À vérifier ultérieurement seulement si nécessaire : affichage après rafraîchissement, téléchargement original et conservation binaire des métadonnées (non contrôlés indépendamment).

| PAPA-OPT-001 | Critique | Décision validée, développement à faire | **Remplace PAPA-030/PAPA-080 pour le stockage** : ne jamais transférer l'original ; produire côté navigateur photo optimisée + miniature ; enregistrer seulement ces deux fichiers dans Drive ; miniatures en galerie, image optimisée à l'ouverture. Tester stockage réel, qualité, poids, affichage, absence de doublons et non-régression. |


### PAPA-OPT-002 — Upload optimisé + miniature (19/12/2026)
- **Priorité : haute ; statut : transfert réel validé, affichage après réouverture à confirmer.**
- [x] Corriger rejet des profils ICC navigateur sans autoriser EXIF/IPTC ; CI `50450688575` réussie.
- [x] Déployer Worker `86a0e312-da65-4409-83cb-3613f2ba2cc6` avec uploads activés.
- [x] Validation utilisateur : « Photographie et miniature enregistrées. »
- [x] **Validé par l'utilisateur** : miniature et photographie optimisée visibles après fermeture/réouverture de l'album, ouverture de l'image en grand.
- [ ] Conserver le suivi séparé des risques OAuth/jetons déjà documentés, sans relancer de reconfiguration pour ce correctif.
- **Note de priorité documentaire :** la décision actuelle « JPEG optimisé + miniature uniquement » remplace les anciennes intentions d'importer des originaux ou de préserver leurs EXIF dans Drive.

### PAPA-UI-UNIQUE — 2026-12-19
- **Statut : développé sur GitHub, validation en attente**. Fusion des albums privés Drive dans la galerie de Souvenirs ; bouton « + Album » ouvre le formulaire de création ; import multiple ; « Mon compte » dans Réglages ; invitations explicitement abandonnées.
- **Priorité : haute**. Contrôler la CI et tester sur téléphone : session Firebase, visibilité de Retest, affichage mosaïque/liste/étendue, ouverture de l'album, création et import. Ne pas annoncer la livraison comme validée avant ces vérifications.

- [ ] PAPA-UI-COMPTE — Vérifier sur téléphone le bouton visible « Ouvrir mon compte » dans Réglages après mise à jour GitHub `859c8769` ; ne pas confondre version affichée 1.0.6 et publication effective.

- [ ] PAPA-UI-DIAPO — Haute priorité : valider sur téléphone version Souvenirs 1.0.16 : albums Drive au même format, clic miniature ouvre diaporama commun, navigation et retour, bouton secondaire d'ajout de photos, miniatures, trois vues. Code commité ; syntaxe JS vérifiée, tests terrain/CI non confirmés.

- [ ] PAPA-UI-117 — Vérifier sur téléphone v1.0.17 : bouton + intégré à droite du titre, plus de ligne additionnelle ; clic photo → diaporama ; retour sur photo déjà vue rapide ; photo suivante préchargée ; gestion album toujours accessible. Syntaxe JS OK, tests terrain/CI non confirmés.

- [ ] **PAPA-DELETE-001 — Priorité haute — À développer** : permettre la suppression sécurisée des albums créés depuis le portail (y compris les deux albums « test »), avec confirmation, suppression des photos originales optimisées, miniatures et commentaires. Préserver les albums historiques. Implémenter les routes DELETE dans Worker et Durable Object, coordination Google Drive et tests de cohérence/réessai ; ne pas annoncer fonctionnel avant déploiement Cloudflare et validation.
- [ ] **PAPA-DELETE-002 — Priorité haute — À développer** : suppression d'une photo depuis le diaporama avec confirmation, autorisation côté Worker, retrait des deux fichiers Drive et de l'index, mise à jour galerie/compteur et tests.

- [ ] **PAPA-DELETE-003 — Priorité haute — EN COURS** : code DELETE photo/album et boutons UI commité ; syntaxe JS vérifiée. RESTE : tests intégrés et CI, déploiement Worker Cloudflare, publication de la nouvelle version du JS frontend, validation sur téléphone. Aucune suppression effectuée ; ne pas présenter comme opérationnel.

- [ ] **PAPA-DELETE-004 — BLOQUANT** : attendre la réussite des deux workflows GitHub sur le correctif `de488b0`, contrôler les tests de suppression (dont échecs partiels Drive), déployer Worker via Wrangler, puis seulement publier l'interface et vérifier sur un album de test. Corrigé : ordre d'initialisation de `photoParts`.

- [ ] PAPA-DELETE-005 — Suivre CI commit `1de7a32` (tests d'accès anonymes corrigés). Les précédentes CI échouaient sur des attentes de tests obsolètes et fixtures incomplètes ; garder `DELETE_ENABLED=false` jusqu'au déploiement Cloudflare testé.

- [ ] **PAPA-DELETE-006 — EN ATTENTE DÉPLOIEMENT** : CI Worker réussie sur `1de7a32`. Prochaines actions : déployer Worker depuis un environnement Wrangler autorisé, tester DELETE sur données de test, puis mettre `DELETE_ENABLED=true`, versionner frontend, vérifier sur téléphone. Ne pas supprimer les deux albums « test » avant validation de bout en bout.

- [ ] **PAPA-DELETE-007 — CI EN ATTENTE** : vérifier workflow du commit `0b84c1f` pour contrôle des droits auteur photo / créateur album / superadmin ; ensuite déployer et valider avant activation. Aucune suppression effectuée.

- [ ] **PAPA-DELETE-008 — DÉPLOIEMENT** : CI autorisations verte sur `0b84c1f`. Depuis l'environnement Wrangler de production existant, déployer `atc-papa-documents` sans remplacer les bindings/secrets/DO existants, vérifier DELETE en conditions réelles sur données de test, puis activer l'UI. CSS miniatures amélioré `16b6b7d`.

- [ ] **PAPA-DELETE-009 — VALIDATION RÉELLE** : Worker déployé version `be1b3fa1-4465-4c8a-bff7-05ff3b9d2c3f`, `/health` HTTP 200 ; corbeilles activées dans `version-b` commit `11eff883`. Attendre publication GitHub Pages, tester suppression d'un album vide puis photo test avec confirmation, sans toucher aux albums historiques.

- [ ] **PAPA-DELETE-010 — MOBILE** : vérifier après publication Pages du commit `1f2485c` les corbeilles Chrome smartphone sur `/version-b/souvenirs/index.html?maj=19122026b` ; si absentes, diagnostiquer CSS/JS ou cache PWA. Aucun contenu supprimé.

- [ ] **PAPA-ALBUM-011 — VALIDATION VISUELLE** : après publication `0694aca`, vérifier sur mobile et PC une seule couverture par album privé dans mosaïque et liste ; ouverture couverture doit donner accès à toutes les photos ; gestion via bouton + doit afficher suppression photo par photo ; corbeilles album visibles. Pas de suppression de données sans confirmation.

- [ ] **PAPA-DIALOG-012 — TEST** : vérifier sur mobile et PC la nouvelle confirmation de suppression, boutons Annuler/Supprimer, fermeture clavier, suppression effective ; mise à jour fichiers commit `2184c25`. Le test réel de suppression d'album avec boîte native avait réussi.

- [ ] **PAPA-UPLOAD-013 — VALIDATION** : tester la nouvelle fenêtre d'ajout de photos depuis + sur mobile et PC ; 1 puis plusieurs images ; animation des étapes, fermeture/annulation, miniature et absence de doublons ; code publié commit `6fc6fcc`, validation utilisateur attendue.

- [ ] **PAPA-ALBUM-014 — VALIDATION** : tester bouton + Album : message box, nom, Annuler, création réelle unique, retour succès, nouvel album visible, affichage mobile. Publication commit `deaccac`, validation utilisateur attendue.

- [ ] **PAPA-ALBUM-015 — VALIDATION** : vérifier disparition du panneau « Gestion des albums » en bas, barre de navigation conservée, création/ajout photo en modales, suppression des photos existantes dans + ; commits `17c80f6`, `8f0cc5b`. Contrôler mobile et PC.

- [ ] **PAPA-NAV-016 — VALIDATION** : vérifier sur smartphone que la dernière rubrique Réglages et le dernier album Souvenirs restent entièrement visibles au défilement maximum, sans être cachés par la barre fixe ; test PWA et Chrome, commits `e5d15a2`, `a56a85a`.

- [ ] **PAPA-SLIDE-017 — VALIDATION** : diaporama Retest, passer image 16:9 puis photo portrait et retour, vérifier adaptation du cadre et absence de recadrage sur mobile et PC ; commits `c359bb3`, `17924cf`.

- [ ] **PAPA-HEADER-018 — VALIDATION** : contrôler en-tête homogène (taille, version 1.0.23, lien ⚙ Réglages) sur Accueil, Carburants, Venir, Actualités, Souvenirs, Réglages, Mon compte, et inventorier les pages secondaires ; commits `f4ede34`, `15765dd`. Vérification smartphone requise.

- [ ] **PAPA-COVER-019 — PRIORITÉ HAUTE / À DÉPLOYER** : choix de couverture préparé backend/frontend mais désactivé (`COVER_ENABLED=false`) ; tester, déployer Worker, activer frontend, versionner ressources, vérifier album Retest avec 2 photos, persistance PC/mobile, défaut première photo, suppression de la couverture. Commits `23354f5`, `4c37068`.

- [ ] **PAPA-PWA-020 — PRIORITÉ HAUTE / VALIDATION** : après mise à jour `sw.js` v3, vérifier fermeture/réouverture de la PWA, navigation entre pages sans F5, en-têtes/version cohérents, y compris connexion intermittente. Tester impact assumé : HTML nécessite réseau. Commits `2ed87e1`, `89f6c9d`.

- [ ] **PAPA-HEADER-021 — VALIDATION** : confirmer bandeau Accueil identique aux autres après suppression des surcharges `.home-screen` ; commits `f9e6a97`, `d07b7a3`.

- [ ] **PAPA-COVER-019** : en attente du déploiement Worker Cloudflare, puis activation de la sélection de couverture et test complet. Corrigé incident syntaxique de drapeau `DELETE_ENABLED` commit `9a3222c` ; vérifier fonctionnement suppression existante.

- [ ] **PAPA-COVER-019 — VALIDATION** : Worker version `80396ea6-6307-4b00-9716-cdf025b16d28` déployé ; frontend choix couverture activé commits `12663e9`, `549c471`. Vérifier sélection photo 2, affichage mosaïque/liste, persistance après réouverture et droits.

### PAPA-COVER-022 — Miniatures pour choisir la couverture (19/12/2026)
- **Priorité :** moyenne — **Statut :** code publié, validation utilisateur en attente.
- Remplacement de la liste « Photo 1 / Photo 2 » par des lignes avec aperçus miniatures dans la fenêtre de gestion d'album ; boutons de couverture et suppression conservés.
- Fichiers : `version-b/assets/js/private-albums.js`, `version-b/assets/css/private-albums.css`, `version-b/souvenirs/index.html` (versions cache 1.0.25 / 1.0.20).
- Contrôles statiques effectués : chargement authentifié des miniatures, révocation des URL temporaires, aucune image Base64/Data URI ajoutée. **Test réel sur mobile et confirmation utilisateur restant à effectuer.**

### PAPA-COVER-023 — Bouton de couverture : retour invisible (19/12/2026)
- **Statut :** correctif publié, test réel en attente. L'utilisateur constate que le bouton « Choisir comme couverture » ne produit aucun effet visible.
- Diagnostic code : le résultat était envoyé vers `#private-status` derrière la boîte de dialogue ; cause éventuelle d'échec de PATCH non encore confirmée.
- Correctif : retour de progression/succès/erreur directement dans la fenêtre ; correction d'une fermeture de dialogue de création d'album introduite lors du changement précédent ; JS `1.0.26`, CSS `1.0.21`.
- À tester : sélectionner une photo autre que la couverture actuelle, observer le message, fermer/réouvrir et confirmer la persistance en Mosaïque/Liste. Ne pas déclarer la sauvegarde validée avant essai.

### PAPA-COVER-024 — « Failed to fetch » au choix de couverture (19/12/2026)
- **Priorité : haute — Statut : diagnostic en attente côté Worker.** L'utilisateur confirme que le bouton répond mais affiche « Choix non enregistré : Failed to fetch ».
- Hypothèse prioritaire : requête préliminaire CORS `OPTIONS` ne permettant pas `PATCH` avec `Authorization, Content-Type`, ou problème réseau. **Non vérifié** ; aucun accès réseau de test au Worker depuis l'environnement actuel.
- Prochaine action : vérifier la configuration CORS et la route `PATCH /v1/papa/albums/:id` dans le code source du Worker Cloudflare ; ne pas modifier le frontend à l'aveugle. Tester ensuite la persistance.

### PAPA-COVER-025 — Cause CORS PATCH identifiée et corrigée dans GitHub (19/12/2026)
- **Statut :** code corrigé et commité ; **déploiement Cloudflare et validation réelle en attente**.
- Source Worker retrouvée dans `backend/papa-worker/src/index.js`. Deux listes `Access-Control-Allow-Methods` omettaient `PATCH`, pourtant implémenté par la route de couverture : explication du `Failed to fetch` navigateur.
- Ajout de `PATCH` aux réponses CORS et préflight OPTIONS (commit `ac9e89e`). Test de non-régression CORS ajouté dans `backend/papa-worker/tests/worker.test.mjs` (commit `ced13fa`).
- À faire : exécuter les tests automatisés, déployer le Worker `atc-papa-documents` via Wrangler avec la configuration existante, tester la sélection de couverture et sa persistance. Ne pas prétendre que le déploiement est réalisé.

### PAPA-COVER-026 — Sélection de couverture validée par l'utilisateur (19/12/2026)
- **Statut : validé fonctionnellement par l'utilisateur.** Après correction locale des deux listes CORS avec `PATCH` puis redéploiement Wrangler, l'utilisateur confirme : « C'est bon, ça marche ».
- Cause racine : la copie locale déployée ne contenait pas le correctif GitHub, malgré les déploiements précédents. Vérification `findstr` a confirmé deux lignes `GET, POST, PATCH, DELETE, OPTIONS` avant le dernier déploiement.
- Le code GitHub contenait déjà le correctif (commit `ac9e89e`) et son test (commit `ced13fa`).
- À vérifier ultérieurement : persistance après rechargement et vues Mosaïque/Liste si non encore testées explicitement. Ne pas redéployer inutilement.


### PAPA-ACTIVATION-027 — Activation autonome sur invitation (19/12/2026)
- **Priorité : haute — Statut : en cours, non opérationnel.** Décision utilisateur : parcours en cinq étapes (lien/NFC, Activer mon accès, e-mail + mot de passe, vérification e-mail, activation compte préautorisé), réutilisable pour les futurs portails.
- **Réalisé et publié :** page `version-b/activer.html`, styles séparés `version-b/assets/css/activation.css`, lien depuis `version-b/compte.html`. Page informative, aucune création de compte ouverte prématurément.
- **À développer :** mécanisme serveur de préautorisation par portail, contrôle robuste avant création du compte, création Firebase, vérification e-mail, activation profil `users/{uid}` et appartenance `portals/papa/members/{uid}` avec rôle contributor, retours d'erreur, cas doublon et récupération de mot de passe.
- **Sécurité :** ne pas considérer une simple liste côté navigateur comme une préautorisation ; aucune activation sans contrôle côté serveur et règles Firestore vérifiées. Ne pas modifier le Worker déployé ni OAuth sans test.
- **Tests à faire :** invité autorisé/non autorisé, confirmation e-mail, double inscription, accès albums, isolation entre portails, mobile/PWA, absence Base64/Data URI, régression connexion existante. Aucune validation utilisateur à ce stade.

- **Avancement PAPA-ACTIVATION-027 (19/12) :** module pur `backend/papa-worker/src/activation-policy.js` créé, avec normalisation e-mail, isolation des invitations par portail, statut actif, expiration et rôle contributor seulement ; tests unitaires `backend/papa-worker/tests/activation-policy.test.mjs` ajoutés. **Tests non exécutés, module non raccordé au Worker, pas de déploiement.** Reste indispensable : stockage privé des invitations, preuve d'invitation résistante aux abus, création de compte et droits serveur, interface de saisie, tests complets.

- **PAPA-ACTIVATION-028 — Invitations privées (19/12/2026) :** module `backend/papa-worker/src/invitations.js` ajouté : secret aléatoire 256 bits, stockage SHA-256 dans Durable Object, e-mail/portail associés, expiration optionnelle, consommation à usage unique ; tests `backend/papa-worker/tests/invitations.test.mjs` ajoutés. **Module non raccordé à une route publique et tests non exécutés.** Ne pas activer la consommation avant une transaction cohérente de création des droits Firebase/Firestore : sinon l'invitation serait consommée sans accès. Restent à faire : identité Firebase vérifiée, provisionnement sécurisé des droits, contrôles d'abus, administration des invitations, interface utilisateur, déploiement et tests réels.

- **PAPA-ACTIVATION-029 — Formulaire de première activation (19/12/2026) :** `version-b/activer.html` comporte maintenant e-mail, mot de passe, confirmation et code d'invitation ; `version-b/assets/js/activation.js` valide les entrées, accepte le code transmis dans le lien, mais garde volontairement l'action désactivée. **Interface publiée, non opérationnelle** : aucune création de compte ni droit accordé. Prochaine priorité : contrôle serveur avant création, vérification e-mail, provisionnement Firestore atomique/idempotent et test complet. Tester affichage mobile et absence de régression.

- **PAPA-ACTIVATION-030 — Sécurité de consommation d'invitation (19/12/2026) :** `invitations.js` corrigé : `checkInvitation` effectue un contrôle non consommateur ; ne pas désactiver le code avant provisionnement effectif des droits Firestore. Tests adaptés, non exécutés. **Point bloquant :** créer une opération serveur authentifiée, idempotente et résistante aux accès concurrents pour provisionner `users/{uid}` et `portals/papa/members/{uid}` puis consommer le code ; le Worker ne dispose actuellement pas dans le dépôt d'un mécanisme prouvé d'écriture Firestore privilégiée. Ne pas publier de route ouverte ni activer l'inscription avant cela. État production inchangé.

- **PAPA-ACTIVATION-031 — Contrôle des privilèges (19/12/2026) :** `activation-policy.js` durci : toute invitation dont le rôle n'est pas exactement `contributor` est rejetée (auparavant elle pouvait être acceptée avec rôle null). Assertion de test ajustée. Pas de tests exécutés ni de déploiement. **Blocage à lever avant activation :** confirmer la voie d'écriture Firestore privilégiée et les règles de sécurité réelles ; la seule clé Firebase Web ne permet pas un provisionnement serveur privilégié. Ne jamais intégrer des secrets d'administration au dépôt ou au navigateur.

- **PAPA-ACTIVATION-032 — Préparation provisionnement serveur (19/12/2026) :** nouveau module `backend/papa-worker/src/firestore-provisioning.js`. Utilise un compte de service Google via secret Cloudflare `GOOGLE_SERVICE_ACCOUNT_JSON`, OAuth JWT signé et transaction atomique Firestore pour créer `users/{uid}` et `portals/papa/members/{uid}` avec rôle contributor, préconditions `exists:false`. **Code non raccordé, non testé, non déployé.** Avant usage : créer/autoriser le compte de service avec privilèges minimaux, configurer le secret via Wrangler, vérifier schéma et règles réelles, contrôle Firebase ID token et e-mail vérifié, invitation privée, anti-abus, gestion des collisions/reprises et finalisation d'invitation. Ne pas commiter de clé privée. La transaction Firestore n'inclut pas le Durable Object : la consommation de l'invitation exige une reprise idempotente distincte.

- **PAPA-ACTIVATION-033 — Finalisation et reprise (19/12/2026) :** nouveau `backend/papa-worker/src/activation-finalization.js` : exige une identité déjà vérifiée par le Worker, réserve l'invitation à l'UID, provisionne puis désactive l'invitation après succès. `firestore-provisioning.js` accepte une reprise uniquement si les deux documents Firestore existants correspondent à l'e-mail et au rôle contributor. **Non raccordé aux routes, non testé, non déployé.** À corriger/valider avant production : gestion robuste des transactions Durable Object, concurrence, identité JWT Firebase et e-mail vérifié, droits du compte de service, tests d'intégration et échecs partiels. Aucun secret créé.

- **PAPA-ACTIVATION-034 — Tests de finalisation (19/12/2026) :** `activation-finalization.js` refuse les codes mal formés et ne confirme plus la réussite si la consommation n'a pas été constatée. Tests ajoutés `backend/papa-worker/tests/activation-finalization.test.mjs` : identité non vérifiée, échec réseau/reprise, répétition, réservation UID concurrent et adresse différente. **Tests non exécutés ; pas de déploiement.** Suite : exécuter `node --test backend/papa-worker/tests/*.test.mjs` depuis racine, corriger les échecs, puis tests d'intégration Durable Object / Firebase / Firestore et raccordement Worker. Préserver la production albums.

- **PAPA-TEST-035 — CI consultée et correction (19/12/2026) :** exécution GitHub Actions `Papa Worker checks` n°175 (commit `e40ee230`) : 209 tests, 208 réussis, 1 échec dans `tests/worker.test.mjs` (regex CORS PATCH écrite `\\\\s` au lieu de `\\s`). Correctif enregistré commit `fdc6165`. **Nouvelle CI pas encore confirmée** au moment du contrôle ; vérifier statut et logs du commit. Ne pas confondre succès unitaires et activation Firebase opérationnelle.

- **PAPA-ACTIVATION-036 — Intégration serveur à accès fermé (19/12/2026) :** règles Firestore réelles consultées : écritures `users/{uid}` et `portals/papa/members/{uid}` interdites aux clients, donc provisionnement serveur requis. `activation-identity.js` vérifie token auprès de Firebase, claims, révocation, e-mail vérifié. `index.js` intègre routes `POST /v1/papa/activation` et `POST /v1/papa/admin/activation/invitations` (admin superadmin uniquement), relayées au Durable Object ; `activation-finalization.js` corrigé pour éviter une transaction DO imbriquée. **Les deux routes sont désactivées par défaut** : `PAPA_ACTIVATION_ENABLED !== "true"` ou absence de secret serveur -> 503. Tests de fermeture ajoutés. CI run n°180 en attente lors de l'enregistrement. **Reste impératif** : tests CI, audits anti-abus/concurrence et récupération, configuration du compte de service et secret, prévalidation de l'invitation avant création Firebase Auth, formulaire et validation d'e-mail, déploiement volontaire, test bout en bout. Ne pas activer sans cela.

- **PAPA-ACTIVATION-037 — Parcours navigateur et précontrôle (19/12/2026) :** module `activation-preflight.js` + route `POST /v1/papa/activation/preflight` sous double verrou activation/secret, avant création Firebase ; tests dédiés ajoutés. `version-b/assets/js/activation.js` raccordé au SDK Firebase : précontrôle, création ou connexion au compte, envoi du lien de vérification, reprise de session, finalisation via Worker ; `activer.html` affiche boutons de confirmation/renvoi. Origine publique `https://portal.papa.latelierdescuriosites.fr` ajoutée aux CORS. **Non opérationnel en production** : Worker non déployé, activation désactivée, compte de service et secret absents/non confirmés, CI à recontrôler. Points à tester : nouvelle inscription, adresse existante, rafraîchissement, téléphone, blocage non-invités, récupération après perte de session, refus de compte déjà provisionné, contrôle des droits Google et de la configuration Firebase Authorized Domains. Aucun secret privé dans GitHub. Vérifier les règles anti-abus et la limitation des demandes avant activation.

- **PAPA-ACTIVATION-038 — Anti-abus précontrôle (19/12/2026) :** `activation-throttle.js` ajouté et raccordé au Durable Object, limite 8 demandes par adresse normalisée et fenêtre glissante de 15 minutes (retour HTTP 429), adresse hachée dans la clé de stockage ; tests ajoutés. **À valider** : résultat GitHub Actions et résistance aux contournements par adresses multiples/IP, limite de taille et TTL du stockage, comportements d'erreur DO. Aucun déploiement Cloudflare, fonctionnalité toujours désactivée. Le contrôle par adresse ne constitue pas à lui seul une protection complète contre les abus.

- **PAPA-ACTIVATION-039 — Invitations à durée limitée (19/12/2026) :** `createInvitation` fixe désormais une expiration par défaut à 7 jours et refuse les durées supérieures à 30 jours ; la date est renvoyée à l'administrateur. Tests d'expiration ajoutés, plus un test d'intégration Durable Object du précontrôle. CI n°186 validée avant ces modifications ; nouvelle CI à confirmer. **Attention** : les invitations déjà stockées sans expiration ne sont pas modifiées rétroactivement ; prévoir migration/annulation avant ouverture. Production inchangée.

- **PAPA-ACTIVATION-040 — Reprise idempotente et sécurité (19/12/2026) :** correction `activation-finalization.js` : une invitation déjà consommée ne renvoie succès que si portail, rôle et adresse vérifiée correspondent ; une réservation faite avant expiration peut reprendre après expiration, mais uniquement avec le même UID Firebase et la même adresse. Deux tests de régression ajoutés. CI à contrôler. Pas de déploiement Cloudflare. Restent l'audit anti-abus, les tests intégrés et le secret Google.

- **PAPA-ACTIVATION-041 — Tests Firestore et invitations historiques (19/12/2026) :** 4 tests ajoutés au module `firestore-provisioning.js` avec faux serveur OAuth/Firestore : commit atomique, reprise idempotente, refus d'écrasement de superadmin, validation des UID. `activation-policy.js` refuse désormais les anciennes invitations sans expiration, test de non-régression ajouté. CI du dernier commit à vérifier. **Tests simulés uniquement** : pas de secret de compte de service, aucun appel réel Firebase/Firestore et aucun déploiement. À faire : vérification CI, audit du comportement sur comptes déjà existants, test réel en environnement contrôlé, activation explicite.

- **PAPA-ACTIVATION-042 — Vérification d'identité et procédure d'activation (19/12/2026) :** 4 tests ajoutés au contrôle d'identité Firebase (jeton accepté, expiration, UID/e-mail non vérifiés, révocation). Guide `backend/papa-worker/ACTIVATION-MISE-EN-SERVICE.md` créé : compte de service dédié, secret Cloudflare, tests réels, activation explicite, retour arrière. CI n°194 validée ; CI n°195 à confirmer. Aucune clé secrète dans le dépôt ; aucun déploiement. À faire : audit IAM, intégration réelle et validation d'un compte de test.

- **PAPA-ACTIVATION-043 — CI du navigateur (19/12/2026) :** workflow `.github/workflows/papa-worker-tests.yml` étendu : déclenchement sur `version-b/activer.html` et `version-b/assets/js/activation.js`, vérification syntaxique du JavaScript, correspondance des 9 contrôles HTML/JS et contrôle d'absence d'images Base64/Data URI dans ces fichiers. Résultat CI n°197 à confirmer. Aucun déploiement. À poursuivre : récupération de session interrompue, tests d'intégration réels et configuration serveur.

- **PAPA-ACTIVATION-044 — Reprise navigateur (19/12/2026) :** formulaire de reconnexion ajouté à `version-b/activer.html` lorsque le compte Firebase n'est plus connecté pendant une activation en attente. `activation.js` se reconnecte avec l'adresse et le mot de passe sans demander de nouveau code, vérifie le même UID, efface le mot de passe du formulaire, et gère le renvoi du courriel si l'envoi initial échoue. Contrôle CI HTML/JS étendu aux nouveaux champs. **À valider** : CI et essai réel mobile, notamment retour depuis le courriel, redémarrage navigateur et Firebase Auth. Aucun déploiement Worker ; activation serveur désactivée.

| PAPA-INV-001 | Haute | Développé sur main, test réel en attente | Interface « Gestion des invitations » dans Réglages, visible après lecture du profil Firestore actif superadmin ; création via Worker, lien personnel copiable, expiration 7 jours. Vérifier affichage, réponse 201, refus non-admin, parcours invité et non-régression. |

- **PAPA-INV-002 — Validation détaillée (19/12/2026) :** `activation.js` affiche une erreur spécifique pour e-mail, longueur du mot de passe, confirmation ou format du code ; `activer.html` utilise `novalidate` pour laisser ces messages s'afficher et incrémente le cache JS à v4. **Développé sur main ; test navigateur réel en attente**. Aucun changement Worker, Firebase, albums ni secrets.


- **PAPA-INV-003 — Blocage réception e-mail de validation (20/12/2026) — Critique, en diagnostic.** Deux comptes invités créés, courriel non reçu selon utilisateur. Comparaison directe des consoles : modèles et forfait identiques, SMTP désactivé dans les deux selon confirmation utilisateur, domaine canonique autorisé. Appels Firebase équivalents, différence SDK/locale non démontrée comme cause. Test d'e-mail natif Firebase sur compte test existant préparé, non envoyé (autorisation nécessaire), aucun changement de mot de passe prévu. Cause et activation complète restent à valider ; préserver Worker, albums, Ispagnac et OVH.


- **20/12/2026 — PAPA-INV-003, suite.** Domaine GitHub `didoun31770-ui.github.io` constaté présent dans la console ATC après ajout côté utilisateur ; nouvelle invitation et navigation privée, renvoi sans réception selon utilisateur. Hypothèse domaine GitHub non confirmée ; retirer l'ajout temporaire si inutile. Page publique `version-b/activer.html` v1.0.23 charge `activation.js?v=4`, validation de champ réellement opérationnelle dans navigateur, aucune erreur propre à l'application au chargement. Trois simulations isolées du fichier exact GitHub (nouveau compte, compte existant, erreur Firebase) : précontrôle Worker, appel SDK initial et renvoi, erreurs propagées ; appel d'activation Worker uniquement après adresse vérifiée. Ces simulations ne prouvent pas la délivrance réelle. Aucune modification du code/Worker/compte. Prochaine vérification discriminante : envoi natif Firebase autorisé sur compte test existant, sans changer mot de passe. Cause non établie.


- **20/12/2026 — PAPA-INV-004 — Alignement du module d'activation sur Ispagnac.** Validé par Sylvain pour test. `version-b/assets/js/activation.js` : imports Firebase Auth/App 13.5.0 (au lieu de 11.10.0), locale `fr`, messages d'envoi/renvoi indiquant l'acceptation de la demande sans prétendre confirmer la livraison. `version-b/activer.html` : cache script v5. Trois simulations réussies (compte neuf, compte existant, erreur SDK), contrôle des 12 identifiants HTML/JS et absence d'images Base64/Data URI. Vérification d'adresse obligatoire conservée, aucun changement de projet Firebase, de Worker, d'albums, ni de compte. Hors périmètre : autres modules Firebase du portail, dont compte.js, à conserver pour limiter le risque. À valider : CI, publication du script v5, chargement SDK réel, réception d'un courriel sur compte test existant. Ce changement est une hypothèse de diagnostic, pas une correction de délivrance démontrée. Retour arrière : rétablir les deux fichiers applicatifs du commit 015e6f2441868fa18ac46a541a6902dfc2989f7f (sans annuler les registres). Prompt de reprise : « Lire les registres, vérifier le chargement v5 du module d’activation puis réception d’un seul courriel sur une invitation existante ; ne recréer ni compte ni invitation ; préserver Ispagnac et les albums. »


- **20/12/2026 — PAPA-INV-004 : bilan.** Commit `6704ca061af5ca162113e9a2a0cea18f1636b05e` ; CI Worker 50592830520, photos/ressources 50592830533 et publication Pages 50592829458 réussies. Sylvain signale toujours aucun courriel après l'alignement SDK 13.5.0/fr. Réception non validée ; hypothèse SDK/locale non confirmée. Ne plus recréer d'invitations ou multiplier les renvois. Reste à isoler génération/expédition Firebase via un test natif autorisé sur le compte de test existant, puis éventuellement examiner la configuration d'expédition, les restrictions anti-abus et solliciter le support Firebase. Ne pas incriminer OVH sans preuve ; conserver les vérifications d'adresse, Worker et albums. Aucun nouveau changement de code.


- **20/12/2026 — PAPA-INV-005 — Audit infrastructure Google en lecture seule.** Console Google Cloud (`apis/dashboard`, projet atc-portails) inaccessible depuis navigateur assistant, HTTP 403 observé ; métriques API, quotas d'expédition réels et incidents propres au projet non vérifiés. Console Firebase accessible : configuration de l'application Web concorde exactement avec celle de `activation.js` (projectId, appId, authDomain, clé Web, storageBucket, senderId) ; nom public ATC Portails et e-mail d'assistance renseignés ; création utilisateur activée, quota 100 inscriptions/heure, protection anti-énumération active ; rubrique Fraud Defense concerne SMS, ne révèle pas de restriction e-mail. Pas de modification. Prochaines étapes : test d'expédition natif sur compte test avec consentement explicite (pas de changement de mot de passe) et/ou examen Google Cloud par accès autorisé, puis support Firebase en cas de suspicion de restriction d'expédition. Activation reste bloquée.


- **20/12/2026 — PAPA-INV-006 — Comparaison d'expédition native.** Deux demandes de réinitialisation déclenchées directement depuis la console Firebase ATC Portails, autorisées par Sylvain, aucune modification de mot de passe ni de compte. Résultat utilisateur : `contact@latelierdescuriosites.fr` non reçu ; `sylvain.julia@outlook.fr` reçu. Ceci confirme capacité d'expédition vers Outlook et manque de réception vers une boîte OVH, indépendamment du code du portail ; cause exacte du trajet expéditeur/destinataire non établie. Compte test `contact@latelierdescuriosites.fr` également présent et actif dans Ispagnac. Test comparatif natif Ispagnac au même destinataire préparé mais non envoyé, en attente d'autorisation ; ne toucher ni au compte, ni aux paramètres, ni aux données Ispagnac.


- **20/12/2026 — PAPA-INV-006 suite.** Test de réinitialisation natif Ispagnac vers `contact@latelierdescuriosites.fr` autorisé et déclenché ; utilisateur confirme non-réception. Test ordinaire envoyé par Sylvain à cette même adresse : reçu en redirection vers sa boîte Outlook. Comparaison : Firebase ATC Portails vers Outlook directement reçu ; Firebase ATC Portails et Ispagnac vers adresse OVH non reçus selon utilisateur. Hypothèse désormais prioritaires : réception sélective de courriels Firebase sur OVH, règle de transfert Zimbra et filtrage lors de la redirection vers Outlook. Vérifier boîte Zimbra directement (copie locale de la règle, réception et indésirables) et état du transfert, sans modifier DNS, comptes ou projets. Cause exacte non démontrée ; aucun mot de passe modifié.


- **Correction 20/12/2026 :** Sylvain confirme que le webmail utilisé pour `contact@latelierdescuriosites.fr` est **Roundcube**, pas Zimbra. Ne pas suivre les menus Zimbra. Pour MX Plan, contrôler les redirections et la copie locale dans le Manager OVHcloud, et réception/indésirables directement dans Roundcube. Aucun changement de messagerie.


- **20/12/2026 — PAPA-INV-006 suite — Contrôles OVH/Roundcube terminés, incident ouvert (P0).** Captures utilisateur : MX Plan actif, compte non bloqué pour spam, aucun filtre personnalisé, suppression directe des pourriels désactivée. Redirections postmaster → Outlook, contact → Outlook et contact → contact ; cette dernière conserve une copie locale (documentation officielle OVH : https://docs.ovhcloud.com/fr/guides/web-cloud/email-and-collaborative-solutions/common-email-features/feature-redirections). Courriel ordinaire reçu directement dans Roundcube et transféré ; ancien courriel de vérification Ispagnac visible, mais nouveaux tests natifs Firebase vers contact absents. Aucune anomalie de configuration visible ; ne modifier ni redirections ni DNS. Le code de Portail Papa n'est pas nécessaire pour reproduire le défaut. Cause exacte non établie : demander trace SMTP entrante OVH pour les essais du 20/12 au matin (heure de Paris), expéditeurs Firebase des deux projets, destinataire contact, statut reçu/rejeté/différé/quarantaine et code SMTP. Si aucune trace, demander investigation d'expédition Firebase. Ne pas répéter les tests sans nécessité. Aucun changement de code ou de compte.


- **20/12/2026 — PAPA-INV-006 — Précision utilisateur :** Sylvain confirme que des messages Firebase effectivement présents dans Roundcube n'ont pas été reçus sur sa boîte Outlook en redirection. Distinguer (A) les messages déjà reçus par OVH mais non reçus en transfert Outlook (défaut de délivrabilité du transfert confirmé par utilisateur ; origine OVH ou Microsoft non établie) et (B) les nouveaux messages de test signalés absents même dans Roundcube (défaut de réception en amont encore à expliquer). La redirection fonctionne sur les courriels ordinaires ; ne pas la supprimer. Priorité : examiner les en-têtes du message Firebase déjà reçu (sans divulguer lien de validation) et demander à OVH la trace SMTP sortante vers Outlook pour ce message, en plus de la trace entrante des nouveaux tests. Aucun changement de code ni de configuration.


- **20/12/2026 — PAPA-INV-006 — Rectification finale utilisateur (annule la confirmation de défaut de transfert dans l'entrée précédente).** Les courriels Firebase visibles dans Roundcube sont anciens et non reçus aujourd'hui. Aucun nouveau courriel Firebase reçu dans Roundcube le 20/12 d'après Sylvain. Le défaut de transfert Outlook n'est donc pas établi ; abandonner cette piste. Sylvain signale également un échec similaire sur Savignac-Mona (historique utilisateur, non vérifié indépendamment). Priorité : incident de délivrabilité Firebase → messagerie OVH potentiellement commun à plusieurs projets/domaines, origine expédition Firebase ou réception OVH non prouvée. Suspendre les essais et l'investigation des anciens en-têtes ; conserver les configurations et le code actuels. Si reprise, demander trace SMTP aux supports concernés. Aucun changement de compte, DNS, redirections ou code.


- **20/12/2026 — PAPA-INV-007 — Test Gmail hors OVH (P0).** Sylvain a créé une invitation et effectué l'inscription avec son adresse Gmail personnelle ; signale aucune réception. Console Firebase ATC Portails actualisée : quatrième compte `didoun31770@gmail.com` présent, fournisseur Email, création et dernière connexion datées du 20/12. Avant test, trois comptes seulement. Création/authentification confirmées ; livraison confirmation non validée. OVH n'explique pas à lui seul l'incident. `activation.js` relu : appel attendu `sendEmailVerification(user)` après création, erreurs interceptées, aucun `ActionCodeSettings`; aucune modification. Distinguer vérification email vs réinitialisation, et tester éventuellement un unique envoi natif de réinitialisation sur ce même Gmail avec accord explicite, sans changer le mot de passe ; si reçu, concentrer sur type de message de vérification et configuration Firebase, sinon sur délivrabilité Firebase vers ce destinataire. Préserver invitations et comptes, aucun changement de code ni de configuration.


- **20/12/2026 — PAPA-INV-008 — Test natif Gmail négatif (P0).** Sylvain confirme avoir lui-même déclenché depuis Firebase ATC Portails une réinitialisation de mot de passe vers le nouveau compte Gmail. Console annonce envoi, aucun message reçu. Reproduction indépendante du portail, du Worker et d'OVH pour Gmail. Le défaut ne se limite ni à la vérification d'adresse ni à OVH ; délivrabilité Firebase variable selon destinataire, cause non établie. Ne pas renouveler les tests ni modifier les comptes. Priorité : support Firebase Authentication, demander trace d'expédition, filtrage anti-abus, suppression, rejet ou quota par projet/destinataire. Étudier en parallèle, si besoin et accord, une distribution SMTP personnalisée qui conserve les liens de validation Firebase et les permissions actuelles. Aucun changement de code/configuration.


- **20/12/2026 — PAPA-INV-009 — SMTP personnalisé (test réversible, accord Sylvain).** Configuration ATC Portails enregistrée par Sylvain, mot de passe de la messagerie saisi exclusivement dans Firebase. Console rechargée : SMTP activé, hôte ssl0.ovh.net, port 465, SSL ; expéditeur/identifiant préremplis contact@latelierdescuriosites.fr, champs masqués à la relecture. Aucun secret enregistré dans Git. Envoi natif de réinitialisation vers le compte test Gmail déclenché par assistant après accord ; console affiche succès d'envoi, réception à confirmer. Aucun mot de passe modifié, aucun changement de code/Worker/Ispagnac. Effet sur l'ensemble des e-mails d'authentification du projet ATC Portails ; retour arrière possible via désactivation SMTP personnalisée et enregistrement. Si succès, valider la confirmation réelle d'adresse et l'activation du compte existant, sans recréer d'invitation ; prévoir compte d'expédition dédié à terme. Si échec, vérifier réponse SMTP ou assistance Firebase, sans répéter les envois.


- **20/12/2026 — PAPA-INV-009 — Premier succès SMTP OVH.** Sylvain confirme réception effective du courriel natif de réinitialisation Firebase sur son Gmail après activation SMTP OVH, alors que même parcours Gmail échouait auparavant. Délivrabilité réinitialisation validée utilisateur pour ce destinataire ; source exacte du défaut du service intégré non établie. Reste à valider le courriel de vérification via renvoi depuis l'inscription existante, clic sur lien et activation Worker, accès aux albums. Ne pas recréer d'invitation ou modifier le mot de passe. Conserver SMTP ATC Portails actif ; pas de changement Ispagnac. Prévoir expéditeur dédié et tests autres portails après validation. Aucun changement de code.


- **20/12/2026 — PAPA-INV-009 — Vérification d'adresse reçue après SMTP OVH.** Sylvain confirme également réception du courriel de confirmation. Les deux types de messages (réinitialisation et vérification) sont désormais reçus via SMTP personnalisé, selon test utilisateur. Cause précise de l'échec du service intégré non établie. Reste à confirmer clic sur lien, fin d'activation Worker et accès aux souvenirs ; aucun changement de code. Sylvain envisage d'appliquer la configuration SMTP à Ispagnac ; projet distinct, changement non encore effectué.


- **20/12/2026 — PAPA-075 — Retour au catalogue DATAtourisme.** Anomalie signalée par Sylvain : impossible de quitter le Top 10, même après validation de catégories. Correctif ciblé `version-b/explorer/app.js` (v7), `index.html`, `explorer.css` (v16) : état Top 10 indépendant du bouton Favoris, retour « Toutes les destinations » dans les trois vues et le dialogue, validation des catégories rétablit le catalogue, rayon et catégories conservés, carte recalée ; clé locale et classement inchangés. Tests Node : syntaxe, absence Data URI/Base64 dans les fichiers modifiés, exécution des fonctions réelles avec DOM simulé (classement/ordre, carte/liste/mosaïque, sorties dialogue et catégories, favoris, persistance) réussis. Navigateur réel non vérifié (Chromium local indisponible). À valider sur https://portail.papa.latelierdescuriosites.fr/version-b/ : ouvrir Top 10, enregistrer, voir le classement, basculer carte, quitter, puis vérifier les catégories ; ne pas toucher à Firebase/SMTP/Worker.


- **20/12/2026 — PAPA-091 — Presse Jalberterie.** PDF fourni par Sylvain : La Dépêche du Midi, Tarn-et-Garonne, 11/08/2026 (28 pages scannées). OCR et inspection visuelle : article pertinent en page 28, avec photo légendée d’un gîte avec piscine à Varen. Article complet isolé en PDF léger (source originale conservée par Sylvain) et miniature WebP ; dossier `version-b/assets/documents/presse/` et `version-b/assets/images/presse/`. Carte cliquable sur `version-b/jalberterie.html` dans « On parle de nous », ouverture PDF dans nouvel onglet. Vérifications : rendu du PDF, miniature et correspondance SHA des deux binaires, chemins relatifs, absence Data URI dans HTML/CSS. Contrôle en ligne/mobile restant à faire.


- **20/12/2026 — PAPA-FAV-001 — Stabilisation de la mosaïque DATAtourisme.** Sylvain signale un saut/déplacement des cartes au clic sur un favori. Cause vérifiée : `render()` supprimait tous les résultats et relançait l'observation/chargement des photos. `app.js` v8 : mise à jour des cœurs localement dans les éléments existants, synchronisation des deux boutons de fiche et des marqueurs de carte sans reconstruire le catalogue ordinaire. Le recalcul reste nécessaire dans le filtre Favoris, le tri Favoris en premier et le Top 10. Tests Node avec fonctions réelles et DOM simulé : identité de la carte et de sa miniature, position de défilement, compteur de chargements inchangés, ajout/retrait, synchro fiche, tri/filtre et Top 10 réussis ; syntaxe et absence Data URI contrôlées. Validation navigateur réel PC/mobile à faire. Aucune modification du stockage, de la source DATAtourisme ou de Firebase.


- **20/12/2026 — PAPA-ERG-001 / PAPA-091.** Sylvain valide la maquette deux lignes mais ne souhaite pas de bouton Découvrir incompris : mode normal `explorer/?zone=jalberterie` sans source supplémentaire. Barre compacte CSS avec cinq filtres et vues sur deuxième ligne ; « ← Tout » intégré aux vues, tri disponible liste/mosaïque (ordre d'origine conservé par défaut), masqué en carte/Top 10 ; dialogue Top 10 harmonisé. `app.js?v=9`, `explorer.css?v=17`. Deux pages d'actualités dédiées, accès depuis les fiches domaines, retour direct et navigation existante ; JSON indépendants vides `assets/data/actualites-{jalberterie,savignac}.json`, composant commun (`domain-news.js`, CSS), entrées futures `{date:YYYY-MM-DD,title,text,image?,alt?}` et ordre décroissant. Tests Node fonctions réelles/DOM simulé : Top 10 et favoris, état vide, tri date, validation dates et image locale, texte sûr ; liens relatifs vérifiés, pas de Data URI. Rendu réel PC/mobile non vérifié. Presse existante inchangée.

- **20/12/2026 — PAPA-074 — Deux Top 10 personnels partageables.** Nouvelle demande Sylvain : onglets Mon Top 10 / Top 10 de l'autre / Les deux ; carte différenciée (couleur + pictogramme, deux rangs si activité commune), édition uniquement du sien, consultation réciproque. Audit `firebase/firestore.rules` : chemins inconnus interdits en lecture/écriture client ; le Top 10 actuel `portail-papa:tourisme:top10:v1` est local. Ne pas annoncer le partage opérationnel ni affaiblir les droits : réutiliser identité vérifiée et appartenance Papa ; développer stockage partagé et contrôle propriétaire, migration explicite des classements locaux, tests deux comptes/membre non autorisé, déploiement contrôlé. Pas de changement Firebase, Worker, SMTP ou invitations dans ce commit. Prompt reprise : « Lis les deux registres et PAPA-074 ; audite les droits Firebase réels et le Worker Papa, réutilise la solution Ispagnac s'il y a lieu, prépare le stockage isolé par UID et la visualisation des deux classements avec tests et migration prudente ; vérifier le déploiement avant d'annoncer le partage. »

| PAPA-ICAL-001 | Haute | Code préparé sur main, déploiement en attente | Calendrier Venir : bandes réservées/fermées issues du flux iCal via Worker en lecture seule, rafraîchissement uniquement à l'ouverture et sur bouton. Déployer Worker, installer secret LODGIFY_ICAL_URL, renseigner l'URL publique du Worker dans meta lodgify-calendar-endpoint, tester arrivée/départ, chevauchements, dates et absence de divulgation. Ne pas annoncer une synchronisation active avant tests réels. |

| PAPA-ICAL-002 | Haute | Corrigé dans GitHub, validation en attente | Les périodes Lodgify sont purement informatives : autoriser toutes les dates de proposition, y compris les chevauchements ; aucune écriture Lodgify. Worker à déployer et endpoint à renseigner. |

- **20/12/2026 — PAPA-ICAL-001 — Worker déployé, secret installé, endpoint raccordé sur GitHub ; validation navigateur à faire.** URL publique `/availability` testée par l'utilisateur : périodes présentes. Vérifier JSON brut, affichage de bandes sur Venir, CORS, actualisation manuelle, demi-journées et non-régression. Les dates occupées restent sélectionnables, aucune écriture Lodgify.

- **20/12/2026 — PAPA-ICAL-003 — Réalisé sur GitHub, validation visuelle en attente.** Cases réservées roses et fermées ocres entièrement colorées ; dates toujours sélectionnables. Versions CSS v2 et JS v4 pour rafraîchir le cache. Tester l'affichage sur téléphone et PC.

- **20/12/2026 — PAPA-ICAL-004 — Implémenté, validation visuelle attendue.** Affichage demi-case arrivée (droite), départ (gauche), cases pleines intermédiaires et jonction visuelle horizontale entre jours d'une même semaine, à la manière d'Ispagnac. Cas de deux périodes contiguës sur une même date géré par moitiés distinctes. CSS v3, JS v5. Vérifier rendu réel mobile, changements de semaine, jours contigus et sélection.

- **20/12/2026 — PAPA-ICAL-005 — Correction de continuité du ruban (validation utilisateur attendue).** Capture mobile : interstices blancs entre cases malgré pseudo-ponts. CSS v4 supprime les gouttières horizontales et les arrondis des journées occupées, conserve demi-cases arrivée/départ. Vérifier rendu réel et passage entre semaines.

- **20/12/2026 — PAPA-ICAL-006 — Arrondis de début/fin rétablis dans le ruban continu (validation mobile en attente).** CSS v5, JS v6 ; les jours d'arrivée/départ conservent leurs demi-cases, seules les extrémités du séjour sont arrondies. Vérifier rendu réel.

- **20/12/2026 — PAPA-ICAL-007 — Correction CSS v6 déployée sur GitHub, validation mobile attendue.** Suppression des bordures natives des cases occupées : les filets horizontaux autour des demi-cases arrivée/départ ne doivent plus couper les extrémités arrondies. Vérifier capture réelle.

- **20/12/2026 — PAPA-ACTU-SAV-001 — Réalisé sur GitHub, validation navigateur en attente.** Actualité « Évolution du nouveau site » sur `actualites-savignac.html` avec liens externes vers versions B et C (version C retenue). Liens stockés dans JSON et affichés par composant commun, domaine HTTPS autorisé explicitement. Vérifier ouverture sur mobile.

## 20/12/2026 — Flyer Savignac-Mona dans Portail Papa
Utilisateur fournit `flyer Savignac.webp` (~88 Ko) et demande son intégration à `version-b/savignac.html` > « Documents et publications ». Fichier préparé sous `version-b/assets/images/publications/flyer-savignac-mona.webp`, paquet ZIP de livraison créé. **À FAIRE : téléverser le binaire WebP sur GitHub** (connecteur GitHub disponible ne prend en charge que les fichiers texte dans create_file/update_file), puis intégrer miniature cliquable vers la ressource et tester le lien. Aucune page publique laissée avec un lien cassé ; tentative de modification annulée. Ne pas déclarer cette tâche terminée avant vérification en ligne. Prompt reprise : « Déposer le WebP du flyer dans version-b/assets/images/publications, puis remplacer le texte provisoire Documents et publications de version-b/savignac.html par une miniature ouvrant l'image, et vérifier la publication. »


- **PAPA-DIAPO-001 | Haute | Développé, tests logiques réussis, validation utilisateur en attente** : diaporama plein écran (API native + repli CSS), sans recadrage ni déformation ; navigation, swipe, chargement des albums Drive et commentaires conservés. Version fullscreen1 sur les trois pages Souvenirs ; syntaxe, tests DOM simulé, liens, 13 médias et anti-Base64 OK. Vérifier propagation Pages et recette visuelle PC/smartphone/PWA ; Chromium local indisponible. Aucun changement du backend ou du stockage.

- **PAPA-ACTU-SAV-FLYER | Haute | Développé, vérification en ligne attendue** : binaire exact et miniature cliquable ; contrôler page et lien sur PWA. Livret : lien à vérifier séparément.
- **PAPA-074 | Haute | Développé partiellement, tests locaux réussis** : actions fusionnées, deux lignes, trois classements et union. Règles Firestore et tests prêts. **À FAIRE : déployer les règles après CI, vérifier les deux comptes, les refus et la recette smartphone/PC.** Ne pas considérer le partage distant validé avant ces contrôles ; favoris encore locaux.

**Recette du 20/12/2026 :** commit `32940e0` : CI Tourisme, CI Firebase (émulateur) et GitHub Pages réussis. Vérification navigateur de production : flyer chargé en 606 × 854, cinq filtres alignés sur une rangée et commandes de vue sur la suivante ; fiche réelle Les Jardins de Quercy, six actions alignées, aucun doublon. Menu Top 10 visible, partage indisponible hors session ; règles de production non déployées. Recette smartphone et synchronisation des deux comptes restent à faire.


**20/12/2026 — PAPA-074 — règles Firestore publiées en production (12:41, Paris).** Confirmation explicite de Sylvain, projet `atc-portails`, base `(default)`. Règles précédentes conservées intégralement, bloc Top 10 ajouté seul ; contenu complet contrôlé après rechargement, historique Firebase disponible pour retour arrière. Simulateur : lecture anonyme refusée ; lecture avec le compte superadmin Sylvain refusée également, car la collection `portals/papa/members` est vide en production. Profil superadmin actif présent pour le compte Outlook de Sylvain, mais rattachement membre absent ; compte Papa non identifié de manière certaine parmi les comptes Authentication. **À FAIRE : obtenir validation ciblée du rattachement du compte existant Sylvain en contributeur actif (sans modifier son rôle global), identifier le compte personnel Papa puis rattacher celui-ci via la procédure d'invitation ; vérifier lecture/écriture et recette des deux comptes.** Aucun changement de données, de membres, de Worker ou de Drive effectué lors de cette publication. Ne pas assouplir les règles pour contourner ce refus.


**20/12/2026 — PAPA-074 — rattachement Sylvain réalisé et contrôlé.** Sur autorisation explicite, le compte Outlook existant, profil global superadmin actif, a reçu son document d'appartenance Portail Papa `active: true` (booléen) et `role: contributor` dans `portals/papa/members/{uid}`. Enregistrement confirmé dans Firestore ; aucun autre compte ni rôle global modifié. Simulateur Firebase de production : lecture authentifiée Sylvain autorisée, création simulée de son Top 10 autorisée (données fictives, aucune écriture réelle), création sur un autre UID refusée ; refus de lecture anonyme déjà confirmé. **Restent à faire :** enregistrer le Top 10 réel depuis la session Sylvain, identifier et rattacher le compte personnel Papa (invitation existante si nécessaire), tester les deux sessions et les trois modes. Les favoris locaux et données personnelles existantes restent intacts.

- **PAPA-VENIR-001 | Haute | Développé, tests locaux réussis** : navigation Calendrier/Météo/Trajet, date unique/période, sélection favoris/Top 10 et message WhatsApp enrichi. Recette production et appareil de Sylvain, compte Papa à valider. Aucun envoi automatique, aucune écriture Lodgify.

**Recette de production 20/12/2026 — PAPA-VENIR-001 :** commit `34360f0` ; GitHub Actions Venir et photos/ressources, déploiement Pages tous réussis. Navigateur : nouveau titre et raccourcis visibles, jour unique puis période 22–24 décembre (jours de fermeture Lodgify sélectionnables), bouton WhatsApp activé puis désactivé après effacement ; navigation Météo/Trajet/Calendrier et ouverture/fermeture du sélecteur validées. Aucun message envoyé. Session de test non authentifiée : liste locale vide, Top 10 autres non testés en réel ; recette avec favoris réels, rattachement Papa (PAPA-074), smartphone/PWA et validation utilisateur restent à faire.
