import { Link } from 'react-router-dom';
import { Printer, ArrowRight } from 'lucide-react';
import { BRAND_CATEGORIES } from '../../data/categoriesData';

export default function BrandCards() {
  const brands = Object.values(BRAND_CATEGORIES);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>Browse Guides by Printer Brand</h2>
          <p>
            Select a brand below to explore dedicated setup, configuration, and maintenance topics.
          </p>
        </div>

        <div className="grid-3">
          {brands.map((brand) => (
            <div key={brand.id} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <span className="brand-icon">
                  <Printer size={20} aria-hidden="true" />
                </span>
                <h3 style={{ marginBottom: 0 }}>{brand.name} Printer Guides</h3>
              </div>

              <p>{brand.description}</p>

              <div style={{ fontSize: '0.84rem', color: '#475569', marginBottom: '1.15rem' }}>
                <strong>Topics:</strong> {brand.categories.slice(0, 4).join(', ')} &amp; more
              </div>

              <Link to={`/${brand.slug}`} className="btn btn-outline">
                Explore {brand.name} Guides <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
