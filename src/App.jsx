import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { APIProvider } from '@vis.gl/react-google-maps';
import { PlatformProvider } from './context/PlatformContext.jsx';
import { SiteLayout } from './components/layout/SiteLayout.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { BookingPage } from './pages/BookingPage.jsx';
import { ServicesIndexPage } from './pages/ServicesIndexPage.jsx';
import { ServiceDetailPage } from './pages/ServiceDetailPage.jsx';
import { DestinationsIndexPage } from './pages/DestinationsIndexPage.jsx';
import { DestinationDetailPage } from './pages/DestinationDetailPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { FaqPage } from './pages/FaqPage.jsx';
import { AdminPage } from './pages/AdminPage.jsx';
import { ArticlesIndexPage } from './pages/ArticlesIndexPage.jsx';
import { ArticleDetailPage } from './pages/ArticleDetailPage.jsx';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function MapsShell({ apiKey, children }) {
  if (!apiKey) {
    return <>{children}</>;
  }
  return (
    <APIProvider apiKey={apiKey} language="en-GB" region="GB">
      {children}
    </APIProvider>
  );
}

export default function App() {
  const mapsApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();
  const mapsEnabled = mapsApiKey.length > 0 && mapsApiKey !== 'MY_GOOGLE_MAPS_API_KEY';
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handler = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  return (
    <PlatformProvider>
      <MapsShell apiKey={mapsEnabled ? mapsApiKey : ''}>
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <ScrollToTop />
        <SiteLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/book" element={<BookingPage mapsEnabled={mapsEnabled} />} />
            <Route path="/services" element={<ServicesIndexPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/destinations" element={<DestinationsIndexPage />} />
            <Route
              path="/destinations/:slug"
              element={<DestinationDetailPage mapsEnabled={mapsEnabled} />}
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/articles" element={<ArticlesIndexPage />} />
            <Route path="/articles/:slug" element={<ArticleDetailPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route
              path="*"
              element={
                <div className="max-w-2xl mx-auto px-4 py-20 text-center">
                  <h1 className="font-display text-3xl font-bold text-slate-900">
                    Page Not Found
                  </h1>
                  <p className="mt-3 text-sm text-slate-600">
                    The page you requested could not be found. Return home or explore our UK destinations.
                  </p>
                  <div className="mt-6 flex justify-center gap-4">
                    <Link
                      to="/"
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg"
                    >
                      Homepage
                    </Link>
                    <Link
                      to="/book"
                      className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 rounded-lg"
                    >
                      Request a Quote
                    </Link>
                  </div>
                </div>
              }
            />
          </Routes>
        </SiteLayout>
      </MapsShell>
    </PlatformProvider>
  );
}
