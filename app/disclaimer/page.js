import Link from 'next/link';
import { og } from '../../lib/tools';

const DESC = 'DocBrio tools and guides are provided as is. Read what we do not guarantee about results, signatures, legal use, advertising and outside links.';
export const metadata = {
  title: 'Disclaimer',
  description: DESC,
  alternates: { canonical: '/disclaimer/' },
  openGraph: og('Disclaimer', DESC, '/disclaimer/'),
};

export default function Page() {
  return (
    <div className="panel" style={{ borderTop: '3px solid var(--vibeans-orange)' }}>
      <h1 style={{ fontSize: 'clamp(24px, 4.5vw, 32px)' }}>Disclaimer</h1>
      <p className="sub">Last updated: 26 December 2026 • DocBrio is operated by Vibeans Solutions</p>

      <h2>Tools are provided as is</h2>
      <p>
        The tools on DocBrio are offered free of charge and without any guarantee. A conversion can lose layout, images or characters, a compressed file can lose detail, and a tool can fail on a particular file or device. Open and check every result before you send or rely on it, and keep the original.
      </p>

      <h2>Guides are general information</h2>
      <p>
        Our guides explain how common tasks are usually done. They are not legal, financial or professional advice. Software, upload limits and official requirements change, so confirm important details with the organisation concerned.
      </p>

      <h2>Signatures and redaction</h2>
      <p>
        The Sign PDF tool adds a picture of a signature. It is not a certificate based digital signature, and we make no promise that any receiver or court will accept it. Whiteout and cropping hide content but do not delete it from the file.
      </p>

      <h2>Email checks</h2>
      <p>
        The Email Verifier checks the form of an address and the mail records of its domain. It cannot prove that a mailbox exists, and the suggested name is only a guess.
      </p>

      <h2>Advertising and outside links</h2>
      <p>
        DocBrio may show advertisements from third parties such as Google. An advertisement is not a recommendation by us. We are not responsible for the content or practices of other websites.
      </p>

      <h2>Product names</h2>
      <p>
        Word, Excel, PowerPoint, Acrobat, Chrome and other names are trademarks of their owners. DocBrio is not affiliated with or endorsed by them.
      </p>

      <h2>Contact</h2>
      <p>
        If something on the site is wrong or a tool gives a bad result, please tell us through the <Link href="/contact/">contact page</Link>. See also our <Link href="/terms/">Terms of Service</Link> and <Link href="/privacy-policy/">Privacy Policy</Link>.
      </p>
    </div>
  );
}
