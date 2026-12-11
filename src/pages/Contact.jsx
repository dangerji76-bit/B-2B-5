import { useState } from 'react';
import { Mail, Info } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { SITE_INFO } from '../data/categoriesData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [error, setError] = useState('');
  const [preparedMailto, setPreparedMailto] = useState('');

  const sanitize = (str) => str.replace(/[<>]/g, '').trim();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setPreparedMailto('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = sanitize(form.name);
    const cleanEmail = sanitize(form.email);
    const cleanSubject = sanitize(form.subject);
    const cleanMessage = sanitize(form.message);

    if (cleanName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (cleanSubject.length < 3) {
      setError('Please enter a subject (at least 3 characters).');
      return;
    }
    if (cleanMessage.length < 15) {
      setError('Please write a message of at least 15 characters.');
      return;
    }

    const bodyText = `Name: ${cleanName}\nReply Email: ${cleanEmail}\n\n${cleanMessage}`;
    const mailtoLink = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyText)}`;
    setPreparedMailto(mailtoLink);
  };

  return (
    <Layout
      title="Contact Us | PrintCare Hub"
      description="Contact the PrintCare Hub editorial team with feedback, guide suggestions, or corrections."
      canonicalPath="/contact"
    >
      <div className="page-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Have feedback on a tutorial or a suggestion for a new educational guide? Reach out to
            our editorial team below.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: '720px' }}>
          <div className="content-box">
            <div className="safety-box" style={{ marginTop: 0 }}>
              <h3>
                <Info size={18} aria-hidden="true" />
                Please Note Before Writing
              </h3>
              <p style={{ marginBottom: 0 }}>
                PrintCare Hub is an independent educational website. We cannot process manufacturer
                warranty claims, hardware repairs, or official brand account resets.
              </p>
            </div>

            {error && (
              <div className="alert-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="form-control"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="form-control"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className="form-control"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Validate &amp; Prepare Email
              </button>
            </form>

            {preparedMailto && (
              <div className="alert-info">
                <p style={{ marginBottom: '0.65rem' }}>
                  <strong>Form Validated:</strong> Because this site runs as a static educational
                  frontend without a backend mail server, no data was stored or transmitted
                  automatically. Click below to send your message using your email client:
                </p>
                <a href={preparedMailto} className="btn btn-outline">
                  <Mail size={16} aria-hidden="true" /> Open in Email App ({SITE_INFO.email})
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
