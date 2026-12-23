import { serializeJsonLd } from "@/lib/seo";

/**
 * Server Component rendering a Schema.org JSON-LD script block.
 */
export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
