export default function (eleventyConfig) {
  // Passthrough: these are served byte-for-byte, not processed.
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy("src/files");
  // IndexNow ownership key (public by design), 2026-12-18.
  eleventyConfig.addPassthroughCopy("src/d63766e35137ea83aaa384865ff3f508.txt");

  // CNAME tells GitHub Pages the custom domain. It was held back until
  // belledubois.com's DNS pointed at Pages (2026-12-11): shipped earlier, it
  // would have made github.io redirect to one.com's parking page.
  eleventyConfig.addPassthroughCopy("src/CNAME");
  // Bluesky handle verification: @belledubois.com (2026-12-15).
  eleventyConfig.addPassthroughCopy("src/.well-known");

  // Newest first. Sorted explicitly rather than by reversing Eleventy's array:
  // that array is shared, and reversing it in place reorders it for every other
  // consumer too.
  eleventyConfig.addCollection("log", (collection) =>
    [...collection.getFilteredByGlob("src/log/*.{md,njk}")].sort(
      (a, b) => b.data.date - a.data.date,
    ),
  );

  // Dates are written in front matter as plain YYYY-MM-DD and rendered in one
  // place, so a post never carries a pre-formatted string that drifts.
  eleventyConfig.addFilter("readableDate", (value) => {
    const d = value instanceof Date ? value : new Date(`${value}T00:00:00Z`);
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  });

  // "No. 9 — Swansea…" -> "9"; lets the departures board link to a drawing.
  eleventyConfig.addFilter("drawnNo", (t) => (/^No\. (\d+)/.exec(t || "") || [])[1]);

  eleventyConfig.addFilter("isoDate", (value) => {
    const d = value instanceof Date ? value : new Date(`${value}T00:00:00Z`);
    return d.toISOString().slice(0, 10);
  });

  // Drawings are unreadable at phone width: tap one to open the SVG itself.
  eleventyConfig.addTransform("zoomDrawings", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(
      /(?<!<a [^>]*>)<img src="(\/img\/[^"]+\.svg)"[^>]*>/g,
      (img, src) => `<a href="${src}">${img}</a>`,
    );
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
