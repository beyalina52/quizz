# Mini-jeux

Sept petits jeux qui tournent directement dans le navigateur, sans installation.

| Jeu | Dossier | En bref |
|---|---|---|
| Simulateur de booking | `booking/` | Booker des produits financiers fictifs (obligations, dépôt à terme, swap, Athéna, Phoenix, Digitale), note sur 20 |
| Trader d'un mois | `trader/` | 25 jours de bourse avec news, frais, dividendes et rumeurs |
| Conseillère bancaire | `banque/` | Accorder ou refuser des crédits (taux d'endettement, reste à vivre) |
| L'Arène des Lanternes | `arene/` | Duel 1 contre 1 en ligne façon arène de combat : 2 champions, sbires, tourelles, sorts, boutique |
| Quiz entre potes | `quiz/` | Culture générale à plusieurs, en direct, avec un code de partie |
| Entraîneur d'échecs | `echecs/` | Exercices tactiques et parties contre un robot |
| Ramen Hoshi | `ramen/` | Jeu de gestion de restaurant |

## Technique

- HTML, CSS et JavaScript, sans framework.
- Le quiz et l'arène relient les navigateurs en pair-à-pair (WebRTC) avec [PeerJS](https://peerjs.com/) : dans l'arène, l'ordinateur de l'hôte fait tourner la partie et envoie l'état du jeu à l'autre joueur 20 fois par seconde.
- L'entraîneur d'échecs utilise [chess.js](https://github.com/jhlywa/chess.js) pour les règles et un petit moteur minimax avec élagage alpha-bêta pour le robot.

Les entreprises et produits financiers sont inventés.
