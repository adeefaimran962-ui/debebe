import Header from '../components/Header';
import Footer from '../components/Footer';

const PlaceholderPage = ({ title = 'Coming Soon' }) => {
  return (
    <>
      <Header />
      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '48px', fontWeight: 400, marginBottom: '16px' }}>{title}</h1>
          <p style={{ fontSize: '18px', color: '#666' }}>This page is under construction. Check back soon!</p>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PlaceholderPage;
