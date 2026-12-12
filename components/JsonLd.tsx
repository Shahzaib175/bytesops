export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" so content can never close the script tag (XSS-safe)
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
