# Sprint Quest

Sprint Quest est une application web pour apprendre Scrum et l’agilité en jouant. L’apprenant rejoint l’équipe fictive StudyBuddy et fait avancer un vrai projet façon Jira : chaque situation est un ticket à faire passer en « Terminé ».

Projet du module Méthodes Agiles, Bachelor 3, ECE Lyon 2026-2027 (The Learning Innovation Challenge).

Équipe : Mouad, Younes et Salah.

- Jouer en ligne : https://mhadine3.github.io/sprint-quest/
- Code source : https://github.com/Mhadine3/sprint-quest

## Notice de lancement

### Jouer en ligne
Ouvrir https://mhadine3.github.io/sprint-quest/ . Aucun compte n’est nécessaire.

### Jouer en local, sans installation
1. Télécharger ou décompresser le dossier.
2. Double-cliquer sur `index.html`. Le jeu s’ouvre dans le navigateur (Chrome, Edge, Firefox ou Safari récents).

La progression est enregistrée dans le navigateur (localStorage). Pour la transférer sur une autre machine : Profil, puis Sauvegarde, puis Exporter, et Importer sur l’autre machine.

### Premier lancement
1. Saisir un pseudo et choisir un profil (Étudiant·e, Product Owner, Scrum Master, Developer, Curieux·se).
2. Répondre au diagnostic de 6 questions, ou le passer.
3. Suivre le parcours proposé sur l’accueil : lire la fiche de cours, puis jouer le sprint de chaque epic.

### Commandes clavier
- Sprint : touches 1 à 4 pour répondre, H pour l’indice, Entrée pour passer au ticket suivant.
- Atelier tri : 1 (Scrum Guide) ou 2 (pratique complémentaire), flèches pour naviguer, Entrée pour valider.
- Échap ferme une fenêtre ou la fiche d’un ticket.

### Démo jury
Profil, puis Démo jury, puis Lancer la démo : charge un profil fictif avancé (niveaux, badges, certificats, rapports remplis). « Quitter la démo » restaure la vraie progression.

## Fonctionnalités

| Module | Contenu |
|---|---|
| Accueil | Niveau, XP, statistiques, parcours personnalisé selon le profil et le diagnostic |
| Cours | 6 fiches : l’essentiel en 5 points, le piège classique, un exemple StudyBuddy, les sources |
| Tableau et Backlog | 47 tickets en 6 epics, board façon Jira (À faire, En cours, À revoir, Terminé), filtres, recherche, fiche ticket |
| Sprints | Situations à choix, conséquences sur 3 jauges (valeur client, moral, qualité), chrono, combo, indices, correction expliquée et sourcée, burndown en direct, Sprint Review |
| Labo | Atelier tri « Scrum Guide ou pratique complémentaire ? » (15 notions tirées parmi 30), 2 enquêtes sur des Sprints ratés, défi du jour, sprint aléatoire, révision des tickets à revoir |
| Rapports | Indicateurs, vélocité, burndown du dernier sprint, progression et conseils par epic |
| Certificats | Un certificat par epic terminée et un certificat final, imprimables en PDF |
| Profil | 7 niveaux, 15 badges, mode zen (sans chrono), effets sonores, export et import, démo jury |

Le jeu fonctionne hors ligne une fois chargé sur GitHub Pages (service worker), au clavier, en thème clair ou sombre, sur ordinateur et sur téléphone.

## Déployer sur GitHub Pages

### Méthode simple (sans ligne de commande)
1. Sur GitHub, créer un dépôt public, par exemple `sprint-quest`.
2. Cliquer sur « uploading an existing file » et glisser tout le contenu de ce dossier (pas le dossier lui-même) : `index.html`, `css/`, `js/`, `sw.js`, etc. Valider avec « Commit changes ».
3. Aller dans Settings, puis Pages. Dans « Build and deployment », choisir Source : « Deploy from a branch », branche `main`, dossier `/ (root)`, puis Save.
4. Après une à deux minutes, le site est en ligne à l’adresse `https://<votre-pseudo>.github.io/sprint-quest/`.

### Méthode avec Git et GitHub Actions
```bash
cd sprint-quest
git init
git add .
git commit -m "Sprint Quest V3"
git branch -M main
git remote add origin https://github.com/<votre-pseudo>/sprint-quest.git
git push -u origin main
```
Puis Settings, Pages, Source : « GitHub Actions ». Le workflow `.github/workflows/pages.yml` vérifie la syntaxe JavaScript et redéploie le site à chaque push sur `main`.

### Mettre à jour
Modifier les fichiers, puis changer la valeur `VERSION` en haut de `sw.js` pour que les navigateurs récupèrent la nouvelle version au lieu de celle en cache.

## Structure

```
index.html              page d’entrée
css/app.css             styles (thème clair et sombre)
js/data.js              contenus : tickets, cours, atelier tri, enquêtes, sources
js/app.js               moteur du jeu
sw.js                   cache hors ligne
manifest.webmanifest    installation comme application
icon.svg                icône
404.html                page introuvable
.nojekyll               désactive Jekyll sur GitHub Pages
.github/workflows/      déploiement automatique (optionnel)
CHANGELOG.md            évolutions V1, V2, V3
versions/               copies des versions V1 et V2
```

Les contenus pédagogiques sont tous dans `js/data.js` : on peut corriger une question ou en ajouter une sans toucher au moteur.

## Sources pédagogiques

- Manifeste pour le développement Agile de logiciels (FR) : https://agilemanifesto.org/iso/fr/manifesto.html
- Les 12 principes du Manifeste Agile (FR) : https://agilemanifesto.org/iso/fr/principles.html
- The Scrum Guide 2020, K. Schwaber et J. Sutherland : https://scrumguides.org/scrum-guide.html
- The Kanban Guide : https://kanbanguides.org/
- Agile Alliance, Agile Glossary : https://agilealliance.org/agile101/agile-glossary/
- Agile Business Consortium (DSDM), priorisation MoSCoW : https://www.agilebusiness.org/
- B. Tuckman (1965), Developmental sequence in small groups : https://doi.org/10.1037/h0022100

Les contenus marqués « Pratique complémentaire » (user stories, story points, Planning Poker, vélocité, MoSCoW, Kanban, Tuckman, Niko-Niko) ne font pas partie du Scrum Guide. Les questions, situations, personnages et entreprises sont originaux et fictifs.

## Technologies

HTML, CSS et JavaScript sans framework ni dépendance. Police Plus Jakarta Sans (Google Fonts), avec repli sur la police système hors connexion.
