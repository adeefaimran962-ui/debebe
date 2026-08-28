import Header from '../components/Header';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import BestSellers from '../components/BestSellers';
import NewIn from '../components/NewIn';
import PromoBanner from '../components/PromoBanner';
import CollectionBanner from '../components/CollectionBanner';
import Features from '../components/Features';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CategorySection />
        <BestSellers />
        <NewIn />
        <PromoBanner />
        <CollectionBanner />
        <Features />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
};

export default Home;
