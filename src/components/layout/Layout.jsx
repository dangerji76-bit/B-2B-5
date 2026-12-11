import DisclaimerBanner from '../common/DisclaimerBanner';
import Header from './Header';
import Footer from './Footer';
import SeoHead from '../common/SeoHead';

export default function Layout({ title, description, canonicalPath, children }) {
  return (
    <>
      <SeoHead
        title={title}
        description={description}
        canonicalPath={canonicalPath}
      />
      <DisclaimerBanner />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
