import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ArticleCard from '../components/articles/ArticleCard';
import { BRAND_CATEGORIES } from '../data/categoriesData';
import { ARTICLES_DATA } from '../data/articlesData';

export default function BrandGuides({ brandKey }) {
  const brand = BRAND_CATEGORIES[brandKey];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const brandArticles = ARTICLES_DATA.filter(
    (article) => article.brand.toLowerCase() === brand.name.toLowerCase()
  );

  const filteredArticles =
    selectedCategory === 'All'
      ? brandArticles
      : brandArticles.filter((article) => article.category === selectedCategory);

  return (
    <Layout
      title={`${brand.title} | PrintCare Hub`}
      description={brand.description}
      canonicalPath={`/${brand.slug}`}
    >
      <div className="page-banner">
        <div className="container">
          <h1>{brand.title}</h1>
          <p>{brand.description}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ marginBottom: '1rem', fontWeight: 600, color: '#0a192f' }}>
            Filter by Educational Topic:
          </div>

          <div className="category-pills">
            <button
              type="button"
              className={`pill ${selectedCategory === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('All')}
            >
              All {brand.name} Topics
            </button>
            {brand.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredArticles.length > 0 ? (
            <div className="grid-3">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="content-box" style={{ textAlign: 'center' }}>
              <h3>More Guides Coming Soon for &ldquo;{selectedCategory}&rdquo;</h3>
              <p>
                We are actively writing new educational walkthroughs for this {brand.name} category.
                In the meantime, view all {brand.name} guides or check official documentation below.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSelectedCategory('All')}
              >
                Show All {brand.name} Guides
              </button>
            </div>
          )}

          <div className="alert-info" style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <span>
              <strong>Need official drivers or warranty service?</strong> Visit {brand.name} directly:
            </span>
            <a
              href={brand.officialSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              {brand.officialSupportLabel} <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
