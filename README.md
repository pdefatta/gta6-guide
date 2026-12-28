# GTA 6 pocket guide

An unofficial mobile companion guide for Grand Theft Auto VI. It starts as a new game. Tell it which chapter you're in, and the rest follows.

## What's in it

- **Now**: your next story mission, by title only. Tap for details, then for the steps. It also reminds you to save before big choices, lists what to finish before the chapter closes, and keeps track of your save slots.
- **Strangers**: checklists for encounters that lead to more, one-off moments, and secrets. You see a vague clue first, then a hint, then the full steps. Chains name the part you're on and keep later names hidden. **Surprise me** picks one near you.
- **Jobs**: how to run each kind of robbery cleanly, what pays in your chapter, and who buys it.
- **Finds**: the guns, cars and upgrades worth going for first, plus collectibles.
- **Progress**: counters for all 35 things that 100% asks for.
- **How to**: losing the police, buttons for PS5 or Xbox, stats, car icons and phone apps.

Names from later chapters stay hidden until you say you've reached them. **Show spoilers** is under Options, at the bottom of Now.

## Put it online

In the repository, open Settings, then Pages. Under Build and deployment, choose Deploy from a branch, then `main` and `/ (root)`. The address appears there after a minute or two.

## Put it on your phone

1. Open the site in Safari (iPhone) or Chrome (Android).
2. iPhone: tap Share, then Add to Home Screen. Android: open the menu, then Install app.
3. Open it from the new icon while online. After that it works offline.

Everything you tick stays on your device. Back it up or restore it under Options. On iPhone, add the guide to your Home Screen before you tick anything, because Safari's copy doesn't carry over to the icon.

## Already playing?

On Now, tap **Pick your chapter**. Choose where you are, tick what you've done, then tap **Go to Chapter**. Each item says whether it's still there or gone. Then open **Every mission in this chapter** and tap the one you're on.

## Change the guide

It is plain HTML, CSS and JavaScript with no build step. After changing any file, also change `VERSION` in `sw.js`, or phones will keep showing the old copy. If you add, move or rename a file, update the `FILES` list in `sw.js` too.

- `index.html` and `css/guide.css`: layout and styles
- `js/`: `app.js` pages, `art.js` drawings, `install.js` offline support
- `data/`: `story.js` chapters and the 100% list, `missions.js` story missions, steps and save reminders, `strangers.js` encounters and secrets, `finds.js` guns, cars and upgrades, `jobs.js` robberies and payouts, `howto.js` buttons, heat and sources
- `icons/`: Home Screen icons

Each entry has an `id` that saved ticks depend on. Change the words freely, but keep the `id`.

Keep `index.html`, `sw.js` and `manifest.webmanifest` in the top folder. Please don't commit official game art, because the repository may be public.

## Credits

Sources are listed under Options in the guide. Guides disagree on some places and cutoffs, so the wording says so where it matters. This is a fan project. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive, who own Grand Theft Auto VI. The icon and drawings are original.
