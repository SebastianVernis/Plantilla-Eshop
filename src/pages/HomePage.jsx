import Layout from '../components/Layout';
import HeroBanner from '../components/HeroBanner';
import FeatureCards from '../components/FeatureCards';
import ProductSection from '../components/ProductSection';
import CategorySection from '../components/CategorySection';
import Newsletter from '../components/Newsletter';
import Testimonials from '../components/Testimonials';

const HomePage = () => {
  return (
    <Layout title="Inicio">
      <HeroBanner />
      <FeatureCards />
      <ProductSection />
      <CategorySection />
      <Newsletter />
      <Testimonials />
    </Layout>
  );
};

export default HomePage;