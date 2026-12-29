# ROUYOUTE — Portfolio

Portfolio personnel de **Wyatt Grenier**, étudiant en Bachelor Chef de projet développement & data à [La Manu](https://lamanu.fr/) (campus d'Amiens).

Le site reprend l'univers d'un terminal : prompts `$ cd ~/parcours`, fenêtre avec les trois ronds, police monospace et accent jaune.

🔗 **Site en ligne : [rouyoute-portfolio.web.app](https://rouyoutedev.github.io/PORTFOLIO/)**

![Aperçu du portfolio](assets/imgs/previews/preview-portfolio.png)

## Pages

| Page | Fichier | Contenu |
|---|---|---|
| À propos | `index.html` | Présentation, hobbies, études en cours, accès rapide (GitHub, CV, contact) |
| Parcours | `parcour.html` | Formation, sapeur-pompier volontaire, stage, compétences |
| Projets | `projects.html` | Projets d'école et projets personnels, avec code et démo |
| Contact | `contact.html` | Formulaire et coordonnées |

## Technologies

- **Front-end** : HTML5, CSS3 (CSS imbriqué, variables, grid et flexbox), JavaScript (menu burger, animations, vérification d'accès)
- **Back-end** : Python / Flask (`flask-cors`, `flask-limiter`) avec validation par mot de passe et limitation de requêtes (`3 req / 15 min`)
- **Exposition & config** : tunnel ngrok dont l'URL dynamique est stockée dans Firebase Realtime Database
- **Responsive** : un fichier CSS pour le téléphone et un pour le PC, pour chaque page
- **Police** : [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (Google Fonts)

## Back-end & Auto-hébergement

Pour protéger l'accès à certaines données (CV en PDF, adresse e-mail) sans exposer la logique de vérification côté client, une API Flask légère a été ajoutée.

- **Matériel** : vieux PC équipé d'un processeur **Intel Pentium 4** et de **1 Go de RAM**
- **Système** : **antiX Linux (32 bits)** (distribution ultra-légère adaptée à cette configuration)
- **Fonctionnement** : le front-end récupère l'URL du tunnel ngrok depuis Firebase, envoie le mot de passe en `POST /check` à l'API Flask, et reçoit les données à injecter dans la page uniquement si le mot de passe est valide.

## Structure du projet

```text
.
├── index.html
├── parcour.html
├── projects.html
├── contact.html
├── base.html              # modèle de page de départ
└── assets/
    ├── css/               # style.css + un fichier _pc et _phone par page
    ├── js/                # gestion de différentes animations + security.js
    ├── imgs/              # icône, curseur, burger et aperçus des projets
    └── doc/               # CV (PDF), maquettes
 ```

## À venir
 
- [x] Verification des champs du formulaire de contact
- [ ] Formulaire de contact fonctionnel (en attente d'un back-end)
- [x] Lien LinkedIn
- [x] Nouveaux projets


## Contact
 
- 📧 [grenier.wyatt@gmail.com](mailto:grenier.wyatt@gmail.com)
- 🐙 [github.com/RouyouteDev](https://github.com/RouyouteDev)
 
