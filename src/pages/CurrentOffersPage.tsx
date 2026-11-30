import { useMemo, useState } from 'react';
import { Estate, PageRoute, buildWhatsAppUrl } from '../data/kayaData';
import { SafeImage } from '../components/SafeImage';

interface CurrentOffersPageProps {
  estates: Estate[];
  onNavigate: (route: PageRoute, estateSlug?: string) => void;
  onShowToast: (message: string) => void;
}

function formatMillions(price: number): string {
  const m = price / 1000000;
  return `₦${Number.isInteger(m) ? m : m.toFixed(1)}M`;
}

export function CurrentOffersPage({
  estates,
  onNavigate,
  onShowToast,
}: CurrentOffersPageProps) {
  const [locationFilter, setLocationFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sizeFilter, setSizeFilter] = useState('all');
  const [sentBrochures, setSentBrochures] = useState<Record<string, boolean>>({});

  const calculatorOptions = useMemo(() => {
    return estates.flatMap((estate) => {
      const opts = [
        {
          id: `${estate.slug}-starting`,
          label: `${estate.name} — ${estate.startingLabel} (${formatMillions(estate.startingPrice)})`,
          price: estate.startingPrice,
        },
      ];
      if (estate.executivePrice && estate.executivePrice !== estate.startingPrice) {
        opts.push({
          id: `${estate.slug}-executive`,
          label: `${estate.name} — ${estate.executiveLabel} (${formatMillions(estate.executivePrice)})`,
          price: estate.executivePrice,
        });
      }
      return opts;
    });
  }, [estates]);

  const [selectedCalcId, setSelectedCalcId] = useState<string>('');
  const [spreadMonths, setSpreadMonths] = useState<number>(6);

  const activeCalcOption =
    calculatorOptions.find((opt) => opt.id === selectedCalcId) || calculatorOptions[0];
  const selectedCalcPrice = activeCalcOption?.price ?? 3500000;

  const filteredEstates = useMemo(() => {
    return estates.filter((estate) => {
      const matchLoc = locationFilter === 'all' || estate.filterLocation === locationFilter;
      let matchPrice = true;
      if (priceFilter === 'under-5m') matchPrice = estate.startingPrice < 5000000;
      else if (priceFilter === '5m-15m')
        matchPrice = estate.startingPrice >= 5000000 && estate.startingPrice <= 15000000;
      else if (priceFilter === 'above-15m') matchPrice = estate.startingPrice > 15000000;
      const matchSize = sizeFilter === 'all' || estate.filterSizes.includes(sizeFilter);
      return matchLoc && matchPrice && matchSize;
    });
  }, [estates, locationFilter, priceFilter, sizeFilter]);

  const deposit = Math.round(selectedCalcPrice * 0.3);
  const balance = selectedCalcPrice - deposit;
  const monthly = Math.round(balance / spreadMonths);

  const formatNaira = (amount: number) => '₦' + amount.toLocaleString('en-NG');

  const handleBrochureRequest = (estateName: string) => {
    setSentBrochures((prev) => ({ ...prev, [estateName]: true }));
    onShowToast(`${estateName} dossier & survey charting brief prepared for download.`);
    setTimeout(() => {
      setSentBrochures((prev) => ({ ...prev, [estateName]: false }));
    }, 2500);
  };

  const resetFilters = () => {
    setLocationFilter('all');
    setPriceFilter('all');
    setSizeFilter('all');
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section className="relative w-full bg-surface-container-low overflow-hidden py-12 lg:py-16">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-surface-tint block">
                Verified Lagos Portfolio · 2025
              </span>
              <h1 className="font-serif text-[36px] sm:text-[48px] lg:text-[56px] leading-tight font-semibold text-primary">
                Current Estate Offers
              </h1>
              <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
                Thoughtfully curated, eco-conscious land estates across Lagos. Every parcel is
                backed by verifiable title documentation, sustainable infrastructure, and transparent,
                zero-pressure advisory.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm w-full lg:w-auto flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-[24px]">
                    verified_user
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-base font-semibold text-primary">100% Title Verified</p>
                  <p className="text-sm text-on-surface-variant">Survey, Deed &amp; C of O ready</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 -mt-6 relative z-10">
        <div className="bg-surface-container-lowest rounded-xl shadow-md p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-on-surface" htmlFor="filter-location">
                Location
              </label>
              <div className="relative">
                <select
                  id="filter-location"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full appearance-none bg-surface-container-low text-on-surface text-sm rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="all">All Lagos Locations</option>
                  <option value="epe">Epe</option>
                  <option value="shapati">Shapati, Ibeju-Lekki</option>
                  <option value="sangotedo">Sangotedo Corridor</option>
                  <option value="ibeju-lekki">Ibeju-Lekki</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[20px]">
                  expand_more
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-on-surface" htmlFor="filter-price">
                Price Range (₦)
              </label>
              <div className="relative">
                <select
                  id="filter-price"
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value)}
                  className="w-full appearance-none bg-surface-container-low text-on-surface text-sm rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="all">All Price Ranges</option>
                  <option value="under-5m">Under ₦5,000,000</option>
                  <option value="5m-15m">₦5,000,000 – ₦15,000,000</option>
                  <option value="above-15m">Above ₦15,000,000</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[20px]">
                  expand_more
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-on-surface" htmlFor="filter-size">
                Plot Size
              </label>
              <div className="relative">
                <select
                  id="filter-size"
                  value={sizeFilter}
                  onChange={(e) => setSizeFilter(e.target.value)}
                  className="w-full appearance-none bg-surface-container-low text-on-surface text-sm rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="all">All Plot Sizes</option>
                  <option value="300sqm">300 sqm</option>
                  <option value="500sqm">500 sqm</option>
                  <option value="bungalow">Eco-Bungalow (450 sqm)</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[20px]">
                  expand_more
                </span>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={resetFilters}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-highest px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">restart_alt</span>
                <span>Reset Filters</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Available Land & Homes Grid */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-surface-tint">
              01. Curated Estates
            </span>
            <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary mt-1">
              Available Land &amp; Homes
            </h2>
          </div>
          <p className="text-sm text-on-surface-variant tabular-nums">
            Showing {filteredEstates.length} of {estates.length} verified estates
          </p>
        </div>

        {filteredEstates.length === 0 ? (
          <div className="text-center py-12 bg-surface-container-low rounded-xl">
            <span className="material-symbols-outlined text-primary text-[40px] mb-2">
              search_off
            </span>
            <h3 className="font-serif text-[22px] text-primary">
              No estates match your current filters
            </h3>
            <p className="text-base text-on-surface-variant mt-1 mb-4">
              Try adjusting your location, price range, or plot size selection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold cursor-pointer"
            >
              Show All Estates
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredEstates.map((estate) => {
              const isSent = sentBrochures[estate.name];
              return (
                <article
                  key={estate.slug}
                  className="bg-surface-container-lowest rounded-xl shadow-md overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1"
                >
                  <div
                    onClick={() => onNavigate('estate-detail', estate.slug)}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-surface-container cursor-pointer"
                  >
                    <SafeImage
                      src={estate.image}
                      alt={estate.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      fallbackLabel={estate.name}
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span
                        className={`px-3 py-1 rounded-md text-xs font-semibold ${
                          estate.badgeTone === 'gold'
                            ? 'bg-secondary-container text-on-secondary-fixed'
                            : 'bg-primary-fixed text-on-primary-fixed'
                        }`}
                      >
                        {estate.badgeText}
                      </span>
                      <span className="px-3 py-1 rounded-md bg-surface/90 backdrop-blur-sm text-primary text-xs font-semibold inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">
                          {estate.ecoIcon}
                        </span>
                        {estate.ecoHighlight}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <button
                            type="button"
                            onClick={() => onNavigate('estate-detail', estate.slug)}
                            className="font-serif text-[26px] leading-tight font-medium text-primary hover:underline text-left cursor-pointer"
                          >
                            {estate.name}
                          </button>
                          <p className="text-sm text-on-surface-variant inline-flex items-center gap-1 mt-1">
                            <span className="material-symbols-outlined text-[16px] text-surface-tint">
                              location_on
                            </span>
                            <span>{estate.location}</span>
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs font-semibold text-on-surface-variant">
                            Starting from
                          </p>
                          <p className="text-lg font-semibold text-primary tabular-nums">
                            {formatNaira(estate.startingPrice)}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 bg-surface-container-low rounded-lg p-4">
                        <div>
                          <p className="text-xs font-semibold text-on-surface-variant">Plot Sizes</p>
                          <p className="text-sm font-semibold text-on-surface tabular-nums">
                            {estate.plotSizesLabel}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-on-surface-variant">
                            Title Status
                          </p>
                          <p className="text-sm font-semibold text-primary">{estate.titleStatus}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate('estate-detail', estate.slug)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-primary text-on-primary hover:bg-primary-container px-4 py-2.5 text-sm font-semibold transition-colors text-center cursor-pointer whitespace-nowrap"
                      >
                        <span>Explore Estate</span>
                        <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Kaya Properties, I am interested in ${estate.name}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 rounded-full bg-primary-fixed text-on-primary-fixed hover:bg-primary-fixed-dim px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <span className="material-symbols-outlined text-[18px]">chat</span>
                        <span>WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleBrochureRequest(estate.name)}
                        className="inline-flex items-center justify-center gap-1 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-highest px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {isSent ? 'check' : 'download'}
                        </span>
                        <span>{isSent ? 'Sent' : 'Brochure'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Payment Plan Calculator */}
      <section className="w-full bg-surface-container-low py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-surface-tint">
                02. Flexible Ownership
              </span>
              <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary">
                Payment Plan Calculator
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Structure your land acquisition at your own pace. Select your preferred estate,
                plot size, and spread duration to preview your estimated monthly commitment with a
                30% initial deposit.
              </p>
              <div className="bg-primary-fixed/60 rounded-xl p-4 flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-[22px] shrink-0 mt-0.5">
                  info
                </span>
                <p className="text-sm text-on-primary-fixed">
                  All payment plans are transparent with zero hidden administrative fees. Outright
                  payment attracts a 5% eco-bonus discount.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-surface-container-lowest rounded-xl shadow-md p-6 lg:p-10 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      className="block text-sm font-semibold text-on-surface"
                      htmlFor="calc-estate"
                    >
                      Select Estate &amp; Plot Size
                    </label>
                    <div className="relative">
                      <select
                        id="calc-estate"
                        value={activeCalcOption?.id ?? ''}
                        onChange={(e) => setSelectedCalcId(e.target.value)}
                        className="w-full appearance-none bg-surface-container-low text-on-surface text-sm rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        {calculatorOptions.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[20px]">
                        expand_more
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-sm font-semibold text-on-surface">
                      Spread Duration
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {[6, 12, 18].map((months) => (
                        <button
                          key={months}
                          type="button"
                          onClick={() => setSpreadMonths(months)}
                          className={`rounded-lg py-3 text-sm font-semibold transition-colors cursor-pointer tabular-nums ${
                            spreadMonths === months
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                          }`}
                        >
                          {months} Mos
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-primary text-on-primary rounded-xl p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary-fixed">
                        Estimated Monthly Payment
                      </p>
                      <p className="font-serif text-[40px] sm:text-[48px] leading-tight font-semibold text-secondary-fixed mt-1 tabular-nums">
                        {formatNaira(monthly)}
                      </p>
                    </div>
                    <div className="sm:text-right">
                      <p className="text-xs font-semibold text-primary-fixed">
                        30% Initial Deposit
                      </p>
                      <p className="text-xl font-semibold text-on-primary tabular-nums">
                        {formatNaira(deposit)}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="w-full h-2.5 rounded-full bg-primary-container overflow-hidden flex">
                      <div className="h-full bg-secondary-fixed w-[30%]" />
                      <div className="h-full bg-primary-fixed w-[70%]" />
                    </div>
                    <div className="flex justify-between text-xs font-semibold text-primary-fixed tabular-nums">
                      <span>30% Deposit</span>
                      <span>70% Spread over {spreadMonths} months</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plain-Language Title Verification */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-16">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-surface-tint">
            03. Eco Promise &amp; Transparent Proof
          </span>
          <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight font-semibold text-primary mt-1">
            Plain-Language Title Verification
          </h2>
          <p className="text-base text-on-surface-variant mt-2 leading-relaxed">
            We believe every landowner deserves absolute clarity before committing a single Naira.
            Here is what our three core title documents mean for your peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: 'map',
              title: 'Registered Survey Plan',
              desc: "Your land's exact GPS coordinates and boundaries, charted by a licensed surveyor and lodged with the Lagos State Surveyor-General. It proves the land is free from government acquisition.",
            },
            {
              icon: 'contract',
              title: 'Deed of Assignment',
              desc: 'The legal contract that officially transfers ownership from Kaya Properties to you. Once signed and stamped, it serves as your irrevocable proof of purchase and rightful ownership.',
            },
            {
              icon: 'workspace_premium',
              title: 'Certificate of Occupancy (C of O)',
              desc: "The highest-ranking land title issued by the Lagos State Government, granting you statutory rights for 99 years. It maximizes your property's resale value and bankability.",
            },
          ].map((doc) => (
            <div
              key={doc.title}
              className="bg-surface-container-lowest rounded-xl shadow-sm p-6 space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-[24px]">
                  {doc.icon}
                </span>
              </div>
              <h3 className="font-serif text-[22px] font-medium text-primary">{doc.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{doc.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
