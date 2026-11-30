import { IMAGES, PageRoute, TEAM_SPECIALISTS, buildWhatsAppUrl } from '../data/kayaData';
import { SafeImage } from '../components/SafeImage';
import { MediaModalContent } from '../components/MediaModal';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenMedia: (content: MediaModalContent) => void;
}

export function AboutPage({ onNavigate, onOpenMedia }: AboutPageProps) {
  const openEllaStory = () => {
    onOpenMedia({
      title: "Ella's 3-Min Story: Why Education Precedes Every Transaction",
      subtitle: 'Founder Conviction · Kaya Properties',
      duration: '03:18',
      image: IMAGES.ellaAboutPortrait,
      highlights: [
        '00:00 — Witnessing diaspora heartbreak over committed highway alignments.',
        '00:58 — Establishing our 4-Gate Alausa Land Registry verification protocol.',
        '02:05 — Why 25% of every Kaya estate is reserved for canopy trees and bioswales.',
        '02:50 — Empowering first-time buyers and Women Land Banking cohorts.',
      ],
      ctaLabel: 'Start Your Guided Onboarding',
      ctaRoute: 'get-started',
    });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full bg-surface-container-low px-6 lg:px-12 py-12 lg:py-16 overflow-hidden">
        <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-24 w-80 h-80 rounded-full bg-secondary-container/15 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-4">
            Our Purpose · Education-First Real Estate Advisory
          </span>

          <h1 className="font-serif text-[34px] leading-[42px] md:text-[52px] md:leading-[60px] font-semibold text-primary max-w-4xl tracking-tight mb-4 text-balance">
            We Believe Clarity and Legal Truth Precede Every Land Transaction.
          </h1>

          <p className="text-lg text-on-surface-variant max-w-3xl mb-10 leading-relaxed">
            Founded on the unyielding principle that nobody should ever lose sleep, dignity, or
            hard-earned savings over Lagos property. Meet the advisory team demystifying land
            ownership for first-time buyers, women investors, and the global Nigerian diaspora.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl mt-2">
            {[
              { value: '8+', icon: 'verified_user', label: 'Years Advisory Experience' },
              { value: '₦0', icon: 'security', label: 'Omo-Onile Harassment Guarantee' },
              { value: '100%', icon: 'map', label: 'Survey Charting at Alausa' },
              { value: '620+', icon: 'workspace_premium', label: 'Title-Protected Landowners' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-surface-container-lowest rounded-xl p-5 shadow-sm flex flex-col items-center justify-center text-center"
              >
                <div className="flex items-center gap-1.5 text-primary">
                  <span className="font-serif text-[28px] font-bold tabular-nums">{stat.value}</span>
                  <span className="material-symbols-outlined text-[20px] text-secondary">
                    {stat.icon}
                  </span>
                </div>
                <span className="text-xs font-semibold text-on-surface-variant mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="w-full py-12 lg:py-16 px-6 lg:px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="bg-surface-container-lowest rounded-xl p-8 lg:p-14 shadow-sm relative overflow-hidden">
            <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-primary/5 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative w-full max-w-md aspect-[4/5] rounded-xl overflow-hidden shadow-md">
                  <SafeImage
                    src={IMAGES.ellaAboutPortrait}
                    alt="Ella, Lead Land Advisor and Founder of Kaya Properties"
                    className="w-full h-full object-cover"
                    fallbackLabel="Ella — Founder & Lead Land Advisor"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 bg-surface/95 backdrop-blur-md rounded-lg p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="material-symbols-outlined material-symbols-filled text-secondary text-[20px]">
                        format_quote
                      </span>
                      <span className="text-sm text-primary font-bold">Let’s talk land.</span>
                    </div>
                    <p className="text-sm text-on-surface-variant italic">
                      “If a parcel cannot be charted clean at Alausa, we will not offer it. Simple.”
                    </p>
                  </div>
                </div>
                <div className="w-full max-w-md mt-4 flex items-center justify-between gap-2 px-1 text-xs">
                  <span className="text-on-surface-variant font-medium">
                    Lead Land Advisor &amp; Founder
                  </span>
                  <span className="text-primary font-semibold">LL.B · LL.M (Lagos)</span>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-surface-tint mb-2">
                  The Founder’s Conviction
                </span>
                <h2 className="font-serif text-[34px] sm:text-[40px] leading-tight font-semibold text-primary mb-2">
                  Meet Ella
                </h2>
                <p className="text-lg text-secondary font-medium mb-6">
                  Educator, Land Legal Researcher, and Your Dedicated Shield in Lagos Real Estate.
                </p>

                <div className="space-y-4 text-base text-on-surface-variant leading-relaxed">
                  <p>
                    Kaya Properties was not born out of a desire to sell square meters. It was
                    sparked by righteous anger. After years working within property advisory and
                    cadastral tenure research across Southwest Nigeria, Ella repeatedly witnessed
                    the same heartbreak: diaspora families in London, Houston, and Toronto sending
                    millions of Naira home, only to discover their “purchased estate” sat directly
                    on committed government highway alignments or within contested ancestral family
                    disputes.
                  </p>
                  <p>
                    “Too many Lagos developers disguise raw speculation as investment,” Ella
                    explains. “They wave uncommitted gazette applications and pseudo-approvals at
                    hopeful buyers. We chose a different, unhurried path:{' '}
                    <strong className="text-on-surface">Education before transaction.</strong> We
                    chart coordinates at the Ministry of Physical Planning first. We inspect the
                    perimeter beacons ourselves. If the chain of title has a single crack, we walk
                    away.”
                  </p>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-surface-container-low flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-secondary-fixed flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[20px]">videocam</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base text-primary font-bold">
                      “More information, same land, see you in the next video.”
                    </span>
                    <p className="text-sm text-on-surface-variant mt-0.5">
                      Over 450,000 views across TikTok and Instagram educating buyers on survey
                      plan flags, excised lands, and Deed of Assignment pitfalls before they sign
                      anything.
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={openEllaStory}
                    className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container px-6 py-3 text-sm font-semibold transition-colors shadow-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">play_circle</span>
                    <span>Watch Ella’s 3-Min Story</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('book')}
                    className="inline-flex items-center gap-2 rounded-full bg-surface-container-high text-primary hover:bg-surface-container-highest px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] text-secondary">
                      menu_book
                    </span>
                    <span>Read ‘The Lagos Land Buyer’s Guide’</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('testimonials')}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-xs font-semibold text-primary hover:text-secondary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">social_leaderboard</span>
                    <span>Client Proof Stories</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Legal Desk */}
      <section className="w-full py-12 lg:py-16 px-6 lg:px-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-wider text-secondary block mb-2">
              Independent Scrutiny · Zero Compromise
            </span>
            <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary mb-4">
              The Legal Desk: Your Shield in Lagos Land Registry &amp; Conveyancing
            </h2>
            <p className="text-base text-on-surface-variant">
              In Lagos real estate, beautiful brochures mean nothing without rigorous cadastral
              verification. Our legal and surveying desk acts as an independent tribunal before any
              parcel is cleared for Kaya estate residents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {TEAM_SPECIALISTS.map((person) => (
              <div
                key={person.name}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="w-full aspect-[4/5] rounded-lg overflow-hidden mb-4 bg-surface-container">
                    <SafeImage
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      fallbackLabel={person.name}
                    />
                  </div>
                  <p className="text-xs font-semibold text-on-surface-variant mb-1">
                    {person.badge}
                  </p>
                  <h3 className="text-lg font-semibold text-primary mb-1">{person.name}</h3>
                  <p className="text-xs text-secondary font-semibold mb-3">{person.role}</p>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{person.bio}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-outline-variant/20 flex items-center justify-between text-xs text-primary font-semibold">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-secondary">
                      verified
                    </span>
                    {person.credential}
                  </span>
                  <span className="text-on-surface-variant font-normal">{person.location}</span>
                </div>
              </div>
            ))}
          </div>

          {/* 4 Pillars */}
          <div className="bg-surface-container-lowest rounded-xl p-8 lg:p-12 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4">
              <div>
                <span className="text-xs text-secondary font-bold tracking-wider uppercase">
                  The Kaya Protocol
                </span>
                <h3 className="font-serif text-[28px] font-medium text-primary mt-1">
                  Four Pillars of Legal Title Insulation
                </h3>
              </div>
              <p className="text-sm text-on-surface-variant max-w-md">
                Every square meter offered by Kaya passes through all four clearance gates without
                exception. If a gate fails, the project is canceled.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  num: '1',
                  title: 'Coordinate Charting at Alausa',
                  desc: 'Every boundary coordinate is mapped directly against the Lagos State Geographic Information System (LAGIS) to confirm zero committed acquisitions or road setbacks.',
                },
                {
                  num: '2',
                  title: 'Root of Title Investigation',
                  desc: 'We audit ancestral family deeds, historical gazettes, and court records. We do not deal with unauthorized family branches or informal claimants.',
                },
                {
                  num: '3',
                  title: 'Escrow & Contract Clarity',
                  desc: 'Plain-language Deeds of Assignment, zero surprise development charges, and contract milestones protected by independent legal escrow accounts.',
                },
                {
                  num: '4',
                  title: 'Safe Diaspora Conveyancing',
                  desc: 'Remote verified digital signing, embassy-compliant Power of Attorney guidelines, and tracked door-to-door courier deed dispatch to over 18 countries.',
                },
              ].map((pillar) => (
                <div key={pillar.num} className="p-5 rounded-lg bg-surface-container-low flex flex-col">
                  <div className="w-8 h-8 rounded-full bg-primary text-secondary-fixed flex items-center justify-center font-bold text-sm mb-3 tabular-nums">
                    {pillar.num}
                  </div>
                  <h4 className="text-base font-semibold text-primary mb-2">{pillar.title}</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Eco Standards */}
      <section className="w-full py-14 px-6 lg:px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-surface-tint mb-2">
                Sustainability · Integrity
              </span>
              <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary mb-4">
                The Kaya Guiding Philosophy &amp; Eco-Standards
              </h2>
              <p className="text-base text-on-surface-variant mb-6 leading-relaxed">
                Real estate in Lagos shouldn’t mean bulldozing delicate mangroves or masking
                marshlands with cheap sandfilling. We curate naturally stable terrain and invest in
                long-term ecological stewardship.
              </p>
              <div className="bg-surface-container-low rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-primary text-[24px]">forest</span>
                  <span className="text-base text-primary font-bold">25% Canopy Tree Covenant</span>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Across all Kaya estates, a minimum of a quarter of the land perimeter is
                  permanently reserved for natural shade trees, bioswales, and carbon sequestration
                  corridors.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  icon: 'landscape',
                  title: '100% Dry Table Land',
                  desc: 'We never acquire seasonal wetlands or backfilled flood basins. Every estate sits on tested, load-bearing elevated soil that requires zero foundation piling tricks.',
                },
                {
                  icon: 'water_drop',
                  title: 'Watershed & Drainage Plan',
                  desc: 'Engineered rainwater runoff systems designed alongside natural topography. No stagnant water, zero wet-season road submersion guarantees.',
                },
                {
                  icon: 'gavel',
                  title: 'Zero Omo-Onile Indemnity',
                  desc: 'Every purchase includes an ironclad corporate indemnity deed. We assume 100% liability against indigenous interference, harassment, or unauthorized dues.',
                },
                {
                  icon: 'menu_book',
                  title: 'Education as a Public Good',
                  desc: 'Free community masterclasses, public coordinate checker checklists, and plain-English contract guides freely available to all, whether you buy from Kaya or not.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between"
                >
                  <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-4">
                    <span className="material-symbols-outlined text-[26px]">{card.icon}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-2">{card.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Legal Desk CTA */}
      <section className="w-full py-14 px-6 lg:px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="bg-primary text-on-primary rounded-xl p-8 lg:p-14 relative overflow-hidden shadow-xl">
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary-container/40 pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-60 h-60 rounded-full bg-secondary-container/10 blur-2xl pointer-events-none" />
            <div className="relative z-10 max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-secondary-fixed block mb-3">
                Direct Advisory Access
              </span>
              <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-on-primary mb-4">
                Have a Land Question or Need Title Verification?
              </h2>
              <p className="text-lg text-primary-fixed mb-8">
                Speak directly with Ella or a member of our legal conveyancing desk. No pressure, no
                aggressive sales pitches, and no speculative promises — just verified cadastral
                facts and clear legal paths.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={() => onNavigate('book-consultation')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed px-8 py-4 text-sm font-bold transition-all shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                  <span>Book a 1-on-1 Consultation</span>
                </button>
                <a
                  href={buildWhatsAppUrl('Hello Kaya Legal Desk, I would like assistance with title verification.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-container text-on-primary hover:bg-on-primary hover:text-primary px-8 py-4 text-sm font-semibold transition-all"
                >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                  <span>WhatsApp the Legal Desk</span>
                </a>
              </div>

              <div className="bg-primary-container/40 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-primary-fixed">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary-fixed text-[22px]">
                    location_on
                  </span>
                  <span>Lekki Phase 1, Lagos, Nigeria</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary-fixed text-[22px]">
                    schedule
                  </span>
                  <span>Mon – Sat: 9:00 AM – 5:30 PM WAT</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary-fixed text-[22px]">
                    verified
                  </span>
                  <span>NDPR &amp; Corporate Affairs Registered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
