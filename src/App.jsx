import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoryGrid from './components/CategoryGrid';
import ProductGrid from './components/ProductGrid';
import PromoBanner from './components/PromoBanner';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';


// Page Imports
import MenPage from './pages/MenPage';
import WomenPage from './pages/WomenPage';
import GearPage from './pages/GearPage';
import BagsPage from './pages/BagsPage';
import FootwearPage from './pages/FootwearPage';
import NewArrivalsPage from './pages/NewArrivalsPage';
import ProductPage from './pages/ProductPage';
import SubCategoryPage from './pages/SubCategoryPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';

function Home() {
  return (
    <>
      <HeroSection />
      <div className="h-10"></div>
      <CategoryGrid />
      <ProductGrid title="Bestsellers" />
      <PromoBanner />
      <ProductGrid title="New Arrivals" />
      <Testimonials />
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-background text-white font-sans overflow-x-hidden">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/men" element={<MenPage />} />
        <Route path="/women" element={<WomenPage />} />
        <Route path="/gear" element={<GearPage />} />
        <Route path="/bags" element={<BagsPage />} />
        <Route path="/footwear" element={<FootwearPage />} />
        <Route path="/new-arrivals" element={<NewArrivalsPage />} />
        <Route path="/products/:productId" element={<ProductPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/:category/:subCategory" element={<SubCategoryPage />} />
      </Routes>
      <MobileBottomNav />
      <Footer />

    </div>
  );
}

export default App;
