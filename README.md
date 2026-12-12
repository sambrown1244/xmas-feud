# Christmas Family Feud

Family Feud for the TV, with phones as buzzers.

- **TV:** open `index.html` (the site's main page) on the laptop hooked to the TV.
- **Phones:** scan the QR code on the Players screen, or open `play.html` and type the 4-letter code.

The TV is the referee: it picks who buzzed first, checks typed answers against the board
(typos, plurals and "also counts" answers are accepted), flips tiles and keeps score.
Live buzzes go through a free Firebase Realtime Database set in `config.js`.

**Fast Money, hosted like the show:** on the TV's Fast Money tab, scan the host code with your phone
(or open `remote.html`). Set up a player, read question 1, tap Start Clock. Your phone's mic listens
the whole time: tap **Next** right after each answer, **Pass** to come back to one. Player 1 gets
20 seconds, player 2 gets 25, and a repeated answer buzzes. Afterwards your phone lists what it heard
(fix any mic mistakes there), then **Show answer** and **Show points** reveal each one on the TV.


## The Series (series.html)

Head-to-head night between two teams, one point per game. Open `series.html` on the TV.
Name the teams at the top, type each game's matchup, hit **Play**, and tap the winner.
Built in: Jeopardy, Immaculate Grid (tic-tac-toe style, host judges), Name That Tune.
Fast Money opens the Feud board in head-to-head mode (no duplicate rule, same clock).
Link games (Krillion, Kabloom) open in a new tab. Edit tab: games, Jeopardy clues, grid, songs.

- Players buzz with `buzz.html` (Phones tab QR), or on the keyboard: **A** left, **L** right.
- Host runs it from `shost.html` on a phone: sees answers and song titles, judges, gives points.
