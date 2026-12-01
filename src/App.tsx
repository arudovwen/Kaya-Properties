/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ESTATES, Estate, PageRoute } from './data/kayaData';
import { fetchEstatesFromSheet } from './services/estatesSheet';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MediaModal, MediaModalContent } from './components/MediaModal';
import { Toast } from './components/Toast';
import { OfflineIndicator } from './components/OfflineIndicator';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CurrentOffersPage } from './pages/CurrentOffersPage';
import { EstateDetailPage } from './pages/EstateDetailPage';
import { TheBookPage } from './pages/TheBookPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { GetStartedPage } from './pages/GetStartedPage';
import { BookConsultationPage } from './pages/BookConsultationPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'offers',
  'estate-detail',
  'book',
  'testimonials',
  'get-started',
  'book-consultation',
  'contact',
  'privacy',
];

function parseHash(estates: Estate[]): { route: PageRoute; estateSlug: string } {
  const defaultSlug = estates[0]?.slug || ESTATES[0].slug;
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) {
    return { route: 'home', estateSlug: defaultSlug };
  }
  const [segment, param] = raw.split('/');
  if (segment === 'offers' && param) {
    return {
      route: 'estate-detail',
      estateSlug: param,
    };
  }
  if (segment === 'estate-detail') {
    return {
      route: 'estate-detail',
      estateSlug: param || defaultSlug,
    };
  }
  if (VALID_ROUTES.includes(segment as PageRoute)) {
    return { route: segment as PageRoute, estateSlug: defaultSlug };
  }
  return { route: 'home', estateSlug: defaultSlug };
}

export default function App() {
  const [estates, setEstates] = useState<Estate[]>(ESTATES);
  const initial = parseHash(ESTATES);
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(initial.route);
  const [selectedEstateSlug, setSelectedEstateSlug] = useState<string>(initial.estateSlug);
  const [mediaContent, setMediaContent] = useState<MediaModalContent | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchEstatesFromSheet().then((loaded) => {
      if (active && loaded.length > 0) {
        setEstates(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHash(estates);
      setCurrentRoute(next.route);
      setSelectedEstateSlug(next.estateSlug);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [estates]);

  const handleNavigate = (route: PageRoute, estateSlug?: string) => {
    const targetSlug = estateSlug || selectedEstateSlug || ESTATES[0].slug;
    if (route === 'estate-detail') {
      setSelectedEstateSlug(targetSlug);
      window.location.hash = `#/offers/${targetSlug}`;
    } else {
      window.location.hash = route === 'home' ? '#/' : `#/${route}`;
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-sans">
      <Header currentRoute={currentRoute} estates={estates} onNavigate={handleNavigate} />

      <main className="flex-1 w-full pt-16 lg:pt-20 bg-surface">
        {currentRoute === 'home' && (
          <HomePage estates={estates} onNavigate={handleNavigate} onOpenMedia={setMediaContent} />
        )}
        {currentRoute === 'about' && (
          <AboutPage onNavigate={handleNavigate} onOpenMedia={setMediaContent} />
        )}
        {currentRoute === 'offers' && (
          <CurrentOffersPage
            estates={estates}
            onNavigate={handleNavigate}
            onShowToast={setToastMessage}
          />
        )}
        {currentRoute === 'estate-detail' && (
          <EstateDetailPage
            estates={estates}
            estateSlug={selectedEstateSlug}
            onNavigate={handleNavigate}
            onOpenMedia={setMediaContent}
            onShowToast={setToastMessage}
          />
        )}
        {currentRoute === 'book' && (
          <TheBookPage onNavigate={handleNavigate} onShowToast={setToastMessage} />
        )}
        {currentRoute === 'testimonials' && (
          <TestimonialsPage
            onNavigate={handleNavigate}
            onOpenMedia={setMediaContent}
            onShowToast={setToastMessage}
          />
        )}
        {currentRoute === 'get-started' && (
          <GetStartedPage onNavigate={handleNavigate} onShowToast={setToastMessage} />
        )}
        {currentRoute === 'book-consultation' && (
          <BookConsultationPage onNavigate={handleNavigate} onShowToast={setToastMessage} />
        )}
        {currentRoute === 'contact' && (
          <ContactPage onNavigate={handleNavigate} onShowToast={setToastMessage} />
        )}
        {currentRoute === 'privacy' && <PrivacyPolicyPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <MediaModal
        content={mediaContent}
        onClose={() => setMediaContent(null)}
        onNavigate={handleNavigate}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
      <OfflineIndicator />
    </div>
  );
}
