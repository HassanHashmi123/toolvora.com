import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts, getPost } from '../../../lib/posts';
import { getTool, SITE, og } from '../../../lib/tools';
import PostBody from '../../../components/PostBody';
import Breadcrumbs from '../../../components/Breadcrumbs';
import JsonLd from '../../../components/JsonLd';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getPost(params.slug);
  if (!p) return {};
  return {
    title: p.seo || p.title,
    description: p.desc,
    alternates: { canonical: `/blog/${p.slug}/` },
    openGraph: og(p.seo || p.title, p.desc, `/blog/${p.slug}/`, 'article'),
  };
}

export default function Post({ params }) {
  const p = getPost(params.slug);
  if (!p) notFound();
  const t = getTool(p.tool);
  // Guides about the same tool first, then the newest others
  const related = [...posts.filter((x) => x.tool === p.tool), ...posts.filter((x) => x.tool !== p.tool)].filter((x) => x.slug !== p.slug).slice(0, 6);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.desc,
    datePublished: p.date,
    dateModified: p.updated || p.date,
    mainEntityOfPage: `${SITE}/blog/${p.slug}/`,
    image: `${SITE}/og.png`,
    publisher: { '@type': 'Organization', name: 'DocBrio', logo: { '@type': 'ImageObject', url: `${SITE}/og.png` } },
    author: {
      '@type': 'Organization',
      name: 'Vibeans Solutions',
      url: 'https://www.vibeanssolutions.site/',
    },
  };

  return (
    <>
      <Breadcrumbs trail={[['Guides', '/blog/'], [p.seo || p.title, `/blog/${p.slug}/`]]} />
      <article className="panel" style={{ borderTop: '3px solid var(--vibeans-blue)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <span className="article-tag">
            Tutorial
          </span>
          <span style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>Guide by Vibeans Solutions • Published {p.date}{p.updated ? ` • Updated ${p.updated}` : ''}</span>
        </div>

        <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', lineHeight: 1.25, marginBottom: 14 }}>
          {p.title}
        </h1>

        <p className="sub" style={{ fontSize: '16px', lineHeight: 1.6, marginBottom: 28, color: 'var(--ink-secondary)' }}>
          {p.desc}
        </p>

        {t && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              background: 'rgba(37, 99, 235, 0.12)',
              border: '1px solid rgba(37, 99, 235, 0.3)',
              borderRadius: '12px',
              padding: '16px 20px',
              marginBottom: 30,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <b style={{ color: '#fff', fontSize: '15px', display: 'block' }}>Try the Free In Browser Tool:</b>
              <span style={{ fontSize: '13.5px', color: 'var(--ink-secondary)' }}>
                {t.name} • No signup required. Runs in your browser.
              </span>
            </div>
            <Link href={`/tools/${t.slug}/`} className="btn" style={{ margin: 0, padding: '8px 18px', fontSize: '13.5px' }}>
              Launch {t.name} →
            </Link>
          </div>
        )}

        <div style={{ color: 'var(--ink-secondary)', fontSize: '15.5px', lineHeight: 1.75 }}>
          <PostBody content={p.content} />
          {p.faq && (
            <>
              <h2>Frequently asked questions</h2>
              {p.faq.map(([q, a]) => (
                <div key={q}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </>
          )}
        </div>
      </article>

      <div className="panel info" style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: '20px', marginTop: 0 }}>Explore More Guides</h2>
        <div className="related-grid" style={{ marginTop: 16 }}>
          {related.map((x) => (
              <Link key={x.slug} href={`/blog/${x.slug}/`} className="related-card">
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: 4 }}>
                    {x.title}
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--vibeans-orange)', fontWeight: 600 }}>
                    Walkthrough Guide
                  </div>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: 'var(--vibeans-blue-light)' }}>
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </Link>
            ))}
        </div>
      </div>

      <JsonLd data={ld} />
      {p.faq && <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }} />}
    </>
  );
}
