import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Estate, IMAGES, PageRoute, buildWhatsAppUrl } from '../data/kayaData';
import { SafeImage } from './SafeImage';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  currentRoute: PageRoute;
  estates: Estate[];
  onNavigate: (route: PageRoute, estateSlug?: string) => void;
}

const NAV_LINKS: { label: string; route: PageRoute; hasEstatesMenu?: boolean }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About', route: 'about' },
  { label: 'Estates', route: 'offers', hasEstatesMenu: true },
  { label: 'The Book', route: 'book' },
  { label: 'Stories', route: 'testimonials' },
  { label: 'Get Started', route: 'get-started' },
  { label: 'Contact', route: 'contact' },
];

function formatMillions(price: number): string {
  const m = price / 1000000;
  return `₦${Number.isInteger(m) ? m : m.toFixed(1)}M`;
}

export function Header({ currentRoute, estates, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [estatesMenuOpen, setEstatesMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const closeTimerRef = useRef<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setEstatesMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setEstatesMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNav = (route: PageRoute, estateSlug?: string) => {
    setMobileMenuOpen(false);
    setEstatesMenuOpen(false);
    onNavigate(route, estateSlug);
  };

  const openEstatesMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setEstatesMenuOpen(true);
  };

  const scheduleCloseEstatesMenu = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setEstatesMenuOpen(false);
    }, 160);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
          scrolled ? 'lg:pt-3 lg:px-6' : 'pt-0 px-0'
        }`}
      >
        <div
          className={`relative mx-auto transition-all duration-300 ease-out ${
            scrolled
              ? 'max-w-7xl lg:rounded-2xl bg-surface-container-lowest/92 backdrop-blur-2xl shadow-[0_12px_36px_rgba(1,45,29,0.10)] border-b lg:border border-primary/[0.08]'
              : 'w-full bg-surface/88 backdrop-blur-xl border-b border-primary/[0.06] shadow-[0_1px_12px_rgba(1,45,29,0.03)]'
          }`}
        >
          {/* Subtle top warm-gold architectural hairline */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-secondary-fixed-dim/80 to-transparent transition-opacity duration-300 ${
              scrolled ? 'lg:rounded-t-2xl opacity-100' : 'opacity-70'
            }`}
          />

          <div className="h-16 lg:h-[74px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
            {/* Zone 1: Brand Mark (and mobile drawer trigger) */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full text-primary hover:bg-primary/[0.06] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[24px]">
                  {mobileMenuOpen ? 'close' : 'menu'}
                </span>
              </button>
              <button
                type="button"
                aria-label="Kaya Properties Home"
                onClick={() => handleNav('home')}
                className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1 transition-transform duration-200 hover:opacity-90 cursor-pointer"
              >
                <SafeImage
                  src={IMAGES.logo}
                  alt="Kaya Properties"
                  className="h-8 sm:h-9 lg:h-10 w-auto object-contain"
                  fallbackLabel="Kaya Properties"
                />
              </button>
            </div>

            {/* Zone 2: Editorial Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  currentRoute === item.route ||
                  (item.route === 'offers' && currentRoute === 'estate-detail');

                if (item.hasEstatesMenu) {
                  return (
                    <div
                      key={item.route}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={openEstatesMenu}
                      onMouseLeave={scheduleCloseEstatesMenu}
                    >
                      <button
                        type="button"
                        onClick={() => handleNav('offers')}
                        onFocus={openEstatesMenu}
                        aria-current={isActive ? 'page' : undefined}
                        aria-expanded={estatesMenuOpen}
                        aria-haspopup="menu"
                        className={`relative inline-flex items-center gap-1 py-2 text-[13.5px] tracking-[0.015em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer group ${
                          isActive
                            ? 'text-primary font-semibold'
                            : 'text-on-surface-variant font-medium hover:text-primary'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span
                          className={`material-symbols-outlined text-[16px] transition-transform duration-200 ${
                            estatesMenuOpen ? 'rotate-180 text-secondary' : 'opacity-70'
                          }`}
                        >
                          expand_more
                        </span>
                        {isActive ? (
                          <motion.span
                            layoutId="kaya-nav-active-underline"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-primary via-secondary-fixed-dim to-primary"
                          />
                        ) : (
                          <span className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full bg-secondary-fixed-dim scale-x-0 origin-center transition-transform duration-200 group-hover:scale-x-100" />
                        )}
                      </button>

                      {/* Editorial Estates Mega-Preview Panel */}
                      <AnimatePresence>
                        {estatesMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                            role="menu"
                            className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[560px] z-50"
                          >
                            <div className="rounded-2xl bg-surface-container-lowest/98 backdrop-blur-2xl shadow-[0_24px_60px_rgba(1,45,29,0.16)] border border-primary/[0.08] overflow-hidden">
                              <div className="px-5 py-3.5 bg-surface-container-low/70 border-b border-primary/[0.06] flex items-center justify-between">
                                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                                  Verified Lagos Portfolio
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleNav('offers')}
                                  className="text-xs font-semibold text-primary hover:text-secondary inline-flex items-center gap-1 transition-colors cursor-pointer"
                                >
                                  <span>View All {estates.length} Estates</span>
                                  <span className="material-symbols-outlined text-[15px]">
                                    arrow_forward
                                  </span>
                                </button>
                              </div>

                              <div className="p-3 grid grid-cols-2 gap-2">
                                {estates.slice(0, 4).map((estate) => (
                                  <button
                                    key={estate.slug}
                                    type="button"
                                    role="menuitem"
                                    onClick={() => handleNav('estate-detail', estate.slug)}
                                    className="group/item flex items-center gap-3 p-2.5 rounded-xl text-left hover:bg-surface-container-low transition-colors cursor-pointer"
                                  >
                                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-surface-container shrink-0">
                                      <SafeImage
                                        src={estate.image}
                                        alt={estate.name}
                                        className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-300"
                                        fallbackLabel={estate.name}
                                      />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className="font-serif text-[14.5px] font-semibold text-primary group-hover/item:text-secondary transition-colors truncate">
                                        {estate.name}
                                      </p>
                                      <p className="text-[11.5px] text-on-surface-variant truncate mt-0.5">
                                        {estate.location}
                                      </p>
                                      <p className="text-[11.5px] font-semibold text-primary tabular-nums mt-0.5">
                                        From {formatMillions(estate.startingPrice)} · {estate.titleStatus.split(' ')[0]}
                                      </p>
                                    </div>
                                  </button>
                                ))}
                              </div>

                              <div className="px-5 py-3 bg-primary text-on-primary flex items-center justify-between gap-4">
                                <span className="text-xs text-primary-fixed">
                                  Need help comparing corridors &amp; title documents?
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleNav('get-started')}
                                  className="text-xs font-semibold text-secondary-fixed hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  <span>Match My Budget</span>
                                  <span className="material-symbols-outlined text-[14px]">
                                    east
                                  </span>
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 text-[13.5px] tracking-[0.015em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer group ${
                      isActive
                        ? 'text-primary font-semibold'
                        : 'text-on-surface-variant font-medium hover:text-primary'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="kaya-nav-active-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-primary via-secondary-fixed-dim to-primary"
                      />
                    ) : (
                      <span className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full bg-secondary-fixed-dim scale-x-0 origin-center transition-transform duration-200 group-hover:scale-x-100" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Primary Action */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <PWAInstallButton variant="header" />
              <a
                href={buildWhatsAppUrl(
                  'Hello Kaya Properties, I have a question about Lagos land ownership.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full text-primary hover:bg-primary/[0.06] transition-colors"
              >
                <span className="material-symbols-outlined text-[22px]">chat</span>
              </a>
              <button
                type="button"
                onClick={() => handleNav('book-consultation')}
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-primary text-on-primary hover:bg-primary-container px-4 sm:px-5 lg:px-6 py-2.5 text-xs sm:text-[13.5px] font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 transition-all duration-200 shadow-[0_4px_16px_rgba(1,45,29,0.18)] hover:shadow-[0_8px_24px_rgba(1,45,29,0.28)] ring-1 ring-secondary-fixed/25 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span>Book a Consultation</span>
                <span className="material-symbols-outlined text-[16px] text-secondary-fixed transition-transform duration-200 group-hover:translate-x-0.5 hidden sm:inline">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          {/* Subtle gold scroll-progress rail along the bottom hairline */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden ${
              scrolled ? 'lg:rounded-b-2xl' : ''
            }`}
          >
            <div
              className="h-full w-full origin-left bg-gradient-to-r from-primary via-secondary-fixed-dim to-secondary transition-transform duration-150 ease-out"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        </div>
      </header>

      {/* Editorial Mobile Slide-Over Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-primary/40 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation drawer"
              className="relative z-10 w-[86%] max-w-sm h-full bg-surface-container-lowest shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Drawer Header */}
                <div className="h-16 px-5 flex items-center justify-between border-b border-primary/[0.08]">
                  <SafeImage
                    src={IMAGES.logo}
                    alt="Kaya Properties"
                    className="h-8 w-auto object-contain"
                    fallbackLabel="Kaya Properties"
                  />
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-primary hover:bg-surface-container transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[22px]">close</span>
                  </button>
                </div>

                {/* Editorial Serif Links */}
                <div className="px-5 py-6 divide-y divide-primary/[0.06]">
                  {NAV_LINKS.map((item, idx) => {
                    const isActive =
                      currentRoute === item.route ||
                      (item.route === 'offers' && currentRoute === 'estate-detail');
                    return (
                      <button
                        key={item.route}
                        type="button"
                        onClick={() => handleNav(item.route)}
                        className={`w-full py-3.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          isActive ? 'text-primary' : 'text-on-surface hover:text-primary'
                        }`}
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="text-[11px] font-semibold text-secondary tabular-nums">
                            0{idx + 1}
                          </span>
                          <span
                            className={`font-serif text-[20px] leading-snug ${
                              isActive ? 'font-semibold' : 'font-medium'
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>
                        <span
                          className={`material-symbols-outlined text-[18px] ${
                            isActive ? 'text-secondary' : 'text-outline'
                          }`}
                        >
                          {isActive ? 'east' : 'chevron_right'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Featured Estates Strip */}
                {estates.length > 0 && (
                  <div className="px-5 pb-6 space-y-2.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                      Featured Estates
                    </p>
                    <div className="space-y-2">
                      {estates.slice(0, 3).map((estate) => (
                        <button
                          key={estate.slug}
                          type="button"
                          onClick={() => handleNav('estate-detail', estate.slug)}
                          className="w-full flex items-center gap-3 p-2 rounded-xl bg-surface-container-low hover:bg-primary-fixed/40 transition-colors text-left cursor-pointer"
                        >
                          <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-surface-container">
                            <SafeImage
                              src={estate.image}
                              alt={estate.name}
                              className="w-full h-full object-cover"
                              fallbackLabel={estate.name}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-primary truncate">
                              {estate.name}
                            </p>
                            <p className="text-xs text-on-surface-variant tabular-nums truncate">
                              {estate.location} · From {formatMillions(estate.startingPrice)}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Drawer Footer Actions */}
              <div className="p-5 bg-surface-container-low/80 border-t border-primary/[0.08] space-y-2.5">
                <PWAInstallButton variant="drawer" />
                <button
                  type="button"
                  onClick={() => handleNav('book-consultation')}
                  className="w-full py-3.5 px-5 rounded-full bg-primary text-on-primary hover:bg-primary-container text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span>Book 1-on-1 Consultation</span>
                  <span className="material-symbols-outlined text-[18px] text-secondary-fixed">
                    arrow_forward
                  </span>
                </button>
                <a
                  href="tel:+2348005292776"
                  className="w-full py-2.5 rounded-full bg-surface-container-lowest text-primary border border-primary/10 text-xs font-semibold text-center block tabular-nums"
                >
                  Call Advisory Desk · +234 800 529 2776
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Refined Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 w-full z-40 bg-surface-container-lowest/95 backdrop-blur-2xl shadow-[0_-6px_24px_rgba(1,45,29,0.08)] border-t border-primary/[0.08]"
      >
        <div className="flex justify-around items-center h-16 px-2">
          {[
            { label: 'Home', route: 'home' as PageRoute, icon: 'home' },
            { label: 'Estates', route: 'offers' as PageRoute, icon: 'real_estate_agent' },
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
                className={`relative flex flex-col items-center justify-center w-14 h-full transition-colors cursor-pointer ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 left-3 right-3 h-[2px] rounded-b-full bg-gradient-to-r from-primary via-secondary-fixed-dim to-primary" />
                )}
                <span
                  className={`material-symbols-outlined text-[22px] ${
                    isActive ? 'material-symbols-filled' : ''
                  }`}
                >
                  {tab.icon}
                </span>
                <span className="text-[11px] leading-tight tracking-tight mt-0.5">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
