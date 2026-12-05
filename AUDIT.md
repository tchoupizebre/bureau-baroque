# Audit — Le Monde Tchoupiz (le-monde-tchoupiz.fr)

Audit et corrections du 26/11/2026.

**Bilan :** tous les bugs sont corrigés, ainsi que les points d'audit faisables sans tes fichiers sources ni décision de ta part.
Il reste 5 points (section 3) : une vidéo à réencoder avec un vrai logiciel, des PNG à exporter en WebP, un réglage Typekit et deux choix de contenu.

---

## 1. Corrections — 1re passe (bugs)

| # | Problème | Correction |
|---|---|---|
| 1 | **Mobile : seule la carte About s'affichait** | Une carte par catégorie avec tous les projets (textes, images en lazy-load, vidéos) + carte About propre |
| 2 | **Vignettes en taille réelle** (11 Mo pour 72px) | 129 vignettes de 360px dans `assets/thumbs/` (4,8 Mo au total) |
| 3 | **Images de carrousel trop lourdes** | 15 versions allégées dans `assets/web/`. Les 4 Paradigmes passent de 46,6 Mo à 3,7 Mo |
| 4 | **Screamer, écran de veille et dérive pendant une vidéo** | Les minuteurs sont ignorés tant qu'une vidéo joue. Le défilement compte comme activité |
| 5 | **Rage-click déclenché en naviguant** | Seuls les clics dans le vide du bureau comptent |
| 6 | **« Fermer tout » rouvrait les catégories** (et ↑/↓ laissait l'ancienne ouverte) | Corrigé |
| 7 | **2 images manquantes** (`five-jczak1/2.png`) | Section JCZAK retirée du projet DA |
| 8 | **Carrousel : deux images empilées** si on clique vite | Corrigé |
| 9 | **Liens directs vers un projet cassés** | `#paradigmes` ouvre le projet (desktop) ou fait défiler jusqu'à lui (mobile) |
| 10 | **↑/↓ bloquaient le défilement partout** | Capturées seulement dans les fenêtres catégorie/projet |
| 11 | Pas de `<!DOCTYPE html>` + BOM | Ajouté, BOM retiré |
| 12 | `og:image` relative et en WebP | URL absolue en JPEG + balises Twitter, canonical, locale |
| 13 | Favicon / apple-touch-icon mal typés | Corrigé, PNG pour iOS |
| 14 | Police Barlow chargée pour rien | Retirée |
| 15 | Icônes inaccessibles au clavier | Tab + Entrée/Espace, contour de focus, `aria-label` |
| 16 | Images sans `alt` | Ajouté |
| 17 | Animations permanentes | Coupées si « réduire les animations » est activé, et sur mobile |
| 18 | Traînée du curseur visible sur mobile | Masquée |
| 19 | Liens externes sans `rel="noopener"` | Ajouté |
| 20 | Vidéo qui continue après fermeture d'une fenêtre | Mise en pause |
| 21 | 305 fichiers inutilisés (98 Mo) | Déplacés dans la Corbeille, dossier « bureau-baroque fichiers inutilises 2026-11-26 » |

## 2. Corrections — 2e passe (points d'audit)

| Domaine | Point | Correction |
|---|---|---|
| Perf | Reel Shipment 23 Mo, Affiche motion 16 Mo | Versions 720p dans `assets/web/` : **10,4 Mo** et **4,4 Mo** (encodeur intégré à macOS). Les originaux restent dans `assets/motion/` mais ne sont plus servis |
| Perf | Boot de ~5 s à chaque visite | Complet à la 1re visite de la session, **express ensuite**. « Clic ou touche pour passer » affiché pendant le boot. Sauté aussi si « réduire les animations » est activé |
| Perf | Image Jeff en base64 dans le HTML | Sortie dans `assets/ui/bb-jeff.jpg` (15 Ko). Le HTML passe de 166 Ko à 26 Ko |
| Maintenance | Tout dans un seul fichier | Séparé en `index.html` (structure), `style.css` et `app.js`. Vérifié : le contenu est strictement identique une fois réassemblé |
| SEO | Contenu invisible pour Google | Version texte invisible à l'écran (h1, catégories, projets, liens), lue par les moteurs et les lecteurs d'écran |
| SEO | `<title>` peu descriptif | « Hugo Galtier d'Auriac — Graphiste & DA à Montpellier · Le Monde Tchoupiz » |
| SEO | Pas de données structurées | JSON-LD `Person` (nom, métier, ville, Instagram, LinkedIn) |
| SEO | Pas de robots.txt ni sitemap | `robots.txt` et `sitemap.xml` ajoutés à la racine |
| Accessibilité | Contraste `--dim` trop faible (#555) | Passé à `#8a8a8a` |
| Accessibilité | Texte de 7–9px | Tout passé à 10px minimum (sauf les boutons □ ✕ des fenêtres) |
| Accessibilité | Son sans bouton pour le couper | Bouton 🔊/🔇 dans la barre des tâches, mémorisé d'une visite à l'autre. Il coupe aussi le screamer. Pas d'ambiance CRT sur mobile |
| Accessibilité | Screamer Jeff plein volume | Volume 40 %, **une seule fois par visite**, muet si le son est coupé |
| Accessibilité | Curseur natif caché | Rétabli si le visiteur a activé « réduire les animations » |
| Contenu | « label de syncro » | → « synchro » |
| Contenu | « Petite Robe Noir » | → « Noire » |
| Contenu | « Target Awwwards » dans une description publique | Retiré |
| Contenu | Infobulle « Web · Social · Web » | → « Web · Social · Digital » |
| Sécurité | E-mail en clair dans le HTML | L'adresse est reconstituée par le script au chargement : les liens marchent, mais elle n'apparaît plus en entier dans le code source |

**Testé dans l'aperçu :** boot qu'on passe, ouverture des fenêtres, vidéo compressée chargée, bouton son, liens e-mail, titre, h1, données structurées, cartes mobiles. Aucune erreur JavaScript.
**Pas vérifié :** le rendu visuel avec les vraies images et polices (l'aperçu ne les charge pas), la lecture effective des vidéos, la mémorisation du son et du boot (le stockage est bloqué dans l'aperçu). À regarder une fois le site en ligne.


## 2 bis. Améliorations — 3e passe

| Ajout | Détail |
|---|---|
| **Ouverture au simple clic** | Icônes du bureau et projets dans les dossiers (le double-clic marche toujours) |
| **LISEZ-MOI.txt** | Fenêtre bloc-notes qui s'ouvre seule à la 1re visite : qui tu es, 3 projets phares cliquables (Shipment, Musée Fabre, Five), lien vers Contact |
| **Contact.exe** | Statut, ce que tu fais, pour qui, comment ça se passe, boutons mail / Instagram / LinkedIn / CV |
| **CV.pdf** | Prêt à afficher et télécharger le PDF. En attendant : « écris-moi pour le recevoir » |
| **Corbeille** | Vide pour l'instant, avec un gag si on essaie de la vider. Les images se mettent dans `content.js` |
| **Études de cas** | Blocs Brief / Mon rôle / Démarche / Résultat dans la fiche projet et sur mobile, remplis depuis `content.js` |
| **Version simple** | Bouton « ☰ Liste » (barre des tâches et menu Démarrer) : tout le portfolio en liste, retour avec « 🖥 Bureau » |
| **Mobile Win98** | Cartes en fenêtres Win98 (barre de titre rose, bordures en relief), barre des tâches grise |
| **Français / anglais** | Bouton FR/EN. Anglais par défaut pour les navigateurs non francophones. Tous les textes, projets, boot et messages traduits |
| **`content.js`** | Tous les textes « à toi » (accueil, contact, CV, corbeille, études de cas) dans un fichier séparé, modifiable sans toucher au code |

Textes à relire et compléter : voir `TEXTES-A-RELIRE.md`.

---

## 3. Ce qui reste (je ne peux pas le faire ici)

| Priorité | Point | Comment faire |
|---|---|---|
| 🔴 | **`carrousel-macabre.mp4` : 49 Mo** | L'encodeur de macOS le rend plus lourd (72 Mo). Avec **HandBrake** (gratuit) : preset « Web → Creator 1080p60 » ou « Fast 1080p30 », qualité RF 24–26 → cible 10–15 Mo. Le déposer dans `assets/web/carrousel-macabre.mp4` et ajouter `'carrousel-macabre.mp4':'carrousel-macabre.mp4'` à `WEB_IMG` dans `app.js` |
| 🟠 | PNG d'illustration de 1 à 1,5 Mo (`five-mike*`, `five-quincy*`, `2030-*`, `ship-*`, `rapac-*`) | Les exporter en WebP qualité 80 depuis Photoshop, puis remplacer les noms dans `PROJECTS` (`app.js`). L'outil intégré à macOS ne sait pas écrire de WebP, et en JPEG ces fichiers ne s'allégeaient pas |
| 🟡 | Typekit bloque l'affichage pendant le chargement | Sur fonts.adobe.com → ton projet web → « Font display » : choisir **swap** |
| ✍️ | Profil About : « Le monde brûle, et je dois faire un portfolio pour l'école. » | À toi de voir : ça peut sonner scolaire pour un client. Je n'ai pas réécrit ta présentation |
| ✍️ | Projet « Le Monde Tchoupiz v2 » sans image, Upcycling et Web avec un seul projet | Ajouter des captures du site et d'autres projets |

**Fichiers à ranger :** les originaux `assets/motion/ship-SHIPMENT-REEL-MOTION.mp4` (22,5 Mo) et `assets/motion/affiche-motion.mp4` (15,6 Mo) ne sont plus utilisés depuis la compression. Tu peux les supprimer si tu as tes sources ailleurs.

**Quand tu ajoutes un projet :**
- ajoute-le dans `PROJECTS` (`app.js`) ;
- ajoute-le dans la liste texte du `<main class="sr-only">` (`index.html`) ;
- crée sa vignette : `sips -s format jpeg -s formatOptions 72 -Z 360 assets/motion/NOM.png --out assets/thumbs/NOM.jpg`.

---

## 4. Mise en ligne

Cette copie n'est pas reliée à GitHub (git n'est pas installé sur le Mac). Deux options :
1. **Installer les outils de développement** (macOS les propose au premier `git` dans le Terminal). Je pourrai ensuite cloner le dépôt et pousser ces changements proprement.
2. **Interface web de GitHub** (« Add file → Upload files ») : attention, elle refuse les fichiers de plus de 25 Mo, comme `carrousel-macabre.mp4` (49 Mo). Il faut d'abord le compresser (voir plus haut), ou passer par l'option 1.

Fichiers à envoyer : `index.html`, `style.css`, `app.js`, `content.js`, `robots.txt`, `sitemap.xml`, et les dossiers `assets/thumbs/`, `assets/web/` et `assets/ui/` (qui contient le nouveau `bb-jeff.jpg`). Pense aussi à supprimer du dépôt les fichiers mis à la Corbeille.
