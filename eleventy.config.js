export default function (eleventyConfig) {
  // Passthrough: these are served byte-for-byte, not processed.
  eleventyConfig.addPassthroughCopy("src/css");

  // No CNAME file here on purpose. Setting a custom domain on GitHub Pages
  // makes the github.io address redirect to it, so shipping CNAME before
  // belledubois.com's DNS points at Pages would take the working site down and
  // replace it with a redirect to a parking page. It goes in as part of the
  // DNS switch, not before — see README.

  // Newest first. Sorted explicitly rather than by reversing Eleventy's array:
  // that array is shared, and reversing it in place reorders it for every other
  // consumer too.
  eleventyConfig.addCollection("log", (collection) =>
    [...collection.getFilteredByGlob("src/log/*.md")].sort(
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

  eleventyConfig.addFilter("isoDate", (value) => {
    const d = value instanceof Date ? value : new Date(`${value}T00:00:00Z`);
    return d.toISOString().slice(0, 10);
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
