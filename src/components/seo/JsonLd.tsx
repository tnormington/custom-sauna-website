/**
 * JSON-LD Structured Data Component
 * Renders schema.org structured data for SEO
 */

interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

/**
 * Renders JSON-LD structured data in a script tag
 * Use this component in page layouts to add schema.org data
 *
 * @example
 * import { JsonLd } from '@/components/seo/JsonLd';
 * import { generateLocalBusinessSchema } from '@/lib/seo';
 *
 * export default function Page() {
 *   return (
 *     <>
 *       <JsonLd data={generateLocalBusinessSchema()} />
 *       <main>...</main>
 *     </>
 *   );
 * }
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}

/**
 * Renders multiple JSON-LD schemas in separate script tags
 *
 * @example
 * import { JsonLdMultiple } from '@/components/seo/JsonLd';
 *
 * export default function Page() {
 *   const schemas = [
 *     generateLocalBusinessSchema(),
 *     generateBreadcrumbSchema([...]),
 *   ];
 *   return (
 *     <>
 *       <JsonLdMultiple data={schemas} />
 *       <main>...</main>
 *     </>
 *   );
 * }
 */
export function JsonLdMultiple({ data }: { data: Array<Record<string, unknown>> }) {
  return (
    <>
      {data.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
    </>
  );
}
