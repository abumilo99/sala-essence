type JsonLdData = Record<string, unknown> | Record<string, unknown>[];

/**
 * Renders JSON-LD structured data. The `<` escape keeps the payload from
 * closing the script tag if any string ever contains markup.
 */
export function JsonLd({ data }: { data: JsonLdData }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
