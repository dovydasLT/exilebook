# Exilebook

A build planner for Path of Exile 2 (1.0.0) with an overlay that follows your character: what to take next, what is done, what was left behind.

- Reads only the game's own log file, `Client.txt`. It never touches the game, its memory or its input, and needs no account.
- Tracks level, zones, quest points and every passive taken or refunded.
- Judges gear from the text the game copies when you press Ctrl+C on an item: better or worse than what you wear, and what to replace first.
- Writes a campaign loot filter for the build you follow.
- Notices when a zone is too hard (repeated deaths, too low a level) and says what to fix.
- Several builds per class to pick from by playstyle, with sources. None of them has been tested in game by this project.
- Lithuanian and English.

## Use

    npm install
    npm start          # run from source
    npm test
    npm run exe        # dist/Exilebook-portable.exe and dist/Exilebook-Setup.exe

The game must run in Windowed Fullscreen for the overlay to be visible.

## After a game patch

    npm run data && npm run art && npm run skills && npm run world && npm run builds

Builds are written in `builds/src/*.mjs`; `npm run builds` works out the passive route and checks every gem, support and passive against the game data.

## Data

Game data and pictures © Grinding Gear Games, taken from the official passive tree export, Path of Building (PoE2) and RePoE. This product isn't affiliated with or endorsed by Grinding Gear Games in any way.
