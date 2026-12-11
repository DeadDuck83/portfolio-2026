# prototype.derekjmoore.com

One address for Derek's prototypes, each at its own path. A small Worker named `prototypes`
receives every request to prototype.derekjmoore.com, takes the first part of the path off,
and passes the rest to that prototype's own Worker through a service binding.

| Address | Worker | Project |
|---|---|---|
| prototype.derekjmoore.com/padi/ | `padi-prototype` | the PADI Partner Portal (its own repo, `padi-prototype`) |

- `/padi` redirects to `/padi/`, since the prototypes link their files relatively.
- Any other path (including `/`) redirects to derekjmoore.com.
- Each prototype keeps its own workers.dev address as well.

To add a prototype: deploy it as its own Worker first, then add a line to `PROTOTYPES` in
`src/index.js` and a matching entry under `services` in `wrangler.jsonc`, and deploy this
folder:

```
npx wrangler deploy
```

The prototype must link its own files relatively (`assets/app.css`, not `/assets/app.css`),
because it is served one folder down.
