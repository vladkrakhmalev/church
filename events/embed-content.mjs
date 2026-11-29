const contentSlot =
  /(<script id="events-content" type="application\/json">)\s*null\s*(<\/script>)/;

/** @param {string} html @param {string} content */
export function embedContent(html, content) {
  if (!contentSlot.test(html)) {
    throw new Error("Presentation template is missing the content placeholder");
  }
  const json = JSON.stringify(JSON.parse(content)).replaceAll("<", "\\u003c");
  return html.replace(
    contentSlot,
    (_, open, close) => `${open}${json}${close}`
  );
}
