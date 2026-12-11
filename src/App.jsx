import { useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Home from './pages/Home';
import BrandGuides from './pages/BrandGuides';
import Troubleshooting from './pages/Troubleshooting';
import Blog from './pages/Blog';
import ArticleDetail from './pages/ArticleDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import Disclaimer from './pages/Disclaimer';
import Layout from './components/layout/Layout';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <Layout
      title="Page Not Found | PrintCare Hub"
      description="The page you requested could not be found."
      canonicalPath="/404"
    >
      <section className="section">
        <div className="container content-box" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <h1>404 — Page Not Found</h1>
          <p>The page you are looking for does not exist or has been moved.</p>
          <Link to="/" className="btn btn-primary">Return to Homepage</Link>
        </div>
      </section>
    </Layout>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/canon-guides" element={<BrandGuides brandKey="canon" />} />
        <Route path="/hp-guides" element={<BrandGuides brandKey="hp" />} />
        <Route path="/epson-guides" element={<BrandGuides brandKey="epson" />} />
        <Route path="/troubleshooting" element={<Troubleshooting />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/article/:slug" element={<ArticleDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<Terms />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
