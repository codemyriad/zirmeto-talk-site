# cassini.talk website

This repository is the source for the public website. It moved here from
`codemyriad/gocassini` (PR #437) with its history. Edit its Astro pages and
components here, review the pull request, and build with:

```sh
npm ci
npm run dev
npm run lint
npm run build
```

CI validates every pull request and keeps the generated `dist/` as a review
artifact. Each merge to `main` deploys: once the build passes, CI starts the
deploy workflow in the private infrastructure repository, which holds the
hosting credentials, publishes the site and checks the app downloads still
work. This repository only holds the token that starts that workflow.

The website build owns its generated pages, including `/download/` and
`/privacy/`. App release pipelines manage the files under `/download/<platform>/`
and the platform policies under `/privacy/<platform>/` independently. Do not put
those files in `public/`: the deployment checks reject them. The download page shows one release per platform.
Update `latest` in `src/lib/release-metadata.mjs` after mirroring the newest
public release with a complete installer set. Verify every download against
its upstream SHA-256 before merging. Linux package choices share one version.
Existing stable aliases, appcasts and update feeds remain independent.

The host serves ordinary files and directory indexes from object storage.
Astro's generated `index.html` files provide page routes. Static Assets-specific
`_headers` and `_redirects` files are unsupported; discuss routing or HTTP header
changes with the administrators.
