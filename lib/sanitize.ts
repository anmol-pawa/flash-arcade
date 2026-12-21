import sanitizeHtml from "sanitize-html";

/** Keep basic formatting and safe links from Archive descriptions; drop the rest. */
export function sanitizeDescription(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "br", "b", "strong", "i", "em", "u", "s", "ul", "ol", "li",
      "blockquote", "code", "pre", "h3", "h4", "h5", "div", "span", "a",
    ],
    allowedAttributes: { a: ["href", "rel", "target"] },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", {
        rel: "noopener noreferrer nofollow",
        target: "_blank",
      }),
    },
  });
}
