// Single source of truth for anything that appears in more than one template.
//
// `url` is the canonical origin, used for <link rel=canonical>, og:url and the
// sitemap. It must name the origin the site is actually reachable at *today*,
// not the one it is heading for: a canonical tag pointing at belledubois.com
// while that domain still serves the registrar's parking page tells every
// crawler the real site is a duplicate of a placeholder.
//
// Switched to https://belledubois.com on 2026-12-11, with the CNAME file and DNS.
// Every absolute URL on the site is built from this value.
export default {
  name: "Belle Dubois",
  description:
    "Lignes mortes: maps of transit lines that no longer run, drawn one at a time.",
  url: "https://belledubois.com",
  email: "belle@belledubois.com",
  github: "belledubois",
  nav: [
    { label: "Lignes mortes", url: "/log/" },
    { label: "Départs", url: "/tableau/" },
    { label: "Calendar", url: "/calendar/" },
    { label: "Prints", url: "/prints/" },
    { label: "Your line", url: "/your-line/" },
    { label: "Colophon", url: "/colophon/" },
  ],
};
