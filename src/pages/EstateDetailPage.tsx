import { useState, FormEvent } from 'react';
import { ESTATES, Estate, PageRoute, buildWhatsAppUrl } from '../data/kayaData';
import { submitLead } from '../config/integrations';
import { SafeImage } from '../components/SafeImage';
import { MediaModalContent } from '../components/MediaModal';
import { ButtonSpinner } from '../components/ButtonSpinner';

interface EstateDetailPageProps {
  estates: Estate[];
  estateSlug: string;
  onNavigate: (route: PageRoute, estateSlug?: string) => void;
  onOpenMedia: (content: MediaModalContent) => void;
  onShowToast: (message: string) => void;
}

const ESTATE_FAQS = [
  {
    q: "What is Kaya's guarantee against 'Omo-Onile' (indigenous family) interference?",
    a: [
      'We completely eliminate third-party disturbance. Kaya Properties acquires land through direct sovereign global agreements with registered family heads and legal gazettes.',
      'Our contract of sale includes an indemnity guarantee: you will never pay "signing fee", "foundation fee", or "roofing fee" to anyone. Any encroachment is defended directly by our internal legal counsel.',
    ],
  },
  {
    q: 'Are there surprise "Development Levies" billed after land payment?',
    a: [
      'No. We detest bait-and-switch pricing. Every infrastructure commitment (roads, drainage, solar streetlights, biometric gatehouse) is included in your clear, itemized breakdown provided upfront in your Offer Letter.',
    ],
  },
  {
    q: 'When do I receive physical allocation and registered survey documents?',
    a: [
      'Immediate upon 100% payment completion: You receive your Registered Survey Plan in your personal name, your Deed of Assignment, and your formal Physical Plot Allocation with concrete coordinate beacons driven into the soil within 30 days. For installment subscribers, physical allocation is pegged upon 60% liquidation.',
    ],
  },
  {
    q: 'Can diaspora investors purchase without visiting Nigeria in person?',
    a: [
      'Over 40% of our buyers live in the UK, USA, Canada, and the UAE. We facilitate full digital due diligence: real-time WhatsApp Live inspections, courier dispatch of hardcopy deeds with stamp duty seals via DHL, and power of attorney documentation where nominated trustees are physically stationed in Lagos.',
    ],
  },
];

