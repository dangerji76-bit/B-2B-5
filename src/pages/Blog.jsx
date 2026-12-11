import Layout from '../components/layout/Layout';
import ArticleCard from '../components/articles/ArticleCard';
import { ARTICLES_DATA } from '../data/articlesData';

export default function Blog() {
  return (
    <Layout
      title="Printer Educational Blog & Tutorials | PrintCare Hub"
      description="Read independent educational articles on printer maintenance, ink care, wireless setup, and error prevention."
      canonicalPath="/blog"
    >
      <div className="page-banner">
        <div className="container">
          <h1>Printer Educational Blog</h1>
          <p>
            In-depth tutorials, preventive maintenance tips, and plain-language explanations for
            home and small-office printers.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {ARTICLES_DATA.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
