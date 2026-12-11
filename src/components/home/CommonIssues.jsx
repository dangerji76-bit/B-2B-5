import { Link } from 'react-router-dom';
import { WifiOff, Droplets, FileWarning, AlertTriangle } from 'lucide-react';

const ISSUES = [
  {
    icon: WifiOff,
    title: 'Printer Shows "Offline"',
    desc: 'Learn how IP address changes and Windows Print Spooler settings cause offline errors.',
    query: 'Offline',
  },
  {
    icon: Droplets,
    title: 'Faded Prints & Missing Colors',
    desc: 'Understand when to run a nozzle check versus a standard printhead cleaning cycle.',
    query: 'Nozzle check',
  },
  {
    icon: FileWarning,
    title: 'Paper Jam & Carriage Errors',
    desc: 'Safe step-by-step checks for clearing paper scraps and error codes like 5100.',
    query: 'Paper jam',
  },
  {
    icon: AlertTriangle,
    title: 'Wi-Fi Setup & Driver Issues',
    desc: 'Troubleshoot 2.4 GHz router pairing and clean official driver installation on Windows 11.',
    query: 'Wi-Fi',
  },
];

export default function CommonIssues() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Common Printer Problems Explained</h2>
          <p>
            Jump straight into educational troubleshooting guides for everyday printing issues.
          </p>
        </div>

        <div className="grid-2">
          {ISSUES.map((item) => {
            const IconComponent = item.icon;
            return (
              <div key={item.title} className="card" style={{ flexDirection: 'row', gap: '1rem', alignItems: 'flex-start' }}>
                <div className="brand-icon" style={{ flexShrink: 0, marginTop: '0.15rem' }}>
                  <IconComponent size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p style={{ marginBottom: '0.75rem' }}>{item.desc}</p>
                  <Link
                    to={`/troubleshooting?q=${encodeURIComponent(item.query)}`}
                    style={{ color: '#1e40af', fontWeight: 600, fontSize: '0.92rem' }}
                  >
                    View Related Solutions →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
