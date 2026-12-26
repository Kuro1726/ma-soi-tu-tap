# Wolf Hour · Werewolf for one room and many phones

**English** · [Tiếng Việt](README.vi.md)

A browser game that replaces both the deck of cards and the narrator. Everyone opens a link on their own phone, the app deals the roles, calls the night, runs the vote and counts the result.

**[Play it live](https://wolf-hour.anhtupham17-work.workers.dev)** · **[Landing page and trailer](https://wolf-hour.anhtupham17-work.workers.dev/gioi-thieu)** (Vietnamese UI, no install, no account). Alone? Create a room and tap "Thêm người máy" to add bots.

<p align="center"><img src="docs/gameplay.webp" width="300" alt="Gameplay: a player lies in chat, tells the truth and is not believed, then takes revenge by stacking seven votes"></p>

## Three modes

| One Night | Many Nights | Execution |
|:---:|:---:|:---:|
| <img src="landing/anh/on.webp" width="220" alt="One Night: the Robber swaps cards at night and finds out they are now a Werewolf"> | <img src="landing/anh/nd.webp" width="220" alt="Many Nights: day discussion"> | <img src="landing/anh/hq.webp" width="220" alt="Execution: a card table with vote counters"> |
| 3-10 players, 10 min | 6-15 players, 25 min | 5-9 players, 25 min |
| Roles get swapped while you sleep | Classic nights and hangings | A card game: seven votes kill |

<p align="center"><img src="docs/cards.webp" width="760" alt="Eight of the card illustrations"></p>

## Engineering notes

- **The server keeps every secret.** Each phone receives only what its player may see, so opening dev tools does not reveal a role. The tests try to break this thousands of times per run.
- **Timing gives nothing away.** One Night calls take a fixed time even when the role is in the middle of the table. Many Nights adds a random delay when someone finishes early.
- **Voice for remote players.** Audio goes straight between browsers over WebRTC. The server decides who may be heard by whom, so nights are silent and the dead can only talk to the dead.
- **One rules core, three hosts.** The rules are plain functions over JSON state with no knowledge of the network. The same files run in local Node, on Cloudflare and inside the tests.
- **Phones drop out.** Each room is a Cloudflare Durable Object that saves its state. Players can reload and return to the same seat, and a match survives a server restart.
- **No runtime dependencies.** Vanilla JavaScript, WebSocket, CSS animation, and a hand-written QR code generator.
- **Assets made from code.** The card art is drawn by scripts, and the background music is synthesised from original melodies. The trailer uses a [public domain recording](https://commons.wikimedia.org/wiki/File:Musopen_-_In_the_Hall_Of_The_Mountain_King.ogg) of Grieg by the Musopen Symphony Orchestra.

## Tests

`npm test` simulates full matches and checks the rules, the secrets and the network code.

| What | Per run |
|---|---|
| One Night matches, with players dropping mid-night | 6,000 |
| One Night matches with the Daybreak roles | 6,000 |
| Execution matches played by bots | 25,500 |
| Many Nights matches in a full room | 900 |
| Restarts, one after every step of 180 matches | about 16,000 |
| Malformed messages sent to the server logic | about 220,000 |

## Run it

Needs Node 22 or newer. Nothing to install.

```
cd game
npm start
```

Open http://localhost:8095. Run the tests with `npm test`.

## Where to look

| Path | What it is |
|---|---|
| [`game/phong.mjs`](game/phong.mjs) | Room, chat and the One Night mode |
| [`game/phong-nd.mjs`](game/phong-nd.mjs) | Many Nights: rules and flow |
| [`game/hanhquyet.mjs`](game/hanhquyet.mjs) | Execution: card rules |
| [`game/worker.js`](game/worker.js) | Cloudflare Worker and Durable Object |
| [`game/public/`](game/public) | The client |
| [`game/cong.mjs`](game/cong.mjs) | Who may connect: rate-limit key and which connection gives way when a room is full |
| [`game/test/`](game/test) | Tests and match simulations |

Code comments and design notes are in Vietnamese.

## How it was made

Game design, rules decisions, art direction and playtesting by Phạm Anh Tú. The code was written with Claude Code, an AI coding tool.

## Rights

A non-commercial project made for friends, not affiliated with Bézier Games or Ludos Games. Game names and rules belong to their owners. No open-source licence is granted: feel free to read the code, please ask before reusing it.
