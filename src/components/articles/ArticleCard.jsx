import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';

export default function ArticleCard({ article }) {
  return (
    <article className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <span className="brand-tag" style={{ marginBottom: 0 }}>{article.brand}</span>
        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{article.category}</span>
      </div>

      <h3>
        <Link to={`/article/${article.slug}`}>{article.title}</Link>
      </h3>

      <p>{article.summary}</p>

      {article.errorCodes && article.errorCodes.length > 0 && (
        <div style={{ fontSize: '0.8rem', color: '#475569', marginBottom: '0.85rem' }}>
          <strong>Codes:</strong> {article.errorCodes.join(', ')}
        </div>
      )}

      <div className="card-meta">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
          <Clock size={14} aria-hidden="true" />
          {article.readTime}
        </span>
        <Link
          to={`/article/${article.slug}`}
          style={{ color: '#1e40af', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
        >
          Read Guide <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
