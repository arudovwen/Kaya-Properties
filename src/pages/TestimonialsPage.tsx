import { FormEvent, useEffect, useState } from 'react';
import {
  INITIAL_WRITTEN_TESTIMONIALS,
  PageRoute,
  VIDEO_STORIES,
  VideoStory,
  WrittenTestimonial,
  buildWhatsAppUrl,
} from '../data/kayaData';
import { submitLead } from '../config/integrations';
import { fetchTestimonialsFromSheet } from '../services/testimonialsSheet';
import { SafeImage } from '../components/SafeImage';
import { MediaModalContent } from '../components/MediaModal';
import { ButtonSpinner } from '../components/ButtonSpinner';

interface TestimonialsPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenMedia: (content: MediaModalContent) => void;
  onShowToast: (message: string) => void;
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Stories (620+)' },
  { id: 'first-time', label: 'First-Time Buyers' },
  { id: 'diaspora', label: 'Diaspora Investors (UK, US, CA)' },
  { id: 'women', label: 'Women Building Wealth' },
  { id: 'multi-plot', label: 'Multi-Plot Investors' },
  { id: 'video', label: 'Site Handovers & Video' },
];

const WHATSAPP_CARDS = [
  {
    initials: 'AO',
    avatarClass: 'bg-primary-fixed text-primary',
    name: 'Ayomide O. (London)',
    subtitle: 'Verified Client #KP-409',
    dayLabel: 'Today · Allocation Day',
    footer: 'Verified Physical Allocation · Ibile Garden City',
    messages: [
      {
        from: 'kaya',
        text: "Good morning Ayomide! Here are the stamped coordinates from the Surveyor General's office. Beacons #IBL-042 and #IBL-043 have been set in stone today.",
        time: '09:42 AM',
      },
      {
        from: 'client',
        text: 'Ella! My brother just left the site at Ibile City. He inspected the beacons personally and sent photos. Everything is intact!',
        time: '10:15 AM',
      },
      {
        from: 'client',
        text: 'God bless Kaya Properties. Honestly after the horror stories we hear in diaspora, you guys are a rare breath of fresh air. Will buy the adjacent plot next month!',
        time: '10:16 AM',
      },
    ],
  },
  {
    initials: 'BL',
    avatarClass: 'bg-secondary-fixed text-on-secondary-fixed',
    name: 'Barrister Lukman (Legal Due Diligence)',
    subtitle: 'Independent Legal Counsel',
    dayLabel: 'Yesterday',
    footer: 'Alausa Land Bureau Search Verification',
    messages: [
      {
        from: 'client',
        text: 'Good morning Kaya Legal Desk. My independent registered surveyor just returned from charting the file at Alausa Land Bureau.',
        time: '02:14 PM',
      },
      {
        from: 'client',
        text: 'It is 100% free of acquisition, not on any committed agricultural greenbelt, and the Gazette reference is fully verified as you stated.',
        time: '02:15 PM',
      },
      {
        from: 'kaya',
        text: 'Thank you Barrister! Transparency is our mandate. Ready to proceed with the contract of sale signing whenever your client is ready.',
        time: '02:18 PM',
      },
    ],
  },
  {
    initials: 'NN',
    avatarClass: 'bg-primary-fixed-dim text-on-primary-fixed',
    name: 'Ngozi N. (Houston, TX)',
    subtitle: 'DHL Express Delivery Confirmed',
    dayLabel: 'Wednesday',
    footer: 'Diaspora International Deed Delivery',
    messages: [
      {
        from: 'client',
        text: 'Hello team, tracking says delivered! Just unboxed the envelope here in Texas. Deed of Assignment and Red Copy survey are securely in hand!',
        time: '06:22 PM',
      },
      {
        from: 'kaya',
        text: 'Congratulations Ngozi! You are officially a registered landowner in Solace Garden. Welcoming you home anytime you fly into Lagos!',
        time: '06:25 PM',
      },
      {
        from: 'client',
        text: 'Thank you for making diaspora land purchase so painless. My sisters in Atlanta will be reaching out to you tomorrow!',
        time: '06:30 PM',
      },
    ],
  },
];

export function TestimonialsPage({
  onNavigate,
  onOpenMedia,
  onShowToast,
}: TestimonialsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [writtenStories, setWrittenStories] = useState<WrittenTestimonial[]>(
    INITIAL_WRITTEN_TESTIMONIALS
  );
  const [videoStories, setVideoStories] = useState<VideoStory[]>(VIDEO_STORIES);

  useEffect(() => {
    let active = true;
    fetchTestimonialsFromSheet().then(({ written, videos }) => {
      if (!active) return;
      setWrittenStories(written);
      setVideoStories(videos);
    });
    return () => {
      active = false;
    };
  }, []);

  // Story submission form state
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [estateSelect, setEstateSelect] = useState('');
  const [buyerCategory, setBuyerCategory] = useState('');
  const [storyText, setStoryText] = useState('');
  const [consentCheck, setConsentCheck] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const visibleVideoStories = videoStories.filter(
    (v) => selectedCategory === 'all' || v.categories.includes(selectedCategory)
  );
  const visibleWrittenStories = writtenStories.filter(
    (w) => selectedCategory === 'all' || w.categories.includes(selectedCategory)
  );

  const handleStorySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !fullName.trim() || !storyText.trim() || !consentCheck) return;

    setIsSubmitting(true);
    try {
      await submitLead('testimonial', {
        fullName: fullName.trim(),
        contactInfo: contactInfo.trim(),
        estate: estateSelect,
        category: buyerCategory,
        story: storyText.trim(),
      });

      const estateLabels: Record<string, string> = {
        ibile: 'Ibile City',
        gafford: 'Gafford Estate',
        solace: 'Solace Garden',
        other: 'Kaya Estate',
      };

      const parts = fullName.trim().split(/\s+/);
      const initials =
        parts.length >= 2
          ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
          : fullName.trim().slice(0, 2).toUpperCase();

      const newStory: WrittenTestimonial = {
        id: `user-${Date.now()}`,
        title: `“${storyText.trim().slice(0, 68)}${storyText.trim().length > 68 ? '...' : ''}”`,
        body: storyText.trim(),
        author: fullName.trim(),
        initials,
        meta: `Verified Client · ${estateLabels[estateSelect] || 'Lagos'}`,
        tag: 'Deed Verified',
        categories: [buyerCategory || 'first-time'],
        avatarBg: 'bg-primary text-on-primary',
      };

      setWrittenStories((prev) => [newStory, ...prev]);
      setSubmittedSuccess(true);
      onShowToast('Thank you for sharing your journey! Your testimonial has been added below.');
      setFullName('');
      setContactInfo('');
      setEstateSelect('');
      setBuyerCategory('');
      setStoryText('');
      setConsentCheck(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* HERO / PROOF HEADER */}
      <section className="relative bg-surface py-12 lg:py-16 overflow-hidden">
        <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-secondary-fixed/20 blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary-fixed text-primary text-xs font-semibold uppercase tracking-wider">
              <span className="material-symbols-outlined material-symbols-filled text-[16px] text-primary">
                verified
              </span>
              <span>Client Stories &amp; Proof · 620+ Verified Landowners</span>
            </div>

            <h1 className="font-serif text-[36px] leading-[44px] lg:text-[56px] lg:leading-[64px] font-semibold text-primary tracking-tight text-balance">
              Real Stories. Zero Drama. Legitimate Land Ownership in Lagos.
            </h1>

            <p className="text-lg text-on-surface-variant max-w-3xl mx-auto">
              From diaspora professionals in London and Houston to first-time buyers in Lekki and women building independent wealth — discover how hundreds bought land without omo-onile hassles or sleepless nights.
            </p>
          </div>

          {/* 4-stat cluster */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: 'real_estate_agent',
                value: '620+',
                label: 'Registered & Beaconed Allocations',
                tone: 'bg-primary-fixed text-primary',
              },
              {
                icon: 'gavel',
                value: '100%',
                label: 'Free of Encumbrances & Omo-Onile',
                tone: 'bg-secondary-fixed/50 text-secondary',
              },
              {
                icon: 'star_rate',
                value: '4.9 / 5.0',
                label: 'Alausa Land Registry Rating',
                tone: 'bg-primary-fixed text-primary',
              },
              {
                icon: 'price_check',
                value: '₦0 Hidden',
                label: 'Surprise "Foundation" or "Roofing" fees',
                tone: 'bg-secondary-fixed/50 text-secondary',
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex items-start gap-4"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${stat.tone}`}
                >
                  <span className="material-symbols-outlined text-[24px]">{stat.icon}</span>
                </div>
                <div className="min-w-0">
                  <div className="font-serif text-[22px] leading-[30px] text-primary font-semibold tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-sm text-on-surface-variant">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE AUDIENCE FILTER BAR */}
      <section className="sticky top-16 lg:top-20 z-30 bg-surface/95 backdrop-blur-md py-3 shadow-[0_4px_20px_rgba(27,67,50,0.04)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar py-1">
          <div className="flex items-center gap-2 shrink-0">
            {FILTER_OPTIONS.map((opt) => {
              const active = selectedCategory === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedCategory(opt.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <div className="hidden lg:flex items-center gap-2 text-primary text-xs font-semibold shrink-0">
            <span className="material-symbols-outlined text-[16px]">verified</span>
            <span>Live verification records updated weekly</span>
          </div>
        </div>
      </section>

      {/* FEATURED VIDEO CASE STUDIES */}
      {visibleVideoStories.length > 0 && (
        <section className="w-full bg-surface-container-low py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-secondary font-semibold">
                  Video Documentation
                </span>
                <h2 className="font-serif text-[28px] leading-[36px] lg:text-[40px] lg:leading-[48px] font-semibold text-primary tracking-tight mt-1">
                  Site Handovers &amp; Physical Allocation Days
                </h2>
              </div>
              <p className="text-base text-on-surface-variant max-w-md">
                Watch real buyers receive their red-copy surveys, inspect their boundary beacons, and hold their registered Deeds in Lagos.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleVideoStories.map((story) => (
                <article
                  key={story.id}
                  className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm flex flex-col group transition-all duration-300 hover:shadow-xl"
                >
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-tertiary">
                    <SafeImage
                      src={story.image}
                      alt={story.author}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-primary/30 flex items-center justify-center">
                      <button
                        type="button"
                        aria-label={`Play video interview with ${story.author}`}
                        onClick={() =>
                          onOpenMedia({
                            title: `${story.author} — ${story.estate}`,
                            subtitle: story.badge,
                            duration: story.duration,
                            image: story.image,
                            highlights: story.transcript,
                            ctaLabel: 'Book Your Consultation',
                            ctaRoute: 'book-consultation',
                          })
                        }
                        className="w-14 h-14 rounded-full bg-surface text-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer"
                      >
                        <span className="material-symbols-outlined material-symbols-filled text-[32px] ml-0.5">
                          play_arrow
                        </span>
                      </button>
                    </div>
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-primary/85 backdrop-blur-md text-on-primary text-xs font-semibold">
                      {story.estate}
                    </div>
                    <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-surface/90 text-primary text-xs font-semibold flex items-center gap-1 tabular-nums">
                      <span className="material-symbols-outlined text-[14px]">timer</span>
                      {story.duration}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-secondary font-semibold uppercase">
                        <span className="material-symbols-outlined text-[16px]">verified</span>
                        <span>{story.badge}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-primary mt-2 leading-snug">
                        {story.quote}
                      </h3>
                      <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                        {story.summary}
                      </p>
                    </div>
                    <div className="bg-surface-container-low -mx-6 -mb-6 px-6 py-3 flex items-center justify-between">
                      <span className="text-sm font-semibold text-primary">{story.author}</span>
                      <span className="text-xs font-semibold text-on-surface-variant">
                        {story.allocated}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CURATED WRITTEN TESTIMONIALS GRID */}
      <section className="w-full bg-surface py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-wider text-secondary font-semibold">
              Verified Client Archive
            </span>
            <h2 className="font-serif text-[28px] leading-[36px] lg:text-[40px] lg:leading-[48px] font-semibold text-primary tracking-tight">
              Letters of Ownership &amp; Gratitude
            </h2>
            <p className="text-base text-on-surface-variant">
              Independent feedback cross-checked against our official deed registry and Lagos State Surveyor General records.
            </p>
          </div>

          {visibleWrittenStories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleWrittenStories.map((item) => (
                <div
                  key={item.id}
                  className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex text-secondary">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className="material-symbols-outlined material-symbols-filled text-[18px]"
                          >
                            star
                          </span>
                        ))}
                      </div>
                      <span className="px-2.5 py-0.5 rounded bg-primary-fixed text-primary text-xs font-semibold">
                        {item.tag}
                      </span>
                    </div>
                    <h4 className="text-base font-semibold text-primary leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{item.body}</p>
                  </div>
                  <div className="pt-4 flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center font-semibold text-sm shrink-0 ${item.avatarBg}`}
                    >
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-primary truncate">
                        {item.author}
                      </div>
                      <div className="text-xs text-on-surface-variant truncate">{item.meta}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-surface-container-low rounded-xl p-10 text-center space-y-3">
              <p className="text-base text-on-surface-variant">
                No written letters match this filter alone — view our video handovers above or reset filters to see all client stories.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold cursor-pointer"
              >
                Show All Stories
              </button>
            </div>
          )}
        </div>
      </section>

      {/* WHATSAPP PROOF WALL */}
      <section className="w-full bg-surface-container-low py-12 lg:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary-fixed text-primary text-xs font-semibold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[16px]">chat</span>
              <span>Unfiltered Real-Time Proof</span>
            </div>
            <h2 className="font-serif text-[28px] leading-[36px] lg:text-[40px] lg:leading-[48px] font-semibold text-primary tracking-tight">
              Raw Feedback From Our Direct WhatsApp Chats
            </h2>
            <p className="text-base text-on-surface-variant">
              Unfiltered messages shared with client consent after official survey verification, beacon staking, and physical allocation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHATSAPP_CARDS.map((chat) => (
              <div
                key={chat.name}
                className="bg-surface-container-lowest rounded-2xl shadow-md overflow-hidden flex flex-col"
              >
                <div className="bg-primary p-4 flex items-center gap-3 text-on-primary">
                  <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-xs shrink-0 ${chat.avatarClass}`}
                  >
                    {chat.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold truncate text-on-primary">
                      {chat.name}
                    </div>
                    <div className="text-xs text-on-primary-container truncate">
                      {chat.subtitle}
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-[20px]">more_vert</span>
                </div>

                <div className="p-4 bg-surface-container space-y-2.5 flex-1 flex flex-col justify-end text-sm">
                  <div className="text-center text-xs font-semibold text-on-surface-variant pb-1">
                    {chat.dayLabel}
                  </div>
                  {chat.messages.map((msg, idx) =>
                    msg.from === 'kaya' ? (
                      <div
                        key={idx}
                        className="self-end bg-primary-fixed text-on-primary-fixed p-2.5 rounded-lg max-w-[85%] shadow-sm space-y-1"
                      >
                        <p className="leading-snug">{msg.text}</p>
                        <div className="text-right text-[10px] text-on-primary-fixed-variant flex items-center justify-end gap-1 tabular-nums">
                          <span>{msg.time}</span>
                          <span className="material-symbols-outlined text-[13px]">done_all</span>
                        </div>
                      </div>
                    ) : (
                      <div
                        key={idx}
                        className="self-start bg-surface-container-lowest text-on-surface p-2.5 rounded-lg max-w-[85%] shadow-sm space-y-1"
                      >
                        <p className="leading-snug">{msg.text}</p>
                        <div className="text-right text-[10px] text-on-surface-variant tabular-nums">
                          {msg.time}
                        </div>
                      </div>
                    )
                  )}
                </div>

                <div className="p-3 bg-surface-container-lowest text-on-surface-variant text-center text-xs font-semibold">
                  {chat.footer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHARE YOUR KAYA JOURNEY FORM */}
      <section className="w-full bg-surface py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="bg-surface-container-lowest rounded-2xl p-6 lg:p-10 shadow-md space-y-6">
            <div className="text-center space-y-2 max-w-xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-secondary-fixed/50 text-secondary mx-auto flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">rate_review</span>
              </div>
              <h2 className="font-serif text-[26px] leading-[34px] font-medium text-primary tracking-tight">
                Share Your Kaya Land Journey
              </h2>
              <p className="text-base text-on-surface-variant">
                Are you an allocated landowner with Kaya Properties? Help prospective buyers and diaspora peers invest with peace of mind.
              </p>
            </div>

            <form onSubmit={handleStorySubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="story-fullName"
                    className="block text-sm font-semibold text-primary mb-1"
                  >
                    Full Legal Name *
                  </label>
                  <input
                    id="story-fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Dr. Kelechi Adeleke"
                    className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface border border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="story-contactInfo"
                    className="block text-sm font-semibold text-primary mb-1"
                  >
                    WhatsApp or Email Address *
                  </label>
                  <input
                    id="story-contactInfo"
                    type="text"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="+234 or your email"
                    className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface border border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="story-estateSelect"
                    className="block text-sm font-semibold text-primary mb-1"
                  >
                    Estate Purchased *
                  </label>
                  <select
                    id="story-estateSelect"
                    required
                    value={estateSelect}
                    onChange={(e) => setEstateSelect(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface border border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                  >
                    <option value="">Select your estate</option>
                    <option value="ibile">Ibile Garden City (Epe)</option>
                    <option value="gafford">Gafford Estate (Shapati)</option>
                    <option value="solace">Solace Garden Estate (Sangotedo)</option>
                    <option value="other">Other Kaya Verified Estate</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="story-buyerCategory"
                    className="block text-sm font-semibold text-primary mb-1"
                  >
                    Client Profile Category *
                  </label>
                  <select
                    id="story-buyerCategory"
                    required
                    value={buyerCategory}
                    onChange={(e) => setBuyerCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface border border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                  >
                    <option value="">Select category</option>
                    <option value="diaspora">Diaspora Buyer (UK, US, Canada, Europe)</option>
                    <option value="first-time">First-Time Landowner</option>
                    <option value="women">Woman Investor / Wealth Builder</option>
                    <option value="multi-plot">Commercial / Multi-Plot Land Banker</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="story-text"
                  className="block text-sm font-semibold text-primary mb-1"
                >
                  Your Story or Advice for Future Landowners *
                </label>
                <textarea
                  id="story-text"
                  rows={4}
                  required
                  value={storyText}
                  onChange={(e) => setStoryText(e.target.value)}
                  placeholder="What gave you confidence in Kaya? How was your beacon inspection or deed delivery experience? What advice would you give someone skeptical about buying land in Lagos?"
                  className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface border border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                />
              </div>

              <div className="flex items-start gap-2.5">
                <input
                  id="story-consent"
                  type="checkbox"
                  required
                  checked={consentCheck}
                  onChange={(e) => setConsentCheck(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded accent-primary cursor-pointer"
                />
                <label
                  htmlFor="story-consent"
                  className="text-sm text-on-surface-variant cursor-pointer"
                >
                  I confirm I am an allocated Kaya Properties client and grant consent for my testimonial (name &amp; review) to be featured on the website and educational literature under NDPR guidelines.
                </label>
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="px-10 py-3 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-all shadow-md inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <ButtonSpinner />
                      <span>Submitting Story...</span>
                    </>
                  ) : (
                    <span>Submit Your Story</span>
                  )}
                </button>
              </div>
            </form>

            {submittedSuccess && (
              <div className="p-4 rounded-xl bg-primary-fixed text-primary text-center text-base flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[24px]">check_circle</span>
                <span>
                  Thank you for sharing your journey! Your story has been published in our verified archive above.
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* BOTTOM CONVERSION CTA STRIP */}
      <section className="w-full bg-primary-container text-on-primary py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-primary rounded-2xl p-8 lg:p-12 text-center space-y-5 shadow-xl relative overflow-hidden">
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-primary-fixed/10 blur-3xl pointer-events-none" />

            <span className="text-xs uppercase tracking-wider text-secondary-fixed font-semibold relative z-10">
              Your Future Starts Here
            </span>
            <h2 className="font-serif text-[28px] leading-[36px] lg:text-[40px] lg:leading-[48px] font-semibold text-on-primary tracking-tight max-w-2xl mx-auto relative z-10">
              Ready to Write Your Own Land Ownership Success Story?
            </h2>
            <p className="text-lg text-primary-fixed max-w-xl mx-auto relative z-10">
              Join over 620 verified landowners who secured genuine, title-checked, zero-drama land along Lagos&apos; fastest-growing economic corridors.
            </p>
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <button
                type="button"
                onClick={() => onNavigate('book-consultation')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-fixed-dim text-sm font-semibold transition-all shadow-lg cursor-pointer"
              >
                <span>Book a Free Advisory Session</span>
                <span className="material-symbols-outlined text-[18px] ml-2">calendar_month</span>
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hello Kaya Properties! I read your client stories and would like to start my Lagos land journey.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-surface/10 text-on-primary hover:bg-surface/20 text-sm font-semibold transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px] mr-2">chat</span>
                <span>Chat on WhatsApp (Instant Response)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
