import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Overlays } from './components/Overlays';
import { HomePage } from './pages/HomePage';
import { AllCollectionsDirectoryPage, CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SearchPage } from './pages/SearchPage';
import { StoreLocatorPage, SingleStorePage } from './pages/StoreLocatorPage';
import {
  OurStoryPage,
  TrustPage,
  PoliciesPage,
  ContactPage,
  OfferTcPage,
  CareersPage,
  FranchisePage,
  BookAppointmentPage,
} from './pages/InfoPages';
import {
  SizeGuidePage,
  CareGuidePage,
  KnowYourDiamondPage,
  KnowYourGemstonePage,
  BlogsPage,
} from './pages/EducationAndBlogPages';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collections" element={<AllCollectionsDirectoryPage />} />
              <Route path="/collections/:handle" element={<CollectionPage />} />
              <Route path="/products/:handle" element={<ProductDetailPage />} />
              <Route path="/search" element={<SearchPage />} />

              {/* Store Locator & Individual Store Pages */}
              <Route path="/pages/store-list" element={<StoreLocatorPage />} />
              <Route path="/pages/:slug" element={<SingleStorePage />} />

              {/* Brand & Service Pages */}
              <Route path="/pages/our-story" element={<OurStoryPage />} />
              <Route path="/pages/trust" element={<TrustPage />} />
              <Route path="/pages/policies" element={<PoliciesPage />} />
              <Route path="/pages/contact" element={<ContactPage />} />
              <Route path="/pages/offer-t-c" element={<OfferTcPage />} />
              <Route path="/pages/careers" element={<CareersPage />} />
              <Route path="/pages/franchise" element={<FranchisePage />} />
              <Route path="/pages/book-appointment" element={<BookAppointmentPage />} />

              {/* Education & Guides */}
              <Route path="/pages/size-guide" element={<SizeGuidePage />} />
              <Route path="/pages/jewellery-care-guide" element={<CareGuidePage />} />
              <Route path="/pages/know-your-diamond" element={<KnowYourDiamondPage />} />
              <Route path="/pages/know-your-gemstone" element={<KnowYourGemstonePage />} />

              {/* Policies Shortcuts */}
              <Route path="/policies/privacy-policy" element={<PoliciesPage initialTab="Privacy Policy" />} />
              <Route path="/policies/terms-of-service" element={<PoliciesPage initialTab="Terms and Conditions" />} />
              <Route path="/policies/refund-policy" element={<PoliciesPage initialTab="Refund Policy" />} />

              {/* Blogs */}
              <Route path="/blogs/news" element={<BlogsPage />} />
              <Route path="/blogs/news/:slug" element={<BlogsPage />} />
              <Route path="/blogs/yoou" element={<BlogsPage />} />

              {/* Fallback */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
          <Footer />
          <Overlays />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
};

export default App;
