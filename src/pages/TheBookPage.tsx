import { FormEvent, useState } from 'react';
import { BOOK_CHAPTERS, IMAGES, PageRoute, buildWhatsAppUrl } from '../data/kayaData';
import { INTEGRATIONS, submitLead } from '../config/integrations';
import { SafeImage } from '../components/SafeImage';
import { ButtonSpinner } from '../components/ButtonSpinner';

interface TheBookPageProps {
  onNavigate: (route: PageRoute) => void;
  onShowToast: (message: string) => void;
}

const REVIEWS = [
  {
    quote:
      '“Chapter 3 alone saved me from buying a plot in Ibeju-Lekki that had an unresolved government acquisition issue. Worth every Naira.”',
    name: 'Tunde Adeyemi',
    meta: 'London, UK · Diaspora Buyer',
  },
  {
    quote:
      '“Clear, practical, and zero fluff. I finally understood the difference between Excision and Gazette before signing my Deed of Assignment.”',
    name: 'Chidinma Okafor',
    meta: 'Lekki, Lagos · First-Time Buyer',
  },
  {
    quote:
      '“Bought this for my husband and me in Houston. We used the Power of Attorney checklist and closed on two plots in Epe smoothly.”',
    name: 'Folake & Kunle B.',
    meta: 'Houston, TX · Diaspora Buyers',
  },
];

