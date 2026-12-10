import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { WelcomeSplash } from '@/components/common/WelcomeSplash';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { MainLayout } from '@/components/layout/MainLayout';
import { AboutPage } from '@/pages/AboutPage';
import { BlogDetailPage } from '@/pages/BlogDetailPage';
import { BlogPage } from '@/pages/BlogPage';
import { ContactPage } from '@/pages/ContactPage';
import { DiscoverPage } from '@/pages/DiscoverPage';
import { ExperiencesPage } from '@/pages/ExperiencesPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { HomePage } from '@/pages/HomePage';
import { HomestayPage } from '@/pages/HomestayPage';
import { RoomDetailPage } from '@/pages/RoomDetailPage';
import { WeddingsMeetingsPage } from '@/pages/WeddingsMeetingsPage';
import { EventDetailPage } from '@/pages/EventDetailPage';
import { OffersPage } from '@/pages/OffersPage';
import { OfferDetailPage } from '@/pages/OfferDetailPage';
import { CancellationPolicyPage } from '@/pages/CancellationPolicyPage';
import { TravelGuidePage } from '@/pages/TravelGuidePage';
import { WildlifePage } from '@/pages/WildlifePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <WelcomeSplash />
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/homestay" element={<HomestayPage />} />
          <Route path="/homestay/:roomId" element={<RoomDetailPage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/wildlife" element={<WildlifePage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/weddings-meetings" element={<WeddingsMeetingsPage />} />
          <Route path="/weddings-meetings/:eventId" element={<EventDetailPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/offers/:offerId" element={<OfferDetailPage />} />
          <Route path="/cancellation-policy" element={<CancellationPolicyPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/travel-guide" element={<TravelGuidePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </MainLayout>
      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default App;
