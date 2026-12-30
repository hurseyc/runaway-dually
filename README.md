# Runaway Dually

A phone-first 3D browser game. A truck loses a wheel and you steer it down a mountain highway.

**Play:** https://hurseyc.github.io/runaway-dually/

- `index.html` is the finished game, and what the site serves. Don't edit it by hand.
- `source/` holds the parts. `python3 source/build.py` patches `orig.html` with the `.js` blocks and writes `index.html`.
- `test/` holds Playwright scripts. Run `npm install` in there first, then `node live.mjs` for a full play-through.
- Older versions are in the commit history, back to the original game.

Saves live in the player's browser under the key `runaway-dually-1`. Keep that format loadable.
