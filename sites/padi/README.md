# padi.derekjmoore.com

The fish-tank splash page for PADI applications, its own small site, separate from the
portfolio. Static files only.

- `public/treasure.html` is the page, at padi.derekjmoore.com/treasure
- `public/three.min.js` is three.js r149, which the page loads
- `public/_redirects` sends padi.derekjmoore.com/ to /treasure
- `wrangler.jsonc` names the Worker `padi-splash` and attaches padi.derekjmoore.com

To put it live, from this folder:

```
npx wrangler deploy
```

The first deploy creates the Worker and the padi.derekjmoore.com address (Cloudflare adds
the DNS record itself, since derekjmoore.com is on Cloudflare). Later deploys only update
the files. To try it first on your own computer: `npx wrangler dev`, then open
http://localhost:8787/treasure.
