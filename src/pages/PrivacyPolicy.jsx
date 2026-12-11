import Layout from '../components/layout/Layout';
import { SITE_INFO } from '../data/categoriesData';

export default function PrivacyPolicy() {
  return (
    <Layout
      title="Privacy Policy | PrintCare Hub"
      description="Read the Privacy Policy for PrintCare Hub explaining our minimal data practices and commitment to user privacy."
      canonicalPath="/privacy-policy"
    >
      <div className="page-banner">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>Last Updated: {SITE_INFO.lastUpdated}</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="content-box">
            <h2>1. Information We Collect</h2>
            <p>
              {SITE_INFO.name} is an educational resource designed to function without requiring
              user accounts, registrations, or unnecessary personal information. Search queries
              entered on this website are processed directly in your browser.
            </p>

            <h2>2. Contact Communications</h2>
            <p>
              If you choose to contact us via email at {SITE_INFO.email}, we receive only the
              name, email address, and message content you voluntarily send so we can reply to
              your inquiry. We do not sell, rent, or trade contact details to third parties.
            </p>

            <h2>3. Cookies and Third-Party Links</h2>
            <p>
              This website does not run invasive behavioral tracking scripts. Our guides contain
              external links to official manufacturer websites (such as canon.com, hp.com, and
              epson.com). Once you leave our site, those external websites are governed by their
              own privacy policies.
            </p>

            <h2>4. Contact &amp; Ownership</h2>
            <p>
              {SITE_INFO.name} is operated from {SITE_INFO.location}. For privacy questions,
              contact {SITE_INFO.email}.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
