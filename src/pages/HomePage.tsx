import { useState } from 'react';
import {
  Estate,
  IMAGES,
  PageRoute,
  SAFETY_CHECKLIST_ITEMS,
  buildWhatsAppUrl,
} from '../data/kayaData';
import { SafeImage } from '../components/SafeImage';
import { MediaModalContent } from '../components/MediaModal';

interface HomePageProps {
  estates: Estate[];
  onNavigate: (route: PageRoute, estateSlug?: string) => void;
  onOpenMedia: (content: MediaModalContent) => void;
}

function formatCompactNaira(amount: number): string {
  if (amount >= 1000000) {
    const millions = amount / 1000000;
    return `₦${Number.isInteger(millions) ? millions : millions.toFixed(1)}M`;
  }
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function HomePage({ estates, onNavigate, onOpenMedia }: HomePageProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(
    SAFETY_CHECKLIST_ITEMS.filter((i) => i.defaultChecked).map((i) => i.id)
  );

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPct = Math.round((checkedIds.length / SAFETY_CHECKLIST_ITEMS.length) * 100);

  const featuredEstates = estates.slice(0, 3);
  const homeOfferMeta: Record<string, { badge: string; priceLabel: string; sizeLabel: string; tone: string }> = {
    'ibile-garden-city': {
      badge: 'C of O in Progress',
      priceLabel: '₦4.5M',
      sizeLabel: '500 sqm',
      tone: 'bg-primary-fixed text-on-primary-fixed',
    },
    'gafford-estate-shapati': {
      badge: 'Governor’s Consent',
      priceLabel: '₦12.0M',
      sizeLabel: '600 sqm',
      tone: 'bg-secondary-container text-on-secondary-fixed',
    },
    'solace-garden-estate': {
      badge: 'Excision Verified',
      priceLabel: '₦7.2M',
      sizeLabel: '500 sqm',
      tone: 'bg-primary-fixed text-on-primary-fixed',
    },
  };

  const openEllaVideo = () => {
    onOpenMedia({
      title: 'Meet Ella, Lead Land Advisor — 2-Min Welcome',
      subtitle: 'Kaya Properties & Investment · Lekki Phase 1',
      duration: '02:14',
      image: IMAGES.ellaHomePortrait,
      highlights: [
        '00:00 — Why education before transaction protects first-time and diaspora buyers.',
        '00:45 — How we chart every perimeter coordinate directly at Alausa Land Registry.',
        '01:28 — Walking dry table land in Epe & Ibeju-Lekki with zero omo-onile pressure.',
        '01:55 — How to book a live unedited WhatsApp video inspection from anywhere.',
      ],
      ctaLabel: 'Book a 1-on-1 Consultation',
      ctaRoute: 'book-consultation',
    });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden py-12 lg:py-24">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                <span>Let’s talk land · Lagos &amp; Diaspora Advisory</span>
              </div>

              <h1 className="font-serif text-[36px] leading-[44px] sm:text-[48px] sm:leading-[56px] lg:text-[56px] lg:leading-[64px] font-semibold tracking-[-0.02em] text-on-surface text-balance">
                Safe, Smart Land Ownership in Lagos &amp; the Diaspora.
              </h1>

              <p className="text-lg leading-relaxed text-on-surface-variant max-w-xl">
                Eco-conscious, education-led real estate advisory. We verify every title, walk every
                boundary, and guide you from first question to Certificate of Occupancy—without the
                pressure.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('book-consultation')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container px-8 py-4 text-sm font-semibold shadow-md transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Book a Consultation</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
                <a
                  href={buildWhatsAppUrl('Hello Ella, I would like to ask about safe land ownership in Lagos.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed-dim px-8 py-4 text-sm font-semibold shadow-sm transition-all whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-xl bg-surface-container-lowest p-4 shadow-xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-primary-container">
                  <SafeImage
                    src={IMAGES.ellaHomePortrait}
                    alt="Ella, Lead Land Advisor at Kaya Properties in a sunlit modern Lagos office"
                    className="w-full h-full object-cover"
                    fallbackLabel="Meet Ella, Lead Land Advisor"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/25 to-transparent" />
                  <button
                    type="button"
                    aria-label="Play welcome video from Ella"
                    onClick={openEllaVideo}
                    className="absolute inset-0 flex flex-col items-center justify-center group focus-visible:outline-none cursor-pointer"
                  >
                    <span className="w-16 h-16 rounded-full bg-surface-container-lowest/95 text-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined material-symbols-filled text-[32px]">
                        play_arrow
                      </span>
                    </span>
                  </button>
                  <div className="absolute bottom-5 left-5 right-5 text-on-primary pointer-events-none">
                    <span className="inline-block rounded-md bg-secondary-container text-on-secondary-fixed px-2.5 py-1 text-xs font-semibold mb-2">
                      2-Min Welcome
                    </span>
                    <p className="font-serif text-[22px] leading-[30px] font-medium text-on-primary">
                      Meet Ella, Lead Land Advisor
                    </p>
                    <p className="text-sm text-primary-fixed mt-1">
                      “More information, same land—let’s make your Lagos investment stress-free.”
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof Metrics Bar */}
      <section className="w-full bg-surface-container-low py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-1">
              <p className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary tabular-nums">
                14+
              </p>
              <p className="text-sm font-semibold text-on-surface-variant">Verified Estates</p>
            </div>
            <div className="space-y-1">
              <p className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary tabular-nums">
                620+
              </p>
              <p className="text-sm font-semibold text-on-surface-variant">Happy Landowners</p>
            </div>
            <div className="space-y-1">
              <p className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary tabular-nums">
                8 Yrs
              </p>
              <p className="text-sm font-semibold text-on-surface-variant">Years of Advisory</p>
            </div>
            <div className="space-y-1">
              <p className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary tabular-nums">
                100%
              </p>
              <p className="text-sm font-semibold text-on-surface-variant">Title Due Diligence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Current Offers Preview */}
      <section className="w-full py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-surface-tint">
                Current Offers
              </span>
              <h2 className="font-serif text-[30px] sm:text-[40px] leading-tight font-semibold text-on-surface">
                Verified Estates Ready for Allocation
              </h2>
              <p className="text-base text-on-surface-variant">
                Every estate is physically inspected, eco-planned with green buffers, and backed by
                verifiable Lagos State documentation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('offers')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-surface-tint transition-colors shrink-0 cursor-pointer"
            >
              <span>Explore all offers</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEstates.map((estate) => {
              const meta = homeOfferMeta[estate.slug] || {
                badge: estate.titleStatus,
                priceLabel: formatCompactNaira(estate.startingPrice),
                sizeLabel: estate.plotSizesLabel.split('/')[0]?.trim() || '500 sqm',
                tone:
                  estate.badgeTone === 'gold'
                    ? 'bg-secondary-container text-on-secondary-fixed'
                    : 'bg-primary-fixed text-on-primary-fixed',
              };
              const displayPrice = formatCompactNaira(estate.startingPrice);
              return (
                <article
                  key={estate.slug}
                  className="group flex flex-col rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-shadow overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-container">
                    <SafeImage
                      src={estate.homeImage}
                      alt={estate.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      fallbackLabel={estate.name}
                    />
                    <span
                      className={`absolute top-4 left-4 rounded-md px-3 py-1 text-xs font-semibold ${meta.tone}`}
                    >
                      {meta.badge}
                    </span>
                  </div>
                  <div className="flex flex-col flex-1 p-6 justify-between space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-on-surface-variant text-sm">
                        <span className="material-symbols-outlined text-[16px] text-primary">
                          location_on
                        </span>
                        <span>{estate.location}</span>
                      </div>
                      <h3 className="font-serif text-[22px] leading-[30px] font-medium text-on-surface">
                        {estate.name}
                      </h3>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg bg-surface-container-low px-4 py-3">
                        <div>
                          <p className="text-xs font-semibold text-on-surface-variant">Plot Size</p>
                          <p className="text-base font-semibold text-on-surface tabular-nums">
                            {meta.sizeLabel}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-semibold text-on-surface-variant">
                            Starting From
                          </p>
                          <p className="text-base font-semibold text-primary tabular-nums">
                            {displayPrice}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('estate-detail', estate.slug)}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container py-3 text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <span>View offer</span>
                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full bg-surface-container-low py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-surface-tint">
              How It Works
            </span>
            <h2 className="font-serif text-[30px] sm:text-[40px] leading-tight font-semibold text-on-surface">
              Four Calm Steps to Ownership
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Consult',
                desc: 'Share your budget, timeline, and goals in a 1-on-1 discovery call—local or diaspora.',
                tone: 'bg-primary-fixed text-on-primary-fixed',
              },
              {
                step: '02',
                title: 'Choose Estate',
                desc: 'Review vetted estates with transparent title documents, survey plans, and payment options.',
                tone: 'bg-primary-fixed text-on-primary-fixed',
              },
              {
                step: '03',
                title: 'Inspect',
                desc: 'Visit in person or join a live, unedited WhatsApp video inspection with our field team.',
                tone: 'bg-primary-fixed text-on-primary-fixed',
              },
              {
                step: '04',
                title: 'Own',
                desc: 'Complete your allocation, receive your deed of assignment, and take physical possession.',
                tone: 'bg-secondary-container text-on-secondary-fixed',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-surface-container-lowest p-6 shadow-sm space-y-4"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-base font-semibold tabular-nums ${item.tone}`}
                >
                  {item.step}
                </div>
                <h3 className="font-serif text-[22px] font-medium text-on-surface">{item.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Land Safety Checklist */}
      <section className="w-full py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-surface-tint">
                Education First
              </span>
              <h2 className="font-serif text-[30px] sm:text-[40px] leading-tight font-semibold text-on-surface">
                Land Safety Checklist &amp; Red Flags to Watch For
              </h2>
              <p className="text-base text-on-surface-variant">
                Before you pay a deposit anywhere in Lagos, run through these non-negotiable
                checks. Tick each item you’ve verified to gauge your safety readiness.
              </p>

              <div className="rounded-xl bg-primary-fixed/50 p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-on-primary-fixed">
                    Safety Readiness
                  </span>
                  <span className="text-base font-semibold text-primary tabular-nums">
                    {checkedIds.length} / {SAFETY_CHECKLIST_ITEMS.length} Verified
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-lowest overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="text-sm text-on-primary-fixed-variant">
                  Not sure about a property you’re considering? Let our advisory team run an
                  independent check.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('book-consultation')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-surface-tint pt-1 cursor-pointer"
                >
                  <span>Check land safety with Kaya</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {SAFETY_CHECKLIST_ITEMS.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={isChecked}
                    className="w-full text-left flex items-start gap-4 rounded-xl bg-surface-container-lowest p-5 shadow-sm hover:shadow-md transition-all cursor-pointer"
                  >
                    <span
                      className={`mt-0.5 w-6 h-6 rounded flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-transparent border border-outline-variant'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">check</span>
                    </span>
                    <div className="space-y-1">
                      <p className="text-base font-semibold text-on-surface">{item.title}</p>
                      <p className="text-sm text-on-surface-variant">{item.redFlag}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* The Book Spotlight */}
      <section className="w-full bg-primary-container text-on-primary py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-64 sm:w-72 aspect-[3/4] rounded-xl bg-surface-container-lowest p-3 shadow-2xl -rotate-2 hover:rotate-0 transition-transform duration-300">
                <SafeImage
                  src={IMAGES.bookCoverHome}
                  alt="The Lagos Land Buyer's Guide hardcover book"
                  className="w-full h-full object-cover rounded-lg"
                  fallbackLabel="The Lagos Land Buyer's Guide"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block rounded-md bg-secondary-container text-on-secondary-fixed px-3.5 py-1 text-xs font-semibold">
                The Book
              </span>
              <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-on-primary">
                The Lagos Land Buyer’s Guide
              </h2>
              <p className="text-lg text-primary-fixed max-w-xl leading-relaxed">
                Everything we wish every first-time buyer and diaspora investor knew before buying
                land in Lagos. Plain-English breakdowns of titles, charting, Omo-Onile realities,
                and eco-conscious estate planning.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('book')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed-dim px-8 py-4 text-sm font-semibold shadow-md transition-colors cursor-pointer"
                >
                  <span>Get the Guide</span>
                  <span className="material-symbols-outlined text-[18px]">menu_book</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Stories Preview & Bottom CTA */}
      <section className="w-full py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-surface-tint">
                Client Stories
              </span>
              <h2 className="font-serif text-[30px] sm:text-[40px] leading-tight font-semibold text-on-surface">
                Trusted by Local &amp; Diaspora Buyers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('testimonials')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-surface-tint transition-colors shrink-0 cursor-pointer"
            >
              <span>Read all testimonials</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                label: 'First-time buyer',
                quote:
                  '“I was terrified of making a costly mistake with my first plot in Epe. Ella’s team walked me through the Alausa charting step by step. Zero pressure, complete clarity.”',
                name: 'Tunde A.',
                estate: 'Ibile Garden City',
                tone: 'text-primary',
              },
              {
                label: 'Diaspora',
                quote:
                  '“Buying from London felt risky until Kaya did a live video inspection of Shapati and sent every document for my lawyer to verify. My allocation happened right on schedule.”',
                name: 'Chidinma O.',
                estate: 'Gafford Estate Shapati',
                tone: 'text-secondary',
              },
              {
                label: 'Woman buyer',
                quote:
                  '“As a solo woman buyer, I wanted an advisory team that respected my questions. Kaya answered every single one with patience and gave me total peace of mind.”',
                name: 'Amina B.',
                estate: 'Solace Garden Estate',
                tone: 'text-primary',
              },
            ].map((story) => (
              <article
                key={story.name}
                className="rounded-xl bg-surface-container-lowest p-6 shadow-sm space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className={`text-xs font-semibold uppercase tracking-wider ${story.tone}`}>
                    {story.label}
                  </span>
                  <p className="text-base text-on-surface leading-relaxed">{story.quote}</p>
                </div>
                <div className="pt-2 border-t border-outline-variant/20">
                  <p className="text-base font-semibold text-on-surface">{story.name}</p>
                  <p className="text-sm text-on-surface-variant">{story.estate}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-xl bg-surface-container-low p-8 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-serif text-[28px] leading-[36px] font-medium text-on-surface">
                Ready to talk land with zero pressure?
              </h3>
              <p className="text-base text-on-surface-variant">
                Book a 1-on-1 advisory session or message us directly on WhatsApp to request
                verified estate dossiers.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('book-consultation')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container px-7 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Book a Consultation</span>
              </button>
              <a
                href={buildWhatsAppUrl('Hello Kaya Properties, please share verified estate dossiers.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed-dim px-7 py-3.5 text-sm font-semibold transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
