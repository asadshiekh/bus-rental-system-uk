import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { usePlatformCatalog } from '../../context/PlatformContext.jsx';

export function SiteLayout({ children }) {
  const { services, destinations, siteContent } = usePlatformCatalog();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors underline-offset-8 ${
      isActive ? 'text-blue-700 underline' : 'text-slate-600 hover:text-slate-900 hover:underline'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: Zone 1 (Wordmark) — Zone 2 (5 single-line nav links) — Zone 3 (1 primary CTA) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Albion Coachways
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>
            <NavLink to="/destinations" className={navLinkClass}>
              Destinations
            </NavLink>
            <NavLink to="/articles" className={navLinkClass}>
              Guides
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/faq" className={navLinkClass}>
              FAQ
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Get Your Free Quote
            </Link>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            {[
              { to: '/services', label: 'Services' },
              { to: '/destinations', label: 'Destinations' },
              { to: '/articles', label: 'Guides' },
              { to: '/about', label: 'About' },
              { to: '/faq', label: 'FAQ' },
              { to: '/contact', label: 'Contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/book"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center mt-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
            >
              Get Your Free Quote
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
            <div>
              <Link
                to="/"
                className="font-display text-lg font-bold tracking-tight text-white inline-block"
              >
                Albion Coachways
              </Link>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-xs">
                UK-wide bus, minibus, and executive coach quotation platform serving private groups,
                schools, corporate planners, and inbound tour operators.
              </p>
              <div className="mt-4 space-y-1 text-xs text-slate-400">
                <p>Tel (Demo): {siteContent.support_phone || '+44 (0) 20 7946 0192'}</p>
                <p>Email: {siteContent.support_email || 'bookings@albioncoachways.co.uk'}</p>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-white tracking-wide mb-4">
                Bus &amp; Coach Services
              </h2>
              <ul className="space-y-2 text-sm">
                {services.slice(0, 6).map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/services"
                    className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                  >
                    View all 10 services
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-white tracking-wide mb-4">
                Popular UK Cities
              </h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {destinations.slice(0, 10).map((dest) => (
                  <li key={dest.slug}>
                    <Link
                      to={`/destinations/${dest.slug}`}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {dest.name}
                    </Link>
                  </li>
                ))}
                <li className="col-span-2 pt-1">
                  <Link
                    to="/destinations"
                    className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                  >
                    All 15 UK destinations
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-white tracking-wide mb-4">
                Platform &amp; Support
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/book" className="text-slate-400 hover:text-white transition-colors">
                    Request a Quotation
                  </Link>
                </li>
                <li>
                  <Link to="/book#lookup" className="text-slate-400 hover:text-white transition-colors">
                    Check Quote Status
                  </Link>
                </li>
                <li>
                  <Link to="/articles" className="text-slate-400 hover:text-white transition-colors">
                    Travel Guides &amp; Articles (54)
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                    About Us &amp; Standards
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-slate-400 hover:text-white transition-colors">
                    Frequently Asked Questions
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                    Contact Operations Desk
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="text-slate-400 hover:text-white transition-colors">
                    Admin Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              &copy; {new Date().getFullYear()} Albion Coachways. Commercial UK quotation platform.
              All bookings are subject to written availability confirmation.
            </p>
            <p>
              Google Maps features subject to{' '}
              <a
                href="https://maps.google.com/help/terms_maps/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
              >
                Google Maps End User Terms
              </a>
              .
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
