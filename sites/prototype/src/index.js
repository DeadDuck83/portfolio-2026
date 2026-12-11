// prototype.derekjmoore.com: one address for Derek's prototypes, each at its own path
// (prototype.derekjmoore.com/padi/ ...). Each prototype stays its own Worker; this one passes
// /<name>/... on to it through a service binding, with the /<name> prefix taken off.
// To add a prototype: a line here, and a matching entry under "services" in wrangler.jsonc.
const PROTOTYPES = {
  padi: 'PADI', // the PADI Partner Portal (Worker padi-prototype)
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const [, name, ...rest] = url.pathname.split('/');
    if (!Object.hasOwn(PROTOTYPES, name)) return Response.redirect('https://derekjmoore.com/', 302);
    // the prototypes link their files relatively (assets/…), so they need the trailing slash
    if (rest.length === 0) return Response.redirect(`${url.origin}/${name}/${url.search}`, 301);

    const inner = new URL(url);
    inner.pathname = '/' + rest.join('/');
    const res = await env[PROTOTYPES[name]].fetch(new Request(inner, request));

    // a redirect from the prototype (/index.html → /, say) points at its own root: put the prefix back
    const loc = res.headers.get('Location');
    if (!loc) return res;
    const to = new URL(loc, inner);
    if (to.host !== url.host) return res;
    const out = new Response(res.body, res);
    out.headers.set('Location', `/${name}${to.pathname}${to.search}`);
    return out;
  },
};
