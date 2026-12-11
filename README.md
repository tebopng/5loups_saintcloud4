# 5LOUPS – Site de l'équipe

Site de **5LOUPS**, équipe de volley loisir compétition du Saint-Cloud Paris Stade Français (poule Loisir Bronze B, Hauts-de-Seine).

Pensé d'abord pour le téléphone : une seule colonne, menu « burger » jusqu'à 1 100 px de large.

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil : prochain match et compte à rebours, top 5 du classement, 4 joueurs, événement à venir, réseaux |
| `la-meute.html` | Photo d'équipe, chiffres, présentation, gymnases, valeurs |
| `effectif.html` | Joueurs rangés par poste, terrain « Qui joue où ? » |
| `matchs.html` | Prochain match, semaine d'entraînements, onglets Calendrier / Classement / Événements |
| `recaps.html` | Un récap par match joué |
| `galerie.html` | Albums photos |
| `portraits.html` | Une fiche par joueur |
| `rejoindre.html` | Comment demander un essai, créneaux, questions |
| `contact.html` | WhatsApp, téléphone, Instagram, Twitch, gymnase, FAQ, mentions légales |

## Ce qui se modifie où

| Je veux… | Fichier |
|---|---|
| Ajouter un score, changer une date de match | `js/donnees.js` → `CALENDRIER` |
| Mettre à jour le classement | `js/donnees.js` → `CLASSEMENT` |
| Ajouter un événement | `js/donnees.js` → `EVENEMENTS` |
| Ajouter la photo d'un joueur | déposer le fichier dans `images/joueurs/` (voir ci-dessous) |
| Écrire un récap | `recaps.html` (modèle en commentaire en haut de la liste) |
| Ajouter un album photo | `galerie.html` (modèle en commentaire) |
| Remplir un portrait | `portraits.html` : remplacer `<dd class="a-venir">À venir</dd>` par `<dd>la réponse</dd>` |

### Photos des joueurs

Aucune ligne de code à toucher : il suffit de déposer la photo **avec exactement ce nom** dans `images/joueurs/`. Tant qu'elle n'y est pas, une silhouette s'affiche.

| Joueur | Fichier | Joueur | Fichier |
|---|---|---|---|
| Quentin | `quentin.jpg` ✅ | Octave | `octave.jpg` ✅ |
| Nicolas P. | `nicolas-p.jpg` ✅ | Guilhem | `guilhem.jpg` |
| Marion | `marion.jpg` | Nicolas F. | `nicolas-f.jpg` |
| Victor | `victor.jpg` | Audrey | `audrey.jpg` |
| Antoine | `antoine.jpg` | Silvia | `silvia.jpg` |
| Zoé | `zoe.jpg` | Nathan | `nathan.jpg` |
| Nicolas D. | `nicolas-d.jpg` | | |

Règles : **minuscules**, extension **`.jpg`** (pas `.JPG`, `.jpeg` ni `.heic`), photo **carrée** de préférence, 700 px de large suffisent (squoosh.app pour réduire).

### Pièges dans `donnees.js`

- Garder la virgule après chaque `}`.
- Dates en `AAAA-MM-JJ`, heures en `HH:MM` (vide = 20 h 30).
- Score avec un tiret, sets des 5LOUPS d'abord : `"3-1"`.

## Mise en ligne (GitHub Pages)

**Settings > Pages** → **Deploy from a branch** → `main` / `(root)` → **Save**. Après chaque modification, attendre 1 à 2 minutes puis recharger avec Ctrl + F5.