export function EstateDetailPage({
  estates,
  estateSlug,
  onNavigate,
  onOpenMedia,
  onShowToast,
}: EstateDetailPageProps) {
  const estate: Estate =
    estates.find((e) => e.slug === estateSlug) || estates[0] || ESTATES[0];

  const [selectedPlot, setSelectedPlot] = useState<'starter' | 'executive'>('starter');
  const [paymentMonths, setPaymentMonths] = useState<0 | 6 | 12>(0);

  const [brochureModalOpen, setBrochureModalOpen] = useState(false);
  const [coordsModalOpen, setCoordsModalOpen] = useState(false);
  const [brochureEmail, setBrochureEmail] = useState('');

  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const [inspectionMode, setInspectionMode] = useState<'physical' | 'virtual'>('physical');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [consent, setConsent] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);
  const [isBrochureSubmitting, setIsBrochureSubmitting] = useState(false);

  const basePrice =
    selectedPlot === 'starter' ? estate.startingPrice : estate.executivePrice;
  const finalPrice = paymentMonths === 0 ? Math.round(basePrice * 0.95) : basePrice;
  const deposit = paymentMonths === 0 ? finalPrice : Math.round(finalPrice * 0.3);
  const balance = finalPrice - deposit;
  const monthlyInstallment =
    paymentMonths === 0 ? 0 : Math.round(balance / paymentMonths);

  const formatNaira = (num: number) => '₦' + num.toLocaleString('en-NG');

  const handleInspectionSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isBookingSubmitting || !consent) return;
    setIsBookingSubmitting(true);
    try {
      await submitLead('site-inspection', {
        estate: estate.name,
        inspectionMode,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        preferredDate: date,
      });
      setBookingSubmitted(true);
      onShowToast(`Site inspection request received for ${estate.name}.`);
    } finally {
      setIsBookingSubmitting(false);
    }
  };

  const handleBrochureSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isBrochureSubmitting) return;
    const targetEmail = brochureEmail.trim();
    setIsBrochureSubmitting(true);
    try {
      await submitLead('brochure-request', {
        estate: estate.name,
        email: targetEmail,
      });
      setBrochureModalOpen(false);
      setBrochureEmail('');
      onShowToast(
        `Masterplan & Alausa Survey Coordinate PDF sent to ${targetEmail || 'your inbox'}.`
      );
    } finally {
      setIsBrochureSubmitting(false);
    }
  };

  const openDroneTour = () => {
    onOpenMedia({
      title: `${estate.name} — Certified 4K Drone Aerial Tour`,
      subtitle: `Raw footage · ${estate.corridor}`,
      duration: '02:15',
      image: estate.image,
      highlights: [
        `00:00 — Aerial sweep over ${estate.name} dry table land boundaries.`,
        '00:38 — Biometric solar security gatehouse & perimeter fencing inspection.',
        '01:15 — Permeable grass-paver roads & rainwater watershed infiltration.',
        `01:50 — Concrete beacon coordinates (${estate.surveyPlanNo}) mapped cleanly.`,
      ],
      ctaLabel: 'Book Live Inspection',
      ctaRoute: 'book-consultation',
    });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumb & Meta Banner */}
      <section className="w-full bg-surface-container-low py-4 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-on-surface-variant">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <button
              type="button"
              onClick={() => onNavigate('offers')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Current Offers
            </button>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-semibold">{estate.name}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="text-primary tabular-nums">
              Phase 1 Allocation Open · {estate.plotsLeft} Plots Left
            </span>
            <span className="text-on-surface-variant inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-secondary">verified</span>
              {estate.titleStatus}
            </span>
          </div>
        </div>
      </section>

      {/* Estate Hero & Quick Action Deck */}
      <section className="w-full py-8 lg:py-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Signature Eco-Estate
              </span>
              <span aria-hidden="true" className="text-outline-variant">
                ·
              </span>
              <span className="flex items-center gap-1 text-on-surface-variant text-xs font-medium">
                <span className="material-symbols-outlined text-[16px] text-primary">
                  location_on
                </span>
                {estate.corridor}
              </span>
            </div>

            <h1 className="font-serif text-[36px] sm:text-[44px] leading-tight font-semibold text-primary tracking-tight">
              {estate.name}
            </h1>

            <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              {estate.tagline}
            </p>

            <div className="pt-2 flex flex-wrap items-baseline gap-x-6 gap-y-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-outline block">
                  {estate.startingLabel}
                </span>
                <span className="font-serif text-[28px] text-primary font-bold tabular-nums">
                  {formatNaira(estate.startingPrice)}
                </span>
              </div>
              <div className="hidden sm:block w-px h-10 bg-outline-variant" />
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-outline block">
                  {estate.executiveLabel}
                </span>
                <span className="font-serif text-[28px] text-secondary font-bold tabular-nums">
                  {formatNaira(estate.executivePrice)}
                </span>
              </div>
              <span className="text-xs text-on-surface-variant self-end pb-1">
                (Zero Development Levy Hidden Surprises)
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-lowest p-6 rounded-xl shadow-md space-y-4">
            <span className="text-xs uppercase tracking-wider text-primary font-semibold block">
              Expedited Direct Actions
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="#inspection-booking"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-secondary-container text-on-secondary-fixed text-sm font-semibold px-6 py-3.5 hover:bg-secondary-fixed transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                Book Inspection
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Hello Kaya, I'm interested in ${estate.name} inspection`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary-container text-on-primary text-sm font-semibold px-6 py-3.5 hover:bg-primary transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                Direct WhatsApp
              </a>
            </div>
            <button
              type="button"
              onClick={() => setBrochureModalOpen(true)}
              className="w-full flex items-center justify-between px-5 py-3 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">
                  picture_as_pdf
                </span>
                <div className="text-left">
                  <p className="text-sm font-semibold text-on-surface leading-tight">
                    Masterplan &amp; Legal Deck
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Includes survey charting &amp; soil tests (14.2 MB)
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                download
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Visual Asset Gallery */}
      <section className="w-full pb-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-8 relative h-[360px] sm:h-[480px] rounded-xl overflow-hidden shadow-lg group">
              <SafeImage
                src={estate.image}
                alt={`${estate.name} Aerial Drone Perspective`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                fallbackLabel={estate.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={openDroneTour}
                    aria-label="Play certified drone tour"
                    className="w-12 h-12 rounded-full bg-surface-container-lowest/90 backdrop-blur text-primary flex items-center justify-center hover:bg-surface-container-lowest transition-transform hover:scale-110 shadow-md cursor-pointer"
                  >
                    <span className="material-symbols-outlined material-symbols-filled text-[28px]">
                      play_arrow
                    </span>
                  </button>
                  <div>
                    <p className="text-base text-on-primary font-semibold">
                      Play Certified Drone Tour
                    </p>
                    <p className="text-xs text-primary-fixed">
                      Raw footage shot March 2025 · {estate.location}
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary/70 backdrop-blur-md text-on-primary text-xs font-semibold">
                  <span className="material-symbols-outlined text-[14px]">videocam</span>
                  4K Aerial Verification
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {estate.gallery.map((item) => (
                <div
                  key={item.label}
                  className="relative h-[140px] lg:h-[149px] rounded-xl overflow-hidden shadow-sm group"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    fallbackLabel={item.label}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent flex items-end p-3">
                    <p className="text-xs text-on-primary font-semibold">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="w-full py-12 bg-surface-container-low px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <span className="text-xs text-secondary uppercase tracking-widest font-semibold">
              Engineering &amp; Legal Truth
            </span>
            <h2 className="font-serif text-[28px] font-medium text-primary mt-1">
              Estate Specifications &amp; Foundation Data
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: 'landscape',
                iconTone: 'bg-primary-fixed text-primary',
                title: '100% Dry Table Land',
                desc: 'Naturally elevated sandy-loam soil. Strictly zero sand-filling and zero raft foundation expenditure needed, saving up to ₦7M per building project.',
                checkIcon: 'check_circle',
                checkText: 'Geotechnical Soil Test Verified',
                checkTone: 'text-primary',
              },
              {
                icon: 'gavel',
                iconTone: 'bg-secondary-fixed text-secondary',
                title: estate.titleStatus,
                desc: 'Charted Survey Plan with Lagos State Ministry of Physical Planning. Deed of Assignment directly assigned with full root of title.',
                checkIcon: 'verified',
                checkText: 'Alausa Registry Charted',
                checkTone: 'text-secondary',
              },
              {
                icon: 'grid_goldenratio',
                iconTone: 'bg-primary-fixed text-primary',
                title: 'Calibrated Plot Options',
                desc: `Available in ${estate.plotSizesLabel}, plus select 1,000 sqm Commercial Boulevard corners.`,
                checkIcon: 'straighten',
                checkText: 'Precision Beacons Laid',
                checkTone: 'text-primary',
              },
              {
                icon: 'schedule',
                iconTone: 'bg-surface-container-high text-primary',
                title: `Handover: ${estate.handover}`,
                desc: `Document handover is within 30 days of final installment payment. Full perimeter wall and solar gatehouse completion scheduled ${estate.handover}.`,
                checkIcon: 'timer',
                checkText: 'Milestone Tracking Contract',
                checkTone: 'text-on-surface',
              },
            ].map((spec) => (
              <div
                key={spec.title}
                className="bg-surface-container-lowest p-6 rounded-xl shadow-sm space-y-3"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${spec.iconTone}`}
                >
                  <span className="material-symbols-outlined text-[20px]">{spec.icon}</span>
                </div>
                <h3 className="text-base font-semibold text-on-surface">{spec.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{spec.desc}</p>
                <div className={`pt-2 flex items-center gap-2 text-xs font-semibold ${spec.checkTone}`}>
                  <span className="material-symbols-outlined text-[16px]">{spec.checkIcon}</span>
                  {spec.checkText}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Plot & Payment Calculator */}
      <section className="w-full py-16 px-6 lg:px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs text-secondary uppercase tracking-widest font-semibold">
                Transparent Cash Flow
              </span>
              <h2 className="font-serif text-[28px] font-medium text-primary">
                Simulate Your Land Acquisition Plan
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Real estate ownership should be math, not sentiment. Select your desired plot size
                and preferred installment duration to examine your exact deposit, monthly spread,
                and title delivery milestones.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-low">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    price_check
                  </span>
                  <p className="text-sm text-on-surface">
                    <strong>5% Cash Discount</strong> automatically applied on outright payments made
                    within 14 days.
                  </p>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-low">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    credit_card
                  </span>
                  <p className="text-sm text-on-surface">
                    Structured low-entry commitment starting at an initial 30% allocation down
                    payment.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface-container-lowest p-6 sm:p-8 rounded-xl shadow-lg space-y-6">
              <div>
                <span className="block text-sm font-semibold text-on-surface mb-3">
                  1. Select Plot Size
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPlot('starter')}
                    className={`p-4 rounded-lg text-left transition-all cursor-pointer ${
                      selectedPlot === 'starter'
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                    }`}
                  >
                    <span className="block text-base font-bold">{estate.startingLabel}</span>
                    <span
                      className={`block mt-2 text-sm font-semibold tabular-nums ${
                        selectedPlot === 'starter' ? 'text-secondary-fixed' : 'text-primary'
                      }`}
                    >
                      {formatNaira(estate.startingPrice)}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPlot('executive')}
                    className={`p-4 rounded-lg text-left transition-all cursor-pointer ${
                      selectedPlot === 'executive'
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                    }`}
                  >
                    <span className="block text-base font-bold">{estate.executiveLabel}</span>
                    <span
                      className={`block mt-2 text-sm font-semibold tabular-nums ${
                        selectedPlot === 'executive' ? 'text-secondary-fixed' : 'text-primary'
                      }`}
                    >
                      {formatNaira(estate.executivePrice)}
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-sm font-semibold text-on-surface mb-3">
                  2. Select Payment Duration
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { months: 0 as const, label: 'Outright (5% Off)' },
                    { months: 6 as const, label: '6 Months' },
                    { months: 12 as const, label: '12 Months' },
                  ].map((opt) => (
                    <button
                      key={opt.months}
                      type="button"
                      onClick={() => setPaymentMonths(opt.months)}
                      className={`py-2.5 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        paymentMonths === opt.months
                          ? 'bg-primary-container text-on-primary'
                          : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-xl bg-surface-container-low space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
                  <span className="text-sm text-on-surface-variant">Gross Price</span>
                  <span className="text-base font-bold text-on-surface tabular-nums">
                    {formatNaira(finalPrice)}
                  </span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
                  <span className="text-sm text-on-surface-variant">
                    Immediate Initial Deposit ({paymentMonths === 0 ? '100%' : '30%'})
                  </span>
                  <span className="text-base font-bold text-primary tabular-nums">
                    {formatNaira(deposit)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-semibold text-on-surface block">
                      {paymentMonths === 0
                        ? 'Balance After Outright'
                        : `Monthly Spread (${paymentMonths} Mos)`}
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      {paymentMonths === 0
                        ? 'Fully cleared at purchase'
                        : `${paymentMonths} equal monthly installments`}
                    </span>
                  </div>
                  <span className="font-serif text-[22px] font-bold text-secondary tabular-nums">
                    {paymentMonths === 0 ? '₦0' : `${formatNaira(monthlyInstallment)} / mo`}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <p className="text-xs text-on-surface-variant">
                  *All documentation, survey allocation, and development infrastructure included in
                  schedule.
                </p>
                <a
                  href="#inspection-booking"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 text-sm font-semibold hover:bg-primary-container transition-colors whitespace-nowrap"
                >
                  Reserve At This Rate
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Kaya Land Registry Proof */}
      <section className="w-full py-16 bg-surface-container px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-3xl">
            <span className="text-xs text-primary uppercase tracking-widest font-semibold">
              Zero Ambiguity Advisory
            </span>
            <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary mt-1">
              The Kaya Land Registry Proof
            </h2>
            <p className="text-lg text-on-surface-variant mt-2 leading-relaxed">
              “More information, same land.” At Kaya, we don’t ask you to trust our word. We empower
              you to run independent search reports at the Lagos State Lands Bureau before paying
              one Naira.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-primary text-[28px]">
                  verified_user
                </span>
                <span className="text-xs font-semibold text-primary">Registry Safe</span>
              </div>
              <h3 className="text-lg font-semibold text-primary">Survey Plan Charting Number</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Perimeter Plan No: <strong className="tabular-nums">{estate.surveyPlanNo}</strong>.
                Charted with zero government acquisition, zero agricultural corridor conflict, and
                clear of road expansions.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setCoordsModalOpen(true)}
                  className="text-xs text-secondary hover:underline inline-flex items-center gap-1 font-semibold cursor-pointer"
                >
                  Verify Coordinates Sheet
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-primary text-[28px]">
                  description
                </span>
                <span className="text-xs font-semibold text-primary">Legal Chain</span>
              </div>
              <h3 className="text-lg font-semibold text-primary">Direct Ancestral Freehold</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Executed with traditional land-owning family accredited representatives, witnessed
                and gazetted by accredited High Court solicitors to ensure clean root of title.
              </p>
              <div className="pt-2">
                <span className="text-xs text-primary inline-flex items-center gap-1 font-semibold">
                  <span className="material-symbols-outlined text-[16px]">shield</span>
                  100% Omo-Onile Free Warranty
                </span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-primary text-[28px]">eco</span>
                <span className="text-xs font-semibold text-primary">EIA Cleared</span>
              </div>
              <h3 className="text-lg font-semibold text-primary">Environmental Impact Cleared</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Baseline flood contour profiling conducted under rainy-season peak. Runoff drainage
                connected to regional drainage channels to guarantee lasting ecosystem balance.
              </p>
              <div className="pt-2">
                <span className="text-xs text-on-surface-variant inline-flex items-center gap-1 font-semibold">
                  <span className="material-symbols-outlined text-[16px]">water_drop</span>
                  Natural Infiltration Guaranteed
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-primary-container text-on-primary flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <p className="text-lg font-bold text-secondary-fixed">
                Our Alausa Transparency Pledge
              </p>
              <p className="text-sm text-primary-fixed">
                Every boundary point on our master survey is accessible. We encourage diaspora buyers
                to dispatch an independent Lagos surveyor to chart our beacons prior to formal
                commitment.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                `Please send the ${estate.name} Survey Charting Coordinates`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-secondary-container text-on-secondary-fixed px-6 py-2.5 text-sm hover:bg-secondary-fixed transition-colors font-semibold"
            >
              Request Charting Sheet
            </a>
          </div>
        </div>
      </section>

      {/* Ecological Stewardship */}
      <section className="w-full py-16 px-6 lg:px-12 bg-surface">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs text-secondary uppercase tracking-widest font-semibold">
              Ecological Stewardship
            </span>
            <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary">
              Constructed In Harmony With The Soil
            </h2>
            <p className="text-base text-on-surface-variant">
              We reject the barren concrete jungles typical of unguided developments. {estate.name}{' '}
              balances civil durability with active botanical preservation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: 'solar_power',
                title: 'Solar Streetlight Grid',
                desc: 'High-efficiency autonomous solar streetlights along every central spine and perimeter boundary, eliminating generator noise and collective fuel levies.',
              },
              {
                icon: 'water',
                title: 'Permeable Pavers',
                desc: 'Specially engineered porous road interlocks permitting natural rainwater recharge to aquifers, neutralizing flash floods and tarmac heat island effects.',
              },
              {
                icon: 'park',
                title: '25% Preserved Green Buffers',
                desc: 'Non-negotiable green zoning featuring mature neem and almond shade canopies, walking jogging trails, and community organic herb cultivation spaces.',
              },
              {
                icon: 'shield_person',
                title: 'Biometric 24/7 Security',
                desc: 'Centralized estate access with automated resident tags, licensed armed patrol officers, and perimeter thermal CCTV monitoring.',
              },
              {
                icon: 'power',
                title: 'Underground Conduits',
                desc: 'Dedicated step-down transformer connected directly to underground armoring, keeping the skyline free of overhead visual clutter and storm hazards.',
              },
              {
                icon: 'recycling',
                title: 'Integrated Waste Management',
                desc: 'Decentralized organic composting systems and sorted recyclables program in partnership with certified Lagos recycling enterprises.',
              },
            ].map((feat) => (
              <div key={feat.title} className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">{feat.icon}</span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-on-surface">{feat.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Geography & Growth Anchors */}
      <section className="w-full py-16 bg-surface-container-low px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-xs text-secondary uppercase tracking-widest font-semibold">
                Strategic Geography
              </span>
              <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary mt-1">
                Prime Growth Corridor
              </h2>
              <p className="text-base text-on-surface-variant max-w-xl mt-1">
                Situated inside Lagos’ fastest-appreciating residential and logistics corridor with
                rapid arterial connectivity.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-on-surface-variant text-xs font-semibold tabular-nums">
              <span className="material-symbols-outlined text-primary text-[18px]">near_me</span>
              {estate.gpsLabel}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl overflow-hidden shadow-md flex flex-col">
              <div className="w-full h-80 sm:h-96 overflow-hidden">
                <SafeImage
                  src={estate.mapImage}
                  alt={`${estate.name} Corridor Location Map`}
                  className="w-full h-full object-cover"
                  fallbackLabel={estate.gpsLabel}
                />
              </div>
              <div className="p-4 bg-surface-container flex flex-wrap items-center justify-between gap-3 text-xs text-on-surface">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-primary">route</span>
                  Dual-Carriageway Expressway Proximity
                </span>
                <span className="font-semibold text-primary">
                  Zero Ferry or Island Bridge Congestion
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm space-y-4 flex-1">
                <h3 className="text-lg font-semibold text-primary">Critical Growth Anchors</h3>
                <ul className="space-y-4 text-sm">
                  {estate.landmarks.map((lm, idx) => (
                    <li
                      key={lm.title}
                      className={`flex items-start justify-between gap-4 ${
                        idx < estate.landmarks.length - 1
                          ? 'pb-3 border-b border-outline-variant/30'
                          : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[16px]">{lm.icon}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-on-surface block">{lm.title}</span>
                          <span className="text-on-surface-variant text-xs">{lm.subtitle}</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-secondary shrink-0 tabular-nums">
                        {lm.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-secondary-fixed/30 text-on-surface space-y-1">
                <p className="text-base font-semibold text-on-surface">Diaspora Logistics Note</p>
                <p className="text-sm text-on-surface-variant">
                  Complimentary chauffeured SUV pickup provided from our Lekki Phase 1 office every
                  Wednesday &amp; Saturday morning for prospective investors and family trustees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inspection Booking Form */}
      <section className="w-full py-16 px-6 lg:px-12 bg-surface" id="inspection-booking">
        <div className="max-w-4xl mx-auto bg-surface-container-lowest p-8 sm:p-12 rounded-xl shadow-xl space-y-8">
          <div className="space-y-2">
            <span className="text-xs text-secondary uppercase tracking-widest font-semibold">
              Step On The Soil
            </span>
            <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary">
              Schedule An Estate Site Inspection
            </h2>
            <p className="text-base text-on-surface-variant">
              Book your free guided on-ground site visit to {estate.name} with transport, or request
              a scheduled real-time interactive WhatsApp Live walkthrough with our lead land
              surveyor.
            </p>
          </div>

          {bookingSubmitted ? (
            <div className="p-8 rounded-xl bg-primary-fixed text-primary text-center space-y-3">
              <span className="material-symbols-outlined text-[48px] text-primary">
                check_circle
              </span>
              <h3 className="font-serif text-[28px] font-bold">Inspection Request Confirmed!</h3>
              <p className="text-base max-w-lg mx-auto">
                Our Senior Client Advisory Lead has received your details for{' '}
                <strong>{estate.name}</strong> ({inspectionMode === 'physical' ? 'Physical Site Visit' : 'Diaspora Live Video Walk'}).
                We have sent a calendar invite to <strong>{email}</strong> and will WhatsApp you
                within 2 business hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBookingSubmitted(false);
                  setFullName('');
                  setEmail('');
                  setPhone('');
                  setDate('');
                  setConsent(false);
                }}
                className="mt-4 px-6 py-2.5 rounded-full bg-primary text-on-primary text-xs font-semibold cursor-pointer"
              >
                Book Another Date
              </button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleInspectionSubmit}>
              <div>
                <span className="block text-sm font-semibold text-on-surface mb-3">
                  Select Inspection Mode
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 p-4 rounded-lg bg-surface-container cursor-pointer hover:bg-surface-container-high transition-colors">
                    <input
                      type="radio"
                      name="inspectionMode"
                      checked={inspectionMode === 'physical'}
                      onChange={() => setInspectionMode('physical')}
                      className="w-4 h-4 accent-primary"
                    />
                    <div>
                      <span className="text-base font-semibold text-on-surface block">
                        Physical Site Visit
                      </span>
                      <span className="text-sm text-on-surface-variant">
                        Complimentary pickup from Lekki Phase 1
                      </span>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 rounded-lg bg-surface-container cursor-pointer hover:bg-surface-container-high transition-colors">
                    <input
                      type="radio"
                      name="inspectionMode"
                      checked={inspectionMode === 'virtual'}
                      onChange={() => setInspectionMode('virtual')}
                      className="w-4 h-4 accent-primary"
                    />
                    <div>
                      <span className="text-base font-semibold text-on-surface block">
                        Diaspora Live Video Walk
                      </span>
                      <span className="text-sm text-on-surface-variant">
                        1-on-1 real-time video stream via WhatsApp
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-on-surface" htmlFor="ed-name">
                    Full Name
                  </label>
                  <input
                    id="ed-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Dr. Babatunde Adeleke"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-base outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-on-surface" htmlFor="ed-email">
                    Email Address
                  </label>
                  <input
                    id="ed-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="babatunde@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-base outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-on-surface" htmlFor="ed-phone">
                    WhatsApp Phone (International Format)
                  </label>
                  <input
                    id="ed-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 or +44 / +1 number"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-base outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-on-surface" htmlFor="ed-date">
                    Preferred Inspection Date
                  </label>
                  <input
                    id="ed-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-base outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input
                  id="ed-ndpr"
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="w-4 h-4 mt-1 accent-primary cursor-pointer"
                />
                <label htmlFor="ed-ndpr" className="text-sm text-on-surface-variant cursor-pointer">
                  I consent to Kaya Properties processing my contact details in compliance with the
                  Nigeria Data Protection Regulation (NDPR) exclusively for this inspection
                  arrangement and land advisory dispatch.
                </label>
              </div>

              <button
                type="submit"
                disabled={isBookingSubmitting}
                aria-busy={isBookingSubmitting}
                className="w-full py-4 px-8 rounded-full bg-secondary-container text-on-secondary-fixed text-sm font-bold hover:bg-secondary-fixed transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
              >
                {isBookingSubmitting ? (
                  <>
                    <ButtonSpinner />
                    <span>Scheduling Inspection...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                    <span>Confirm Site Inspection Schedule</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FAQs */}
      <section className="w-full py-16 bg-surface-container-low px-6 lg:px-12">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs text-secondary uppercase tracking-widest font-semibold">
              Radical Transparency
            </span>
            <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-on-surface-variant">
              Answers to the hard, unvarnished questions every prudent investor should ask before
              purchasing land in Lagos.
            </p>
          </div>

          <div className="space-y-4">
            {ESTATE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 text-lg font-semibold text-primary cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`material-symbols-outlined transition-transform text-outline ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 text-base text-on-surface-variant space-y-2 leading-relaxed">
                      {faq.a.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coordinates Verification Modal */}
      {coordsModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCoordsModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-surface-container-lowest max-w-md w-full p-6 sm:p-8 rounded-xl shadow-2xl space-y-5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCoordsModalOpen(false)}
              aria-label="Close coordinates sheet"
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface p-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Alausa Land Bureau Reference
              </span>
              <h3 className="font-serif text-[24px] font-medium text-primary">
                {estate.name} Coordinate Sheet
              </h3>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Survey Plan No.</span>
                <strong className="text-primary tabular-nums">{estate.surveyPlanNo}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">UTM Coordinates</span>
                <strong className="text-primary tabular-nums">{estate.coordinates}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Acquisition Status</span>
                <strong className="text-primary">Freehold · Unencumbered</strong>
              </div>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              You may share this Plan Number and UTM coordinate pair with any registered Lagos
              surveyor to run an independent charting verification at the Office of the Surveyor
              General, Alausa.
            </p>
            <a
              href={buildWhatsAppUrl(
                `Hello Kaya Legal Desk, please send the downloadable red-copy survey PDF for ${estate.name} (${estate.surveyPlanNo}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>Request Red-Copy PDF via WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {/* Brochure Modal */}
      {brochureModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setBrochureModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-surface-container-lowest max-w-md w-full p-6 sm:p-8 rounded-xl shadow-2xl space-y-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setBrochureModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface p-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
            <div className="space-y-2">
              <span className="material-symbols-outlined text-primary text-[32px]">menu_book</span>
              <h3 className="font-serif text-[22px] text-primary">
                Download Official Masterplan
              </h3>
              <p className="text-sm text-on-surface-variant">
                Enter your email to instantly receive the 16-page technical brief for {estate.name}{' '}
                including the registered perimeter survey, soil composition lab report, and plot
                layout grid.
              </p>
            </div>
            <form className="space-y-4" onSubmit={handleBrochureSubmit}>
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1" htmlFor="bm-email">
                  Your Email
                </label>
                <input
                  id="bm-email"
                  type="email"
                  required
                  value={brochureEmail}
                  onChange={(e) => setBrochureEmail(e.target.value)}
                  placeholder="investor@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-surface-container text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1" htmlFor="bm-phone">
                  WhatsApp Phone (Optional)
                </label>
                <input
                  id="bm-phone"
                  type="tel"
                  placeholder="+234 800 000 0000"
                  className="w-full px-4 py-3 rounded-lg bg-surface-container text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                disabled={isBrochureSubmitting}
                aria-busy={isBrochureSubmitting}
                className="w-full py-3.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors shadow-md inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
              >
                {isBrochureSubmitting ? (
                  <>
                    <ButtonSpinner />
                    <span>Sending PDF Guidebook...</span>
                  </>
                ) : (
                  <span>Download PDF Guidebook</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
