import Link from 'next/link';
import { og } from '../../lib/tools';

const DESC = 'The rules for using DocBrio: acceptable use, your files and copyright, accuracy of results, limits of liability and how these terms can change.';
export const metadata = {
  title: 'Terms of Service',
  description: DESC,
  alternates: { canonical: '/terms/' },
  openGraph: og('Terms of Service', DESC, '/terms/'),
};

export default function Page() {
  return (
    <div className="panel" style={{ borderTop: '3px solid var(--vibeans-blue)' }}>
      <h1 style={{ fontSize: 'clamp(24px, 4.5vw, 32px)' }}>Terms of Service</h1>
      <p className="sub">Last updated: 26 December 2026 • DocBrio is operated by Vibeans Solutions</p>

      <h2>1. Acceptance of these terms</h2>
      <p>
        By using DocBrio you agree to these terms. If you do not agree with them, please do not use the site.
      </p>

      <h2>2. What the service is</h2>
      <p>
        DocBrio is a collection of free online tools and written guides. The tools work inside your web browser. We may add, change or remove a tool or a page at any time, and we do not promise that the site will always be available.
      </p>

      <h2>3. Acceptable use</h2>
      <p>
        Use the tools only for lawful purposes. Do not use them to forge documents or signatures, to remove protection or ownership marks from work that is not yours, to process documents you have no right to handle, or to invade another person’s privacy.
      </p>
      <p>
        Do not try to damage or overload the site, to interfere with other visitors, or to inflate advertising views or clicks by any automatic or deceptive means.
      </p>

      <h2>4. Your files and copyright</h2>
      <p>
        Your files and the results you create with the tools remain yours. You are responsible for having the right to copy, change and share the content you process. Files are processed on your device, so we do not receive or check them.
      </p>

      <h2>5. Our content</h2>
      <p>
        The DocBrio name, design, code and written guides belong to <b>Vibeans Solutions</b>, except for open source libraries, which keep their own licences. You may link to our pages. Do not republish our text as your own.
      </p>

      <h2>6. No warranty</h2>
      <p>
        The site is provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any kind, express or implied. Conversions can contain errors or lose formatting. Check every result before you rely on it, and keep your original files.
      </p>

      <h2>7. Limit of liability</h2>
      <p>
        To the extent the law allows, Vibeans Solutions is not liable for any loss or damage arising from the use of the site or from a result produced by a tool, including lost data, lost business or a rejected application.
      </p>

      <h2>8. Links and advertising</h2>
      <p>
        The site shows advertisements and may link to other websites. We do not control those sites or endorse everything advertised.
      </p>

      <h2>9. Changes</h2>
      <p>
        We may update these terms. The date at the top shows the current version, and continuing to use the site means you accept it.
      </p>

      <h2>10. Contact</h2>
      <p>
        Questions about these terms can be sent to <a href="mailto:vibeanssolutions@gmail.com">vibeanssolutions@gmail.com</a> or through the <Link href="/contact/">contact page</Link>.
      </p>
    </div>
  );
}