export function TheBookPage({ onNavigate, onShowToast }: TheBookPageProps) {
  const [sampleOpen, setSampleOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedGateway, setSelectedGateway] = useState('Selar');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [isCheckoutSubmitting, setIsCheckoutSubmitting] = useState(false);

  const [leadEmail, setLeadEmail] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [isLeadSubmitting, setIsLeadSubmitting] = useState(false);

  const primaryExternalCheckoutUrl =
    INTEGRATIONS.selarBookUrl || INTEGRATIONS.paystackBookUrl;

  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isCheckoutSubmitting || !buyerEmail.trim()) return;
    setIsCheckoutSubmitting(true);
    try {
      await submitLead('book-order', {
        buyerName: buyerName.trim(),
        buyerEmail: buyerEmail.trim(),
        gateway: selectedGateway,
        amount: 15000,
      });
      setCheckoutComplete(true);
      onShowToast(
        `Order confirmed via ${selectedGateway}! Digital PDF & e-book access sent to ${buyerEmail}.`
      );
    } finally {
      setIsCheckoutSubmitting(false);
    }
  };

  const handleLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isLeadSubmitting || !leadEmail.trim()) return;
    const submittedEmail = leadEmail.trim();
    setIsLeadSubmitting(true);
    try {
      await submitLead('cheat-sheet', { email: submittedEmail });
      setLeadSubmitted(true);
      onShowToast(`Free Diaspora Land-Buying Cheat Sheet sent to ${submittedEmail}.`);
      setLeadEmail('');
    } finally {
      setIsLeadSubmitting(false);
    }
  };

  const scrollToSample = () => {
    document.getElementById('sample-chapter')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Product Section */}
      <section className="relative w-full bg-surface-container-low overflow-hidden py-14 lg:py-24">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-secondary-fixed/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: 3D Book Cover Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative group w-full max-w-sm">
              <div className="absolute -top-4 -right-2 lg:-right-6 z-20 bg-secondary-fixed text-on-secondary-fixed px-4 py-1.5 rounded-full shadow-md text-xs font-semibold uppercase tracking-wider">
                2025 Updated Edition
              </div>

              <div className="relative mx-auto w-72 sm:w-80 aspect-[3/4] rounded-r-xl rounded-l-sm shadow-[20px_24px_48px_rgba(1,45,29,0.28)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-1 bg-primary overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/35 via-white/10 to-transparent z-10 pointer-events-none" />
                <SafeImage
                  src={IMAGES.bookCoverPage}
                  alt="The Lagos Land Buyer's Guide hardcover edition by Kaya Properties"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mx-auto mt-6 w-60 h-4 bg-primary/15 rounded-full blur-md" />
            </div>
          </div>

          {/* Right: Product Details & Checkout */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            <div className="text-xs font-semibold text-primary uppercase tracking-widest">
              Kaya Advisory Publication · 01
            </div>

            <div className="space-y-3">
              <h1 className="font-serif text-[36px] leading-[44px] lg:text-[56px] lg:leading-[64px] font-semibold tracking-tight text-primary">
                The Lagos Land Buyer’s Guide
              </h1>
              <p className="font-serif text-[20px] sm:text-[22px] font-medium text-on-surface-variant">
                10 Chapters for First-Time &amp; Diaspora Buyers
              </p>
            </div>

            <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Navigate Lagos real estate with clarity. Learn how to verify land titles, avoid Omo-Onile disputes, structure diaspora payments safely, and build generational wealth without guesswork.
            </p>

            {/* Price & Format Row */}
            <div className="flex flex-wrap items-baseline gap-4 pt-2">
              <span className="font-serif text-4xl lg:text-5xl text-primary font-semibold tracking-tight tabular-nums">
                ₦15,000
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
                <span className="material-symbols-outlined text-[16px]">menu_book</span>
                Instant PDF &amp; E-Book Access
              </span>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              {primaryExternalCheckoutUrl ? (
                <a
                  href={primaryExternalCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-primary text-on-primary hover:bg-primary-container px-8 py-4 text-sm font-semibold shadow-lg transition-all hover:scale-[1.02] active:scale-[0.99] w-full sm:w-auto"
                >
                  <span>Buy Now — ₦15,000</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutComplete(false);
                    setCheckoutOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-primary text-on-primary hover:bg-primary-container px-8 py-4 text-sm font-semibold shadow-lg transition-all hover:scale-[1.02] active:scale-[0.99] w-full sm:w-auto cursor-pointer"
                >
                  <span>Buy Now — ₦15,000</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
              )}
              <button
                type="button"
                onClick={scrollToSample}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-container-high px-6 py-4 text-sm font-semibold transition-colors w-full sm:w-auto cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">visibility</span>
                <span>Preview Chapter 1</span>
              </button>
            </div>

            {/* Payment & Diaspora Options */}
            <div className="pt-4 space-y-3 w-full">
              <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                Secure Checkout for Local &amp; Diaspora Buyers
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {[
                  { label: 'Selar', icon: 'verified', url: INTEGRATIONS.selarBookUrl },
                  { label: 'Paystack', icon: 'bolt', url: INTEGRATIONS.paystackBookUrl },
                  { label: 'Flutterwave', icon: 'payments', url: '' },
                  {
                    label: 'International Cards (USD / GBP / EUR)',
                    icon: 'credit_card',
                    url: INTEGRATIONS.selarBookUrl || INTEGRATIONS.paystackBookUrl,
                  },
                ].map((method) =>
                  method.url ? (
                    <a
                      key={method.label}
                      href={method.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-lowest shadow-sm hover:bg-primary-fixed/40 transition-colors text-xs font-semibold text-on-surface"
                    >
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        {method.icon}
                      </span>
                      <span>{method.label}</span>
                    </a>
                  ) : (
                    <button
                      key={method.label}
                      type="button"
                      onClick={() => {
                        setSelectedGateway(method.label);
                        setCheckoutComplete(false);
                        setCheckoutOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-lowest shadow-sm hover:bg-primary-fixed/40 transition-colors text-xs font-semibold text-on-surface cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        {method.icon}
                      </span>
                      <span>{method.label}</span>
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. "What You Will Learn" 10-Chapter Grid & Sample Preview */}
      <section className="w-full py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold text-secondary uppercase tracking-widest">
                Curriculum Breakdown
              </span>
              <h2 className="font-serif text-[28px] leading-[36px] lg:text-[40px] lg:leading-[48px] font-semibold text-primary">
                What You Will Learn
              </h2>
              <p className="text-base text-on-surface-variant">
                Ten structured, jargon-free chapters designed to take you from curious researcher to confident Lagos landowner.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold shrink-0 tabular-nums">
              <span className="material-symbols-outlined text-[18px] text-primary">auto_stories</span>
              <span>10 Chapters · 148 Pages</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {BOOK_CHAPTERS.map((chapter, idx) => {
              const isLast = idx === BOOK_CHAPTERS.length - 1;
              return (
                <div
                  key={chapter.num}
                  className={`bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4 ${
                    isLast ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div
                    className={
                      isLast
                        ? 'flex flex-col sm:flex-row sm:items-center justify-between gap-4'
                        : 'space-y-2'
                    }
                  >
                    <div className="space-y-2">
                      <span className="inline-block text-xs font-semibold text-secondary uppercase tracking-wider">
                        Chapter {chapter.num}
                      </span>
                      <h3 className="text-base font-semibold text-primary">{chapter.title}</h3>
                      <p className="text-sm text-on-surface-variant">{chapter.summary}</p>
                    </div>
                    {isLast && (
                      <span className="inline-flex items-center gap-1.5 text-primary text-xs font-semibold shrink-0">
                        <span className="material-symbols-outlined text-[18px]">check_circle</span>
                        Includes Legal Templates
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Read Sample Chapter Preview Card */}
          <div
            id="sample-chapter"
            className="bg-surface-container rounded-2xl p-8 lg:p-12 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary text-on-primary text-xs font-semibold">
                <span className="material-symbols-outlined text-[16px]">menu_book</span>
                <span>Free Excerpt · Chapter 01</span>
              </div>
              <h3 className="font-serif text-[26px] leading-[34px] font-medium text-primary">
                Read Sample Chapter: “Why Most First-Time Buyers Overpay in Lagos”
              </h3>
              <p className="text-base text-on-surface-variant italic">
                “Before you transfer a single Naira, ask for the survey plan’s red copy coordinates. A glossy brochure is marketing; a charted coordinate at Alausa is truth...”
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => setSampleOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container px-7 py-3.5 text-sm font-semibold shadow-sm transition-colors w-full lg:w-auto cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">chrome_reader_mode</span>
                <span>Read Sample Chapter</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Free Lead Magnet Banner */}
      <section className="w-full py-14 lg:py-20 bg-primary-container text-on-primary relative overflow-hidden">
        <div className="absolute right-0 top-0 w-72 h-72 rounded-full bg-secondary-fixed/10 blur-3xl pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-12 text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary text-secondary-fixed text-xs font-semibold uppercase tracking-wider">
            <span className="material-symbols-outlined text-[16px]">download</span>
            Free Resource
          </span>
          <h2 className="font-serif text-[28px] leading-[36px] lg:text-[40px] lg:leading-[48px] font-semibold text-on-primary">
            Get the Free Diaspora Land-Buying Cheat Sheet
          </h2>
          <p className="text-lg text-primary-fixed max-w-2xl mx-auto">
            A 1-page due-diligence checklist for verifying C of O, Governor’s Consent, and Excision from abroad—sent straight to your inbox.
          </p>

          <form
            onSubmit={handleLeadSubmit}
            className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3 pt-2"
          >
            <input
              type="email"
              required
              value={leadEmail}
              onChange={(e) => setLeadEmail(e.target.value)}
              placeholder="Enter your email address..."
              aria-label="Email address for free cheat sheet"
              className="flex-1 px-6 py-4 rounded-full bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant text-base focus:outline-none focus:ring-2 focus:ring-secondary-fixed shadow-sm"
            />
            <button
              type="submit"
              disabled={isLeadSubmitting}
              aria-busy={isLeadSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-container px-7 py-4 text-sm font-semibold shadow-md transition-colors shrink-0 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isLeadSubmitting ? (
                <>
                  <ButtonSpinner />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Me the Cheat Sheet</span>
                  <span className="material-symbols-outlined text-[18px]">send</span>
                </>
              )}
            </button>
          </form>

          {leadSubmitted && (
            <p className="text-sm text-secondary-fixed pt-2 flex items-center justify-center gap-1.5">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>Sent! Check your inbox for the Diaspora Land-Buying Cheat Sheet.</span>
            </p>
          )}
        </div>
      </section>

      {/* 4. Reader Reviews Section */}
      <section className="w-full py-16 lg:py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <span className="text-xs font-semibold text-secondary uppercase tracking-widest">
                Verified Readers
              </span>
              <h2 className="font-serif text-[28px] leading-[36px] lg:text-[40px] lg:leading-[48px] font-semibold text-primary">
                Trusted by First-Time &amp; Diaspora Buyers
              </h2>
            </div>
            <div className="flex items-center gap-2 text-primary text-sm font-semibold tabular-nums">
              <span className="material-symbols-outlined material-symbols-filled text-secondary">
                star
              </span>
              <span>4.9 / 5 Average Rating (320+ Readers)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <div
                key={review.name}
                className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-secondary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined material-symbols-filled text-[18px]"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="text-base text-on-surface leading-relaxed">{review.quote}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/20">
                  <div>
                    <p className="text-base font-semibold text-primary">{review.name}</p>
                    <p className="text-sm text-on-surface-variant">{review.meta}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-primary text-xs font-semibold">
                    <span className="material-symbols-outlined text-[16px]">verified</span>
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onNavigate('book-consultation')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors cursor-pointer"
            >
              <span>Have specific questions after reading? Book a 1-on-1 Consultation</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* Sample Chapter Modal */}
      {sampleOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSampleOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Sample Chapter 01 Excerpt"
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full p-8 shadow-2xl space-y-6 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                  Chapter 01 Excerpt
                </span>
                <h3 className="font-serif text-[26px] leading-[34px] font-medium text-primary mt-1">
                  The Lagos Land Mindset
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close sample chapter"
                onClick={() => setSampleOpen(false)}
                className="p-2 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="space-y-4 text-base text-on-surface-variant leading-relaxed">
              <p>
                Every week, first-time buyers in Lagos and across the diaspora wire millions of Naira based on a glossy flyer and a relative’s word of mouth. Six months later, they discover the land is either under government acquisition or belongs to three different families.
              </p>
              <p>
                Real estate in Lagos is not a gamble—it is a documentation game. Before you transfer a single Naira, ask for the survey plan’s red copy coordinates. A glossy brochure is marketing; a charted coordinate at Alausa is truth.
              </p>
              <p>
                In the chapters ahead, you will learn the exact questions to ask, the statutory fees to expect, and how to build an eco-conscious, high-appreciating land portfolio in Nigeria’s fastest-growing corridors.
              </p>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSampleOpen(false);
                  setCheckoutComplete(false);
                  setCheckoutOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container px-6 py-3 text-sm font-semibold cursor-pointer"
              >
                <span>Get Full 10-Chapter Guide (₦15,000)</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setCheckoutOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Book Checkout"
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-md w-full p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                  Instant Digital Delivery
                </span>
                <h3 className="font-serif text-2xl font-medium text-primary mt-1">
                  The Lagos Land Buyer’s Guide
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close checkout"
                onClick={() => setCheckoutOpen(false)}
                className="p-2 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {checkoutComplete ? (
              <div className="text-center space-y-4 py-4">
                <div className="w-14 h-14 rounded-full bg-primary-fixed text-primary flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-[30px]">check_circle</span>
                </div>
                <h4 className="font-serif text-xl font-medium text-primary">
                  Purchase Confirmed!
                </h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Thank you{buyerName ? `, ${buyerName}` : ''}. Your PDF &amp; e-book copy plus the Diaspora Due-Diligence Checklist have been sent to{' '}
                  <strong className="text-primary">{buyerEmail}</strong> via {selectedGateway}.
                </p>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="w-full py-3 rounded-full bg-primary text-on-primary font-semibold text-sm hover:bg-primary-container cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="bg-surface-container-low rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-primary">10-Chapter Digital Edition</p>
                    <p className="text-xs text-on-surface-variant">PDF + EPUB + Legal Checklists</p>
                  </div>
                  <span className="font-serif text-xl font-semibold text-primary tabular-nums">
                    ₦15,000
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2">
                    Select Payment Gateway
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Selar', 'Paystack', 'Flutterwave', 'International Card'].map((gw) => (
                      <button
                        key={gw}
                        type="button"
                        onClick={() => setSelectedGateway(gw)}
                        className={`px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          selectedGateway === gw
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                        }`}
                      >
                        {gw}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="book-buyer-name"
                    className="block text-xs font-semibold text-primary mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="book-buyer-name"
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="e.g. Chidinma Okafor"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="book-buyer-email"
                    className="block text-xs font-semibold text-primary mb-1"
                  >
                    Delivery Email Address
                  </label>
                  <input
                    id="book-buyer-email"
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isCheckoutSubmitting}
                  aria-busy={isCheckoutSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container py-3.5 text-sm font-semibold shadow-md transition-colors cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isCheckoutSubmitting ? (
                    <>
                      <ButtonSpinner />
                      <span>Processing Order...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[18px]">lock</span>
                      <span>Pay ₦15,000 via {selectedGateway}</span>
                    </>
                  )}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Kaya Properties, I would like to purchase "The Lagos Land Buyer's Guide" (₦15,000) via ${selectedGateway}. Email: ${buyerEmail || 'pending'}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-surface-container text-primary hover:bg-primary-fixed py-3 text-xs font-semibold transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">chat</span>
                  <span>Or Order Directly via WhatsApp</span>
                </a>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
