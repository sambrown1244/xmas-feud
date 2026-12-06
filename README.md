# Christmas Family Feud

Family Feud for the TV, with phones as buzzers.

- **TV:** open `index.html` (the site's main page) on the laptop hooked to the TV.
- **Phones:** scan the QR code on the Players screen, or open `play.html` and type the 4-letter code.

The TV is the referee: it picks who buzzed first, checks typed answers against the board
(typos, plurals and "also counts" answers are accepted), flips tiles and keeps score.
Live buzzes go through a free Firebase Realtime Database set in `config.js`.
