import Layout from '../components/layout/Layout';
import { SITE_INFO } from '../data/categoriesData';

export default function About() {
  return (
    <Layout
      title="About Us | PrintCare Hub Independent Educational Resource"
      description="Learn about PrintCare Hub, an independent educational website dedicated to clear printer setup and troubleshooting tutorials."
      canonicalPath="/about"
    >
      <div className="page-banner">
        <div className="container">
          <h1>About {SITE_INFO.name}</h1>
          <p>
            An independent educational documentation project helping users understand their printers
            safely and clearly.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="content-box">
            <h2>Our Educational Purpose</h2>
            <p>
              {SITE_INFO.name} was created to provide straightforward, plain-language tutorials
              covering printer setup, driver installation, network configuration, and routine
              maintenance for Canon, HP, and Epson printers.
            </p>

            <h2>Strict Independence &amp; Transparency</h2>
            <p>
              We are an <strong>independent educational publisher</strong> operated from{' '}
              {SITE_INFO.location}. We are not affiliated with, sponsored by, or authorized by Canon
              Inc., HP Inc., or Seiko Epson Corporation.
            </p>
            <ul>
              <li>We do not claim to be an official manufacturer support desk.</li>
              <li>We do not operate call-center phone numbers or paid remote-access tech support.</li>
              <li>We link directly to official manufacturer websites for genuine drivers and warranty service.</li>
            </ul>

            <h2>Editorial Standards</h2>
            <p>
              Every tutorial on {SITE_INFO.name} is written for educational clarity and includes
              hardware safety reminders—such as unplugging power cables before clearing paper jams
              and avoiding third-party driver downloaders.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
