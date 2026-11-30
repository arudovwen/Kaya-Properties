import { IMAGES, PageRoute, buildWhatsAppUrl } from '../data/kayaData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <>
      <footer className="w-full bg-primary-container text-on-primary py-12 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">
            <div className="space-y-4">
              <button
                type="button"
                aria-label="Kaya Properties Home"
                onClick={() => onNavigate('home')}
                className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed rounded cursor-pointer"
              >
                <SafeImage
                  src={IMAGES.logoLight}
                  alt="Kaya Properties"
                  className="h-11 w-auto object-contain"
                  fallbackLabel="Kaya Properties"
                />
              </button>
              <p className="text-sm text-primary-fixed leading-relaxed">
                Eco-conscious, education-led land estate and real estate advisory in Lagos, Nigeria.
              </p>
              <p className="text-sm italic text-secondary-fixed-dim">
                More information, same land, see you in the next video.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-base font-semibold text-secondary-fixed">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Home', route: 'home' as PageRoute },
                  { label: 'About Kaya', route: 'about' as PageRoute },
                  { label: 'Current Offers', route: 'offers' as PageRoute },
                  { label: 'The Book', route: 'book' as PageRoute },
                  { label: 'Testimonials', route: 'testimonials' as PageRoute },
                  { label: 'Get Started', route: 'get-started' as PageRoute },
                  { label: 'Contact', route: 'contact' as PageRoute },
                ].map((link) => (
                  <li key={link.route}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.route)}
                      className="text-primary-fixed hover:text-secondary-fixed transition-colors cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-base font-semibold text-secondary-fixed">Lagos Office</h4>
              <div className="space-y-2.5 text-sm text-primary-fixed">
                <p className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] text-secondary-fixed shrink-0 mt-0.5">
                    location_on
                  </span>
                  <span>Plot 14, Admiralty Way, Lekki Phase 1, Lagos, Nigeria</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-secondary-fixed shrink-0">
                    call
                  </span>
                  <a href="tel:+2348005292776" className="hover:text-secondary-fixed transition-colors">
                    +234 800 529 2776
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-secondary-fixed shrink-0">
                    mail
                  </span>
                  <a
                    href="mailto:advisory@kayaproperties.ng"
                    className="hover:text-secondary-fixed transition-colors"
                  >
                    advisory@kayaproperties.ng
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-base font-semibold text-secondary-fixed">Connect</h4>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Instagram', icon: 'photo_camera', href: 'https://instagram.com' },
                  { label: 'TikTok', icon: 'music_note', href: 'https://tiktok.com' },
                  { label: 'X', icon: 'public', href: 'https://x.com' },
                  { label: 'YouTube', icon: 'play_circle', href: 'https://youtube.com' },
                  {
                    label: 'WhatsApp',
                    icon: 'chat',
                    href: buildWhatsAppUrl('Hello Kaya Properties!'),
                  },
                ].map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary-fixed hover:text-secondary-fixed transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">{social.icon}</span>
                      <span>{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-on-primary-container">
            <p>© 2025 Kaya Properties &amp; Investment. All rights reserved.</p>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="text-primary-fixed hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Nigeria Data Protection (NDPR) Privacy Policy
            </button>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA on tablet/desktop */}
      <a
        aria-label="Chat on WhatsApp"
        href={buildWhatsAppUrl('Hello Kaya Properties, I would like to ask about verified land in Lagos.')}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container px-5 py-3.5 shadow-[0_8px_24px_rgba(27,67,50,0.24)] transition-all"
      >
        <span className="material-symbols-outlined text-[22px]">chat</span>
        <span className="text-sm font-semibold">WhatsApp</span>
      </a>
    </>
  );
}
