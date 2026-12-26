import Link from 'next/link';
import { SITE } from '../lib/tools';
import JsonLd from './JsonLd';

// trail: [[label, path], ...] after Home. The last entry is the current page
export default function Breadcrumbs({ trail }) {
  const all = [['Home', '/'], ...trail];
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      {all.map(([label, path], i) => (
        <span key={path}>
          {i > 0 && <span aria-hidden="true"> › </span>}
          {i < all.length - 1 ? <Link href={path}>{label}</Link> : <span aria-current="page">{label}</span>}
        </span>
      ))}
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) }} />
    </nav>
  );
}
