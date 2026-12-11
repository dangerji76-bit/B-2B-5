import Layout from '../components/layout/Layout';
import { SITE_INFO } from '../data/categoriesData';

export default function Terms() {
  return (
    <Layout
      title="Terms and Conditions | PrintCare Hub"
      description="Terms and Conditions governing the educational use of PrintCare Hub."
      canonicalPath="/terms-and-conditions"
    >
      <div className="page-banner">
        <div className="container">
          <h1>Terms and Conditions</h1>
          <p>Last Updated: {SITE_INFO.lastUpdated}</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="content-box">
            <h2>1. Educational Use Only</h2>
            <p>
              All articles, setup checklists, and troubleshooting guides published on{' '}
              {SITE_INFO.name} are provided strictly for general educational and informational
              purposes.
            </p>

            <h2>2. No Professional or Manufacturer Warranty</h2>
            <p>
              While we strive for accuracy, printer firmware, operating system updates, and
              hardware designs change over time. Always consult your official printer manual
              before performing physical maintenance. {SITE_INFO.name} is not liable for hardware
              damage or voided manufacturer warranties resulting from misuse.
            </p>

            <h2>3. Intellectual Property</h2>
            <p>
              Original written guides and site layout on {SITE_INFO.name} are protected by
              copyright. Product names, model numbers, and brand names such as Canon, HP, and
              Epson belong to their respective trademark owners and are referenced solely for
              identification and educational compatibility purposes.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
