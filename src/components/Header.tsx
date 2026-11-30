import { useState } from 'react';
import { IMAGES, PageRoute, buildWhatsAppUrl } from '../data/kayaData';
import { SafeImage } from './SafeImage';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, estateSlug?: string) => void;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About Kaya', route: 'about' },
  { label: 'Current Offers', route: 'offers' },
  { label: 'The Book', route: 'book' },
  { label: 'Testimonials', route: 'testimonials' },
  { label: 'Get Started', route: 'get-started' },
  { label: 'Contact', route: 'contact' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-16 lg:h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Mobile Menu Trigger + Brand Mark */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full text-primary hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
            <button
              type="button"
              aria-label="Kaya Properties Home"
              onClick={() => handleNav('home')}
              className="flex items-center shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1 cursor-pointer"
            >
              <SafeImage
                src={IMAGES.logo}
                alt="Kaya Properties"
                className="h-9 lg:h-11 w-auto object-contain"
                fallbackLabel="Kaya Properties"
              />
            </button>
          </div>

          {/* Zone 2: Primary Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                currentRoute === item.route ||
                (item.route === 'offers' && currentRoute === 'estate-detail');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 border-b-2 ${
                    isActive
                      ? 'text-primary font-semibold border-primary'
                      : 'text-on-surface-variant font-medium border-transparent hover:text-on-surface hover:border-outline-variant'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <PWAInstallButton variant="header" />
            <a
              href={buildWhatsAppUrl('Hello Kaya Properties, I have a question about Lagos land ownership.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full text-primary hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">chat</span>
            </a>
            <button
              type="button"
              onClick={() => handleNav('book-consultation')}
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary hover:bg-primary-container px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-sm cursor-pointer"
            >
              Book a Consultation
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/30 shadow-xl px-6 py-5 space-y-2">
            <div className="grid grid-cols-1 gap-1">
              {NAV_LINKS.map((item) => {
                const isActive =
                  currentRoute === item.route ||
                  (item.route === 'offers' && currentRoute === 'estate-detail');
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-primary-fixed text-primary'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                  </button>
                );
              })}
            </div>
            <div className="pt-3 border-t border-outline-variant/20 flex flex-col gap-2">
              <PWAInstallButton variant="drawer" />
              <button
                type="button"
                onClick={() => handleNav('book-consultation')}
                className="w-full py-3 rounded-full bg-primary text-on-primary text-sm font-semibold"
              >
                Book 1-on-1 Consultation
              </button>
              <a
                href="tel:+2348005292776"
                className="w-full py-2.5 rounded-full bg-surface-container-low text-primary text-sm font-semibold text-center"
              >
                Call Advisory Desk: +234 800 529 2776
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Tab Bar matching Stitch Mobile Shell */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 w-full z-40 bg-surface/95 backdrop-blur-xl shadow-[0_-4px_16px_rgba(27,67,50,0.08)] border-t border-outline-variant/20"
      >
        <div className="flex justify-around items-center h-16 px-2">
          {[
            { label: 'Home', route: 'home' as PageRoute, icon: 'home' },
            { label: 'Offers', route: 'offers' as PageRoute, icon: 'real_estate_agent' },
            { label: 'Stories', route: 'testimonials' as PageRoute, icon: 'recommend' },
            { label: 'About', route: 'about' as PageRoute, icon: 'park' },
            { label: 'Contact', route: 'contact' as PageRoute, icon: 'support_agent' },
          ].map((tab) => {
            const isActive =
              currentRoute === tab.route ||
              (tab.route === 'offers' && currentRoute === 'estate-detail');
            return (
              <button
                key={tab.route}
                type="button"
                onClick={() => handleNav(tab.route)}
                className={`flex flex-col items-center justify-center w-14 h-12 rounded-lg transition-colors ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[22px] ${
                    isActive ? 'material-symbols-filled' : ''
                  }`}
                >
                  {tab.icon}
                </span>
                <span className="text-[11px] leading-tight tracking-tight">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
