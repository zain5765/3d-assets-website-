# Private catalog packs

Paid source files live here, not in `public/`. Next.js does not serve this folder as static URLs.

Layout:

```
private/catalog/<product-slug>/<file>
```

After a verified Polar / Stripe / demo purchase, `/api/download` streams the requested format.

Do not commit the binaries (they exceed GitHub’s file limit). Keep them on the machine that runs the shop, or upload them to private object storage before production.
