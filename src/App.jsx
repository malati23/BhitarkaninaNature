import { BrowserRouter, Route, Routes } from 'react-router-dom';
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
import { TravelGuidePage } from '@/pages/TravelGuidePage';
import { WildlifePage } from '@/pages/WildlifePage';

export function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/homestay" element={<HomestayPage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/wildlife" element={<WildlifePage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/travel-guide" element={<TravelGuidePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
