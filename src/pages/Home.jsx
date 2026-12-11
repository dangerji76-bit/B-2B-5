import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, BookMarked, ExternalLink } from 'lucide-react';
import Layout from '../components/layout/Layout';
import Hero from '../components/home/Hero';
import BrandCards from '../components/home/BrandCards';
import CommonIssues from '../components/home/CommonIssues';
import ArticleCard from '../components/articles/ArticleCard';
import { ARTICLES_DATA } from '../data/articlesData';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (query) => {
    const trimmed = query.trim();
    navigate(trimmed ? `/troubleshooting?q=${encodeURIComponent(trimmed)}` : '/troubleshooting');
  };

  const popularGuides = ARTICLES_DATA.filter((item) => item.isPopular).slice(0, 3);
  const latestTutorials = ARTICLES_DATA.slice(0, 3);

  return (
    <Layout
      title="PrintCare Hub | Independent Printer Setup & Troubleshooting Guides"
      description="Independent educational printer guides covering Canon, HP, and Epson installation, Wi-Fi setup, nozzle checks, and troubleshooting."
      canonicalPath="/"
    >
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      <BrandCards />

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Popular Printer Guides</h2>
            <p>Most-read tutorials for wireless setup, printhead care, and offline errors.</p>
          </div>
          <div className="grid-3">
            {popularGuides.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      <CommonIssues />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Latest Educational Tutorials</h2>
            <p>Recently updated step-by-step walkthroughs for Windows 11 and home networks.</p>
          </div>
          <div className="grid-3">
            {latestTutorials.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container grid-2">
          <div className="card">
            <div className="brand-icon" style={{ width: 'fit-content', marginBottom: '0.85rem' }}>
              <BookMarked size={20} aria-hidden="true" />
            </div>
            <h3>Official Manufacturer Portals</h3>
            <p>
              Always download printer firmware and software packages directly from official
              manufacturer websites. We link straight to verified support pages in every guide.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.9rem', fontWeight: 600 }}>
              <a href="https://canon.com" target="_blank" rel="noopener noreferrer" style={{ color: '#1e40af', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                Canon.com <ExternalLink size={14} />
              </a>
              <a href="https://hp.com" target="_blank" rel="noopener noreferrer" style={{ color: '#1e40af', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                HP.com <ExternalLink size={14} />
              </a>
              <a href="https://epson.com" target="_blank" rel="noopener noreferrer" style={{ color: '#1e40af', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                Epson.com <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="card">
            <div className="brand-icon" style={{ width: 'fit-content', marginBottom: '0.85rem' }}>
              <ShieldCheck size={20} aria-hidden="true" />
            </div>
            <h3>About PrintCare Hub</h3>
            <p>
              PrintCare Hub is an independent educational documentation project. We do not sell
              remote tech support plans, collect sensitive user data, or impersonate printer brands.
            </p>
            <Link to="/about" className="btn btn-outline" style={{ width: 'fit-content' }}>
              Learn More About Our Mission
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
