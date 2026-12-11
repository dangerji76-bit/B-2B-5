import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import Layout from '../components/layout/Layout';
import SearchBar from '../components/articles/SearchBar';
import ArticleCard from '../components/articles/ArticleCard';
import { ARTICLES_DATA } from '../data/articlesData';

export default function Troubleshooting() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const resultsRef = useRef(null);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleQueryChange = (val) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val });
    } else {
      setSearchParams({});
    }
  };

  const handleSearchSubmit = () => {
    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const results = ARTICLES_DATA.filter((article) => {
    const matchesBrand = selectedBrand === 'All' || article.brand === selectedBrand;
    const q = query.trim().toLowerCase();
    if (!q) return matchesBrand;

    const inTitle = article.title.toLowerCase().includes(q);
    const inSummary = article.summary.toLowerCase().includes(q);
    const inBrand = article.brand.toLowerCase().includes(q);
    const inCategory = article.category.toLowerCase().includes(q);
    const inModels = article.models.some((m) => m.toLowerCase().includes(q));
    const inCodes = article.errorCodes.some((c) => c.toLowerCase().includes(q));

    return matchesBrand && (inTitle || inSummary || inBrand || inCategory || inModels || inCodes);
  });

  return (
    <Layout
      title="Printer Troubleshooting & Error Code Search | PrintCare Hub"
      description="Search independent printer troubleshooting guides by Canon, HP, or Epson model number, error code, or common printing issue."
      canonicalPath="/troubleshooting"
    >
      <div className="page-banner">
        <div className="container">
          <h1>Printer Troubleshooting &amp; Guide Search</h1>
          <p style={{ marginBottom: '1.5rem' }}>
            Search across Canon, HP, and Epson printer models, error codes, or everyday issues.
          </p>
          <div style={{ maxWidth: '640px' }}>
            <SearchBar
              value={query}
              onChange={handleQueryChange}
              onSubmit={handleSearchSubmit}
            />
          </div>
        </div>
      </div>

      <section className="section" ref={resultsRef}>
        <div className="container">
          <div className="category-pills">
            {['All', 'Canon', 'HP', 'Epson'].map((brand) => (
              <button
                key={brand}
                type="button"
                className={`pill ${selectedBrand === brand ? 'active' : ''}`}
                onClick={() => setSelectedBrand(brand)}
              >
                {brand === 'All' ? 'All Brands' : `${brand} Printers`}
              </button>
            ))}
          </div>

          <p style={{ color: '#475569', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            Showing <strong>{results.length}</strong> {results.length === 1 ? 'guide' : 'guides'}
            {query.trim() ? ` matching "${query.trim()}"` : ''}
          </p>

          {results.length > 0 ? (
            <div className="grid-3">
              {results.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="content-box" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
              <SearchX size={40} color="#64748b" style={{ margin: '0 auto 0.75rem' }} />
              <h3>No Matching Guides Found</h3>
              <p style={{ maxWidth: '520px', margin: '0 auto 1.25rem' }}>
                We could not find an article matching &ldquo;{query}&rdquo;. Try searching with a
                shorter model series (such as PIXMA, DeskJet, or EcoTank), an error code (such as
                5100), or reset your filters.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  handleQueryChange('');
                  setSelectedBrand('All');
                }}
              >
                Reset Search &amp; Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
