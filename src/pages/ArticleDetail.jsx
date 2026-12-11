import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ExternalLink, ArrowLeft, Calendar, CheckCircle2 } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ArticleCard from '../components/articles/ArticleCard';
import { ARTICLES_DATA } from '../data/articlesData';

export default function ArticleDetail() {
  const { slug } = useParams();
  const article = ARTICLES_DATA.find((item) => item.slug === slug);

  if (!article) {
    return (
      <Layout
        title="Article Not Found | PrintCare Hub"
        description="The requested printer educational guide could not be found."
        canonicalPath="/troubleshooting"
      >
        <section className="section">
          <div className="container content-box" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
            <h1>Guide Not Found</h1>
            <p>The requested educational guide may have moved or does not exist.</p>
            <Link to="/troubleshooting" className="btn btn-primary">
              Browse All Printer Guides
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const relatedArticles = ARTICLES_DATA.filter(
    (item) => item.id !== article.id && item.brand === article.brand
  ).slice(0, 2);

  return (
    <Layout
      title={`${article.title} | PrintCare Hub`}
      description={article.summary}
      canonicalPath={`/article/${article.slug}`}
    >
      <div className="page-banner">
        <div className="container">
          <Link
            to={`/${article.brand.toLowerCase()}-guides`}
            style={{ color: '#cbd5e1', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', marginBottom: '0.85rem' }}
          >
            <ArrowLeft size={16} /> Back to {article.brand} Printer Guides
          </Link>
          <h1>{article.title}</h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.88rem', color: '#cbd5e1', marginTop: '0.75rem' }}>
            <span><strong>Brand:</strong> {article.brand}</span>
            <span><strong>Category:</strong> {article.category}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Calendar size={15} /> Last Updated: {article.lastUpdated}
            </span>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container" style={{ maxWidth: '880px' }}>
          <article className="content-box">
            <div style={{ fontSize: '0.88rem', color: '#475569', backgroundColor: '#f8fafc', padding: '0.75rem 1rem', borderRadius: '6px', marginBottom: '1.5rem' }}>
              <strong>Example Models Covered:</strong> {article.models.join(', ')}
              {article.errorCodes.length > 0 && (
                <span> • <strong>Related Codes:</strong> {article.errorCodes.join(', ')}</span>
              )}
            </div>

            <h2>Introduction</h2>
            <p>{article.introduction}</p>

            <h2>Problem Explanation</h2>
            <p>{article.problemExplanation}</p>

            <h2>Possible Causes</h2>
            <ul>
              {article.possibleCauses.map((cause, idx) => (
                <li key={idx}>{cause}</li>
              ))}
            </ul>

            <h2>Step-by-Step Educational Solution</h2>
            <ol>
              {article.steps.map((step, idx) => (
                <li key={idx} style={{ marginBottom: '0.85rem' }}>
                  {step}
                </li>
              ))}
            </ol>

            <div className="safety-box">
              <h3>
                <AlertTriangle size={18} aria-hidden="true" />
                Safety Precautions
              </h3>
              <ul>
                {article.safetyPrecautions.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>

            <h2>Official Manufacturer Resources</h2>
            <p>
              For official firmware updates, full driver installers, or warranty repair claims,
              always consult the manufacturer directly:
            </p>
            <a
              href={article.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              {article.officialLinkText}
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </article>

          {relatedArticles.length > 0 && (
            <div style={{ marginTop: '3rem' }}>
              <h2 style={{ fontSize: '1.4rem', color: '#0a192f', marginBottom: '1.25rem' }}>
                Related {article.brand} Guides
              </h2>
              <div className="grid-2">
                {relatedArticles.map((rel) => (
                  <ArticleCard key={rel.id} article={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
