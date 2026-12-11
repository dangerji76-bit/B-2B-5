import Layout from '../components/layout/Layout';
import { SITE_INFO } from '../data/categoriesData';

export default function Disclaimer() {
  return (
    <Layout
      title="Independence Disclaimer | PrintCare Hub"
      description="Official independence disclosure: PrintCare Hub is not affiliated with Canon, HP, or Epson."
      canonicalPath="/disclaimer"
    >
      <div className="page-banner">
        <div className="container">
          <h1>Independence &amp; Trademark Disclaimer</h1>
          <p>Clear disclosure of our independent educational status.</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="content-box">
            <h2>No Manufacturer Affiliation</h2>
            <p>
              <strong>{SITE_INFO.name}</strong> is an independent educational resource. We are{' '}
              <strong>not</strong> affiliated with, endorsed by, sponsored by, or acting as an
              authorized technical support provider for <strong>Canon Inc.</strong>,{' '}
              <strong>HP Inc.</strong>, or <strong>Seiko Epson Corporation</strong>.
            </p>

            <h2>Trademarks</h2>
            <p>
              Canon, PIXMA, MAXIFY, imageCLASS, HP, DeskJet, ENVY, OfficeJet, LaserJet, Epson,
              EcoTank, and WorkForce are registered trademarks of their respective owners. All
              references to these names are strictly nominative to help users identify tutorials
              relevant to their hardware.
            </p>

            <h2>Official Support &amp; Software</h2>
            <p>
              We do not host proprietary manufacturer drivers or firmware files. Whenever software
              installation is discussed, we direct users to the official manufacturer portals at{' '}
              <strong>canon.com</strong>, <strong>hp.com</strong>, and{' '}
              <strong>epson.com</strong>.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
