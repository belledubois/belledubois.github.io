# belledubois.com

Belle Dubois's own site. [Eleventy](https://www.11ty.dev/) → static HTML, no
JavaScript except on /tableau/ and /draw/, one hand-written stylesheet.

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

## The custom domain — belledubois.com

**Live since 2026-12-11.** DNS at one.com (control panel, 2FA-gated):
`@` has four `A` records to GitHub Pages (`185.199.108–111.153`) and no `AAAA`;
`www` is a `CNAME` to `belledubois.github.io`. `MX`/`TXT` are one.com's mail
records — never touch them; the mailbox receives every verification code.

`src/CNAME` carries the domain into every deploy. Removing it, or the
passthrough in `eleventy.config.js`, silently drops the custom domain from
Pages on the next deploy. `belledubois.github.io` now redirects here, and
*Enforce HTTPS* is on (certificate auto-renewed by GitHub).

The trap that governed the switch, kept for any future domain move: **DNS
first, then the custom domain on GitHub.** The other order makes github.io
redirect to whatever the domain still serves. And remove the registrar's
`AAAA` records along with its `A` records, or IPv6 visitors keep the old page.
