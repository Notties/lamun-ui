/** Facts about the page for search engines (lib/docs/structured-data.ts). Nobody sees it. */
export function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // A "<" in a text could otherwise end the script.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll("<", "\\u003c") }}
    />
  )
}
