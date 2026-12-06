# Farm Together 2: Fish Farm Planner

Static page. A filterable, sortable, searchable table of all 47 fish (CONFIRMED by a full parse of the source file, not a sample: `parse.py` reads the single HTML file in full and regex-matches every `<article id="item-...">` card, finding 47, matching the source page's own "All 47 Fish" title and its 47-each label counts for Fish Family, Time to Mature, Farm Level, Cost per Tile, Base Harvest, Resource and Requires): name, fish family, time to mature (also parsed to minutes), farm level unlock, cost per tile, base harvest (coins and XP), resource yielded, and unlock requirements. A "Planner" view picks a farm level and lists every fish that can be stocked, sorted by a toggle between coins per tile cost and coins per minute.

## Data

Parsed from `../source.html` (bloxodes.com, "All 47 Fish, Unlocks and Resources in Farm Together 2", https://bloxodes.com/wiki/farm-together-2/fish, fetched 2026-12-06) via `../parse.py` into `../parsed.json`, then embedded in `data.js`.

No anomalies: all 47 cards carry all 7 labels (Fish Family, Time to Mature, Farm Level, Cost per Tile, Base Harvest, Resource, Requires), matching the source page's own stated counts. There is no sell price field in the source; none is invented here.

Two derived columns, labelled as derived in the data and the footer, are computed only from the source's own numbers: `coinsPerCostDerived` (base harvest coins / cost per tile) and `coinsPerMinuteDerived` (base harvest coins / time-to-mature minutes).

## Files

- `index.html` — the page (two views: All fish, Planner)
- `data.js` — the 47 fish's data (also usable from Node via `module.exports`)
- `test.js` — known-answer tests, run with `node test.js`

## Caveat

Single source. Verify in game.
