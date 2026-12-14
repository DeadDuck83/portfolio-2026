# padi.derekjmoore.com

The fish-tank splash page for PADI applications, its own small site, separate from the
portfolio. Static files only.

- `public/treasure.html` is the page, at padi.derekjmoore.com/treasure
- `public/toys.json` is the five animal models (quantised positions, colours and indices). The page asks for it once three.js is in; animals that land after the tank shows drop in from the sky
- `public/three.min.js` is three.js r149, which the page loads. Don't swap in a newer build
  without the migration work: r154 renamed the shader chunk the page's shaders include,
  and from r155 tone mapping no longer applies inside the render target the page draws to
- `public/favicon.svg` is the page's icon, a blue globe with a D. `favicon.ico` (16, 32 and 48 px)
  and `apple-touch-icon.png` (180 px, on its own blue square) are made from it, for Safari, Google,
  link previews and iPhones. Change the SVG, then remake both
- `public/og-image.jpg` is the 1200×630 picture a shared link shows (LinkedIn, Slack, iMessage,
  email): a real capture of the tank at 2×, with the button and hints hidden, chosen from several
  loads so no animal covers the name. The card's tags are at the top of `treasure.html`. After
  changing them, LinkedIn's Post Inspector (linkedin.com/post-inspector) refreshes its copy
- `public/ocean.riv` is the circling-shark ocean behind the chest's links: the signed build from `rive-ocean` (rebuild there with `rive . --publish`, then copy `build/rive-ocean.riv` here). The page loads the Rive runtime for it, `@rive-app/webgl2@2.59.0`, when someone goes for the chest. Its files (and `ocean.riv`) are prefetched into the cache a few seconds after the tank shows, unless Data Saver is on
- `public/_redirects` sends padi.derekjmoore.com/ to /treasure
- Analytics: the page loads LogRocket's script and records into the portfolio's LogRocket
  project, only on derekjmoore.com addresses (so `wrangler dev` never records).
  `?analytics=off` turns it off for that browser on this site. See
  `docs/analytics-events.md` at the repo root
- `wrangler.jsonc` names the Worker `padi-splash` and attaches padi.derekjmoore.com

To put it live, from this folder:

```
npx wrangler deploy
```

The first deploy creates the Worker and the padi.derekjmoore.com address (Cloudflare adds
the DNS record itself, since derekjmoore.com is on Cloudflare). Later deploys only update
the files. To try it first on your own computer: `npx wrangler dev`, then open
http://localhost:8787/treasure.
