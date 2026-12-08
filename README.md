# PSL Auction Room

A self-contained, browser-based mock auction. Open `index.html` in a modern browser to play solo; no build step or install is needed.

## Private rooms

To invite players on other devices, host this `outputs` folder at a public HTTPS address. Room connections use PeerJS for signaling, so everyone needs an internet connection and the host must keep the page open. Share the room code or the generated link. If opened directly as a local file, solo play still works, but the invite link cannot be shared across devices.

## Auction rules

- 51 crore purse per franchise
- Squads have 15–20 players, with no more than 8 overseas players
- Pakistan players count as local; all other represented countries count as overseas
- 300 player names across batters, wicketkeepers, all-rounders and bowlers
- Players are selected to be under 40; India is excluded
- Base prices: Platinum 4.5 cr, Diamond 2 cr, Gold 1 cr, Emerging 0.6 cr
- 10-second opening window; after each bid the lot closes after 5 seconds without a raise
- AI teams respond in turn and limit their bids to protect minimum-squad budgets
- Mock scout ratings and simulated sale prices are gameplay values

The eight franchise names follow the current PSL team list, including Hyderabad Kingsmen and Rawalpindiz.
