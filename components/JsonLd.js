export default function JsonLd({ data }) {
  // "<" is escaped so that no text can close the script element
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
