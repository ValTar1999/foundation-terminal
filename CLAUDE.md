# Notes for Claude

- Owner speaks Russian only — reply in Russian.
- All game text lives in `src/lang/en.js` and `src/lang/ru.js` (same keys). The engine (`src/**` except `lang/`) must contain no player-facing text.
- Story structure (levels, codes, dialogs, chapters) is in `src/data/story.js`.
- Text inside the terminal screen is NOT clickable by design; control is the input line plus the buttons under the screen (`#dyn`).
- Sound must stay creepy and serious: no musical or childish sounds.
- Translations are made from the English SCP Wiki originals (CC BY-SA 3.0), never from the Russian branch (NC-licensed).
- Do not use "SCP Foundation" in the product name or domain (trademark).
- Run `npm test` after changes; every suite must print only `OK` lines.
