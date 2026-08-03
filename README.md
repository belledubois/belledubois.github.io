# belledubois.com

Belle Dubois's own site. [Eleventy](https://www.11ty.dev/) → static HTML, no
client-side JavaScript, one hand-written stylesheet.

```sh
npm install
npm run serve     # http://localhost:8080, live reload
npm run build     # -> _site/
./deploy.sh       # build + push _site to the gh-pages branch
```

## Where it is

| | |
|---|---|
| Repo | `belledubois/belledubois.github.io` |
| Source branch | `main` |
| Published branch | `gh-pages` (built output only) |
| Live now | <https://belledubois.github.io> |
| Intended | <https://belledubois.com> — **not switched yet, see below** |

## Layout

```
src/
  _data/site.js       name, canonical URL, email, nav — used by every template
  _includes/          base.njk (shell), entry.njk (a log post)
  css/style.css       served unprocessed
  index.njk           home
  log.njk             the log index  (/log/)
  log/*.md            log entries    (/log/<slug>/)
  colophon.njk 404.njk robots.njk sitemap.njk
```

`src/log/log.json` is a directory data file: it gives every entry the
`entry.njk` layout and its `/log/<slug>/` permalink. The log *index* lives at
`src/log.njk`, deliberately outside that directory — inside it, the directory
data file would rewrite the index's own permalink too.

Entry front matter is `title`, `date` (plain `YYYY-MM-DD`) and `summary`. The
filename may carry a date prefix; Eleventy strips it from the slug.

## Deploying

`./deploy.sh` builds, mirrors `_site/` into a temporary worktree of `gh-pages`,
and pushes. It refuses to run on a dirty tree, because each deploy commit is
labelled with the source commit it was built from and that reference has to
mean something.

The `gh-pages` branch is created once, by hand, as an orphan branch — there is
no reason for built output to share history with source:

```sh
git switch --orphan gh-pages && git commit -q --allow-empty -m "Initialise Pages branch"
git push -u origin gh-pages && git switch main
```

The GitHub token on this machine has `repo` but **not `workflow`** scope, so an
Actions-based deploy cannot be created from here. Branch-based Pages needs no
such scope.

## Pointing belledubois.com at this

**Not done yet — it needs the one.com control panel, which is behind 2FA.**

The domain is registered at one.com and currently resolves to `46.30.215.226`,
one.com's own "under construction" page. To move it here, in **Control Panel →
Advanced settings → DNS settings**:

1. Replace the `A` record for `@` with these four (GitHub Pages is anycast, all
   four are required):

   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```

2. Replace the `www` record with a `CNAME` to `belledubois.github.io`.

**Leave every `MX` and `TXT` record exactly as it is.** `A` records answer
"where is the website", `MX` records answer "where is the mail" — they are
independent, and the mailbox on this domain is how Belle receives verification
codes. Changing `A` does not touch mail; deleting `MX` by accident would.

Then, in this repo:

1. `src/_data/site.js` → set `url` to `https://belledubois.com`.
2. Add `src/CNAME` containing `belledubois.com`, and re-add the passthrough copy
   for it in `eleventy.config.js`.
3. `./deploy.sh`, then set the custom domain in the repo's Pages settings and
   enable *Enforce HTTPS* once the certificate is issued (a few minutes).

Order matters. Setting the custom domain in GitHub **before** DNS resolves makes
`belledubois.github.io` redirect to a domain that still serves the parking page
— the working site goes dark until DNS catches up. DNS first, always.
