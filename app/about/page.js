import Link from 'next/link';
import { tools, og } from '../../lib/tools';

const TITLE = 'About DocBrio';
const DESC = 'About DocBrio: free PDF, Office and image tools that run in your browser, how your files are handled, and the Vibeans Solutions team behind them.';
export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/about/' },
  openGraph: og(TITLE, DESC, '/about/'),
};

export default function AboutPage() {
  return (
    <>
      <div className="panel" style={{ borderTop: '3px solid var(--vibeans-orange)' }}>
        <div className="section-eyebrow">
          ABOUT DOCBRIO
        </div>
        <h1 style={{ fontSize: 'clamp(24px, 4.5vw, 32px)' }}>About DocBrio</h1>
        <p className="sub" style={{ fontSize: '16px' }}>
          DocBrio is a set of {tools.length} free tools for PDF files, Office documents and images. You can convert, merge, edit, sign, crop and compress files without making an account.
        </p>

        <h2 style={{ fontSize: '24px', marginTop: 28 }}>What the tools do</h2>
        <p style={{ color: 'var(--ink-secondary)' }}>
          The PDF tools merge, compress, split, rotate, edit, sign and crop PDF files. The converters change files between PDF, Word, Excel, PowerPoint and JPG. The image tools compress pictures, remove a background or a small object, and convert between PNG, JPG, WebP, AVIF and ICO. There are also a QR code generator, a password generator, an email address checker, a word counter and a case converter. Every tool has its own page that explains what it can and cannot do.
        </p>

        <h2 style={{ fontSize: '24px', marginTop: 28 }}>How your files are handled</h2>
        <p style={{ color: 'var(--ink-secondary)' }}>
          When you choose a file, your browser reads it and your device does the work. The file is not sent to DocBrio, and the site keeps no copy. Two things do use the network: some tools download an open source code library from a public CDN the first time you use them, and the Email Verifier sends only the domain after the @ sign to a public DNS service. The <Link href="/privacy-policy/">Privacy Policy</Link> has the details.
        </p>

        <h2 style={{ fontSize: '24px', marginTop: 28 }}>Who builds it</h2>
        <p style={{ color: 'var(--ink-secondary)' }}>
          DocBrio is built and maintained by Vibeans Solutions. It started from one question: why should you have to upload a private document to somebody else&apos;s server just to convert or edit it? The site is free to use and is meant to be paid for by advertising.
        </p>

        <div className="about-pillars-grid">
          <div style={{ background: 'var(--bg-surface-elevated)', border: '1px solid var(--line)', padding: '20px', borderRadius: '12px' }}>
            <div style={{ fontSize: '24px', marginBottom: 8 }}>🔒</div>
            <b style={{ color: '#fff', fontSize: '16px', display: 'block', marginBottom: 4 }}>Processing in Your Browser</b>
            <p style={{ color: 'var(--ink-muted)', fontSize: '13.5px', margin: 0 }}>
              Reading, converting and saving happen inside your browser, so your files are not uploaded. One tool is different: the Email Verifier looks up a domain name through public DNS.
            </p>
          </div>

          <div style={{ background: 'var(--bg-surface-elevated)', border: '1px solid var(--line)', padding: '20px', borderRadius: '12px' }}>
            <div style={{ fontSize: '24px', marginBottom: 8 }}>⚡</div>
            <b style={{ color: '#fff', fontSize: '16px', display: 'block', marginBottom: 4 }}>No Upload Wait</b>
            <p style={{ color: 'var(--ink-muted)', fontSize: '13.5px', margin: 0 }}>
              With no upload and no download from a server, the speed depends on your device and the size of the file.
            </p>
          </div>

          <div style={{ background: 'var(--bg-surface-elevated)', border: '1px solid var(--line)', padding: '20px', borderRadius: '12px' }}>
            <div style={{ fontSize: '24px', marginBottom: 8 }}>💎</div>
            <b style={{ color: '#fff', fontSize: '16px', display: 'block', marginBottom: 4 }}>Free to Use</b>
            <p style={{ color: 'var(--ink-muted)', fontSize: '13.5px', margin: 0 }}>
              No subscription, no signup and no watermark. The site is meant to be paid for by advertising.
            </p>
          </div>
        </div>

        <h2 style={{ fontSize: '24px', marginTop: 36 }}>The team</h2>
        <p style={{ color: 'var(--ink-secondary)', marginBottom: 20 }}>
          The people behind DocBrio:
        </p>

        <div className="team-grid" style={{ margin: '0 0 36px' }}>
          <div className="team-card">
            <div className="team-card-head">
              <div className="team-avatar">HH</div>
              <div>
                <b>Hassan Hashmi</b>
                <span>Lead Architect & Developer</span>
              </div>
            </div>
            <p>
              Full stack web developer. Designed and built the DocBrio tools.
            </p>
            <a
              href="https://www.linkedin.com/in/hassan-hashmi-266b032a4/"
              target="_blank"
              rel="noopener noreferrer"
              className="team-link"
            >
              <span>Connect on LinkedIn</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17l9.2-9.2M17 17V8H8" />
              </svg>
            </a>
          </div>

          <div className="team-card">
            <div className="team-card-head">
              <div className="team-avatar orange">TA</div>
              <div>
                <b>Tayyab Ali</b>
                <span>CEO @ Vibeans Solutions</span>
              </div>
            </div>
            <p>
              Leads Vibeans Solutions and its work in web software, AI integrations and consulting.
            </p>
            <a
              href="https://www.linkedin.com/in/code-with-deved/"
              target="_blank"
              rel="noopener noreferrer"
              className="team-link"
            >
              <span>Connect on LinkedIn</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17l9.2-9.2M17 17V8H8" />
              </svg>
            </a>
          </div>
        </div>

        <h2 style={{ fontSize: '20px', marginTop: 8 }}>About Vibeans Solutions</h2>
        <p style={{ color: 'var(--ink-secondary)' }}>
          <b>Vibeans Solutions</b> is a software company that builds web applications, SaaS products and AI integrations for clients. Visit <a href="https://www.vibeanssolutions.site/" target="_blank" rel="noopener noreferrer">vibeanssolutions.site</a>, or <Link href="/contact/">contact us</Link> about a project or a problem with a tool.
        </p>
      </div>
    </>
  );
}
