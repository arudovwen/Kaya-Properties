import { FormEvent, useState } from 'react';
import {
  IMAGES,
  PageRoute,
  WHATSAPP_DESK_NUMBER,
  buildWhatsAppUrl,
} from '../data/kayaData';
import { submitLead } from '../config/integrations';
import { ButtonSpinner } from '../components/ButtonSpinner';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
  onShowToast: (message: string) => void;
}

const FAQS = [
  {
    q: 'How quickly does the team respond to WhatsApp messages?',
    a: 'During normal Lagos operating hours (Monday to Saturday, 9:00 AM – 5:30 PM WAT), our dedicated advisory team typically replies within 10 to 15 minutes. If you message during diaspora hours (UK or North American evening), our international night desk responds or provides an immediate priority morning booking link.',
  },
  {
    q: 'Can I visit the Lekki Phase 1 office without an appointment?',
    a: 'Yes! Walk-in visitors are warmly welcomed at our Admiralty Way lounge between Monday and Friday. However, if you require a formal legal review of external survey charts or wish to speak specifically with our conveyancing counsel or principal surveyor, booking 24 hours ahead ensures their undivided time.',
  },
  {
    q: 'How do virtual inspections work for diaspora clients in the UK, US, or Canada?',
    a: 'We conduct live, unedited high-definition video walkthroughs via Zoom or WhatsApp Video. An advisor walks the perimeter beacons in real-time, displays physical compass bearings, tests local GSM reception on camera, and charts coordinate points directly to the Lagos State Lands Bureau geographic information portal with you.',
  },
  {
    q: 'Can Kaya review survey documents for land I am looking to buy elsewhere?',
    a: 'Yes. Our title verification desk offers unbiased independent coordinate search reports at Alausa (Surveyor-General’s Office). We verify whether any parcel in Lagos falls under government acquisition, committed agricultural zones, or excision boundaries, completely independent of whether it is an estate in our portfolio.',
  },
];

export function ContactPage({ onNavigate, onShowToast }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [residence, setResidence] = useState('nigeria');
  const [subject, setSubject] = useState('');
  const [channel, setChannel] = useState('WhatsApp');
  const [message, setMessage] = useState('');
  const [ndprConsent, setNdprConsent] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState({ name: '', channel: 'WhatsApp' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !fullName.trim() || !email.trim() || !phone.trim() || !subject || !ndprConsent) {
      return;
    }

    setIsSubmitting(true);
    try {
      await submitLead('contact-inquiry', {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        residence,
        subject,
        preferredChannel: channel,
        message: message.trim(),
      });
      setSubmittedInfo({ name: fullName.trim(), channel });
      setSubmitted(true);
      onShowToast('Inquiry received! An estate advisor will reply within 2 business hours.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setNdprConsent(false);
    setSubmitted(false);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Editorial Header & Hero */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[720px] h-[320px] bg-primary-fixed/30 rounded-full blur-3xl pointer-events-none -z-10" />

        <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-10 pb-16">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Direct Advisory Access · Lagos &amp; Diaspora
            </div>
            <h1 className="font-serif text-[32px] leading-[40px] lg:text-[40px] lg:leading-[48px] font-semibold text-primary tracking-tight">
              Let’s Talk Land. We’re Here to Guide Every Step.
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Whether you’re investigating a parcel in Epe, arranging an independent survey search at Alausa, or planning your first land purchase from the diaspora, our advisory desk is ready.
            </p>
          </div>

          {/* Quick Proof & Availability Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {[
              {
                icon: 'apartment',
                title: 'Lekki Phase 1 Office',
                desc: 'Open Mon–Sat, 9:00 AM – 5:30 PM WAT for walk-ins & lounge appointments.',
              },
              {
                icon: 'bolt',
                title: 'Direct WhatsApp Desk',
                desc: '< 15 mins typical response time during business hours with human advisors.',
              },
              {
                icon: 'public',
                title: 'Diaspora Concierge',
                desc: 'Flexible consultation windows tailored to WAT, GMT, BST, and US EST/CST timezones.',
              },
              {
                icon: 'verified_user',
                title: 'Zero Spam Guarantee',
                desc: 'Strict NDPR-compliant data handling. No relentless cold calling or sold leads.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-6 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
              >
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">{card.icon}</span>
                  </div>
                  <span className="text-base font-semibold text-primary">{card.title}</span>
                </div>
                <p className="text-sm text-on-surface-variant">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Main Two-Column Contact Architecture */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Physical Lounge & Office Card */}
            <div className="p-6 lg:p-8 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all duration-300 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  Physical Presence
                </span>
                <span className="text-xs font-semibold text-primary-container bg-primary-fixed/40 px-2.5 py-0.5 rounded-full">
                  Open Mon–Sat
                </span>
              </div>
              <h2 className="font-serif text-[22px] leading-[30px] font-medium text-primary">
                Lagos Consultation Lounge
              </h2>
              <div className="space-y-2.5 text-sm text-on-surface-variant">
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                    location_on
                  </span>
                  <p>
                    <strong className="text-on-surface">Plot 14, Admiralty Way</strong>
                    <br />
                    (Adjacent to Lekki-Ikoyi Link Bridge junction)
                    <br />
                    Lekki Phase 1, Lagos, Nigeria
                  </p>
                </div>
                <div className="flex items-start gap-2 pt-1">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                    schedule
                  </span>
                  <p className="tabular-nums">
                    <strong className="text-on-surface">Mon – Fri:</strong> 9:00 AM – 5:30 PM WAT
                    <br />
                    <strong className="text-on-surface">Saturday:</strong> 10:00 AM – 3:00 PM WAT
                    (Appointment suggested)
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-surface-container-low text-on-surface flex items-start gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[22px] shrink-0 mt-0.5">
                  directions_car
                </span>
                <p className="text-sm text-on-surface-variant leading-snug">
                  <strong className="text-primary font-semibold">Site Inspection Courtesy:</strong>{' '}
                  Complimentary chauffeured SUV transfer provided from the Lekki Phase 1 office for all scheduled estate site tours.
                </p>
              </div>

              <div className="pt-1">
                <a
                  href="https://maps.google.com/?q=Admiralty+Way+Lekki+Phase+1+Lagos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 w-full py-3 px-4 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-sm font-semibold transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">near_me</span>
                  <span>Get Directions via Google Maps</span>
                </a>
              </div>
            </div>

            {/* Direct Channels & Desks */}
            <div className="p-6 lg:p-8 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all duration-300 space-y-4">
              <h3 className="text-lg font-semibold text-primary">Direct Channels &amp; Desks</h3>
              <div className="space-y-3">
                <a
                  href="tel:+2348005292776"
                  className="flex items-center justify-between p-4 rounded-lg bg-surface hover:bg-surface-container-low transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-fixed/50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[20px]">call</span>
                    </div>
                    <div>
                      <div className="text-xs text-on-surface-variant uppercase">
                        Advisory Desk (Lagos / Global)
                      </div>
                      <div className="text-base font-semibold text-primary tabular-nums">
                        +234 800 529 2776
                      </div>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors text-[20px]">
                    arrow_forward
                  </span>
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Hello Kaya, I have an inquiry about land verification and current estate offers.',
                    WHATSAPP_DESK_NUMBER
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-lg bg-surface hover:bg-surface-container-low transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary">
                      <span className="material-symbols-outlined text-[20px]">chat</span>
                    </div>
                    <div>
                      <div className="text-xs text-on-surface-variant uppercase">
                        Dedicated WhatsApp Hotline
                      </div>
                      <div className="text-base font-semibold text-primary tabular-nums">
                        +234 809 111 5292
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-primary font-semibold">Chat Now</span>
                </a>

                <div className="pt-2 space-y-2">
                  <div className="flex items-center justify-between py-1.5 text-sm">
                    <span className="text-on-surface-variant">Legal &amp; Title Verification:</span>
                    <a
                      href="mailto:legal@kayaproperties.ng"
                      className="font-semibold text-primary hover:text-secondary underline decoration-dotted transition-colors"
                    >
                      legal@kayaproperties.ng
                    </a>
                  </div>
                  <div className="flex items-center justify-between py-1.5 text-sm">
                    <span className="text-on-surface-variant">General Advisory &amp; Bookings:</span>
                    <a
                      href="mailto:advisory@kayaproperties.ng"
                      className="font-semibold text-primary hover:text-secondary underline decoration-dotted transition-colors"
                    >
                      advisory@kayaproperties.ng
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Specialized Practice Leaders */}
            <div className="p-6 lg:p-8 rounded-xl bg-surface-container-lowest shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  group_work
                </span>
                <h3 className="text-lg font-semibold text-primary">Specialized Practice Leaders</h3>
              </div>
              <p className="text-sm text-on-surface-variant">
                Connect directly with designated subject leads for custom scenarios:
              </p>
              <div className="space-y-3 pt-1">
                {[
                  {
                    icon: 'female',
                    title: 'First-Time Buyers & Women Land Banking',
                    desc: 'Led by Tolani Makinde · Dedicated guidance for new landowners.',
                  },
                  {
                    icon: 'gavel',
                    title: 'Diaspora Conveyancing & Power of Attorney',
                    desc: 'Led by Bisi Olawale, Esq. · Remote closing & deed perfection.',
                  },
                  {
                    icon: 'architecture',
                    title: 'Cadastral Surveying & Coordinate Charting',
                    desc: 'Led by Surv. Nkemdilim Okoro · Surveyor-General searches & beacon audits.',
                  },
                ].map((leader) => (
                  <div
                    key={leader.title}
                    className="p-4 rounded-lg bg-surface flex items-start gap-2.5"
                  >
                    <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
                      {leader.icon}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-on-surface">{leader.title}</h4>
                      <p className="text-xs text-on-surface-variant mt-0.5">{leader.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Advisory Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 lg:p-10 rounded-xl bg-surface-container-lowest shadow-md space-y-6">
              {submitted ? (
                <div className="py-6 space-y-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary-fixed text-primary flex items-center justify-center mx-auto shadow-sm">
                    <span className="material-symbols-outlined text-[36px]">check_circle</span>
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold">
                      Confirmation Sent
                    </span>
                    <h3 className="font-serif text-[28px] leading-[36px] font-medium text-primary">
                      Thank You, {submittedInfo.name}
                    </h3>
                    <p className="text-base text-on-surface-variant">
                      Your inquiry has been routed to our advisory desk. An estate advisor will reach out via{' '}
                      <strong className="text-primary">{submittedInfo.channel}</strong> within{' '}
                      <strong>2 business hours</strong>.
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-surface-container-low text-left space-y-3 max-w-lg mx-auto">
                    <div className="text-xs uppercase tracking-wider text-secondary font-semibold">
                      What Happens Next
                    </div>
                    <ul className="space-y-2 text-sm text-on-surface-variant">
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                          task_alt
                        </span>
                        <span>
                          A certified Kaya land advisor reviews your goals and prepares relevant layout plans or Alausa survey insights.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                          task_alt
                        </span>
                        <span>
                          You will receive a direct, human response—no automated bots or unsolicited third-party calls.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">refresh</span>
                      <span>Send Another Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <div className="inline-flex items-center px-3 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold">
                      Fast Response Desk
                    </div>
                    <h2 className="font-serif text-[28px] leading-[36px] font-medium text-primary">
                      Send an Advisory Inquiry
                    </h2>
                    <p className="text-base text-on-surface-variant">
                      Fill in your details below and an estate advisor will reply with verified facts, official layout plans, or survey insights within{' '}
                      <strong>2 business hours</strong>.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-full-name"
                          className="block text-sm font-semibold text-on-surface"
                        >
                          Full Name <span className="text-error">*</span>
                        </label>
                        <input
                          id="contact-full-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Dr. Kemi Adeleke"
                          className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface placeholder:text-outline text-base outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-on-surface"
                        >
                          Email Address <span className="text-error">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="kemi@example.com"
                          className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface placeholder:text-outline text-base outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-on-surface"
                        >
                          Phone / WhatsApp Number <span className="text-error">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+234 800 000 0000"
                          className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface placeholder:text-outline text-base outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-residence"
                          className="block text-sm font-semibold text-on-surface"
                        >
                          Current Residence
                        </label>
                        <select
                          id="contact-residence"
                          value={residence}
                          onChange={(e) => setResidence(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface text-base outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all cursor-pointer"
                        >
                          <option value="nigeria">Nigeria (Lagos / Nationwide)</option>
                          <option value="uk">United Kingdom</option>
                          <option value="us">United States</option>
                          <option value="canada">Canada</option>
                          <option value="europe">Europe (Other)</option>
                          <option value="other">Other International</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-semibold text-on-surface"
                      >
                        Primary Purpose / Inquiry Topic <span className="text-error">*</span>
                      </label>
                      <select
                        id="contact-subject"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface text-base outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all cursor-pointer"
                      >
                        <option value="" disabled>
                          Select an area of interest...
                        </option>
                        <option value="estates">
                          Inquire About an Estate (Ibile Garden City, Gafford, Solace)
                        </option>
                        <option value="alausa">
                          Title Verification &amp; Alausa Charting Assistance
                        </option>
                        <option value="inspection">
                          Book a Physical or Virtual Inspection
                        </option>
                        <option value="diaspora">
                          Diaspora Buying Guidance &amp; Power of Attorney
                        </option>
                        <option value="book">
                          The Lagos Land Buyer’s Guide / Book Inquiry
                        </option>
                        <option value="general">General Question or Partnership</option>
                      </select>
                    </div>

                    {/* Preferred Follow-up Method */}
                    <div className="space-y-2 pt-1">
                      <span className="block text-sm font-semibold text-on-surface">
                        Preferred Follow-Up Method
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { value: 'WhatsApp', icon: 'chat' },
                          { value: 'Phone Call', icon: 'call' },
                          { value: 'Email', icon: 'mail' },
                          { value: 'Zoom Advisory', icon: 'videocam' },
                        ].map((opt) => {
                          const active = channel === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setChannel(opt.value)}
                              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                                active
                                  ? 'bg-primary text-on-primary'
                                  : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
                              }`}
                            >
                              <span className="material-symbols-outlined text-[16px]">
                                {opt.icon}
                              </span>
                              <span>{opt.value}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-on-surface"
                      >
                        Specific Questions / Property Goals
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your property goals, timeline, questions on land titles, or specific estates you would like to explore..."
                        className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface placeholder:text-outline text-base outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all resize-y"
                      />
                    </div>

                    <div className="flex items-start gap-2.5 pt-1">
                      <input
                        id="contact-ndpr"
                        type="checkbox"
                        required
                        checked={ndprConsent}
                        onChange={(e) => setNdprConsent(e.target.checked)}
                        className="mt-1 w-4 h-4 rounded accent-primary cursor-pointer"
                      />
                      <label
                        htmlFor="contact-ndpr"
                        className="text-sm text-on-surface-variant cursor-pointer"
                      >
                        I consent to Kaya Properties processing my contact details in strict compliance with the{' '}
                        <strong>Nigeria Data Protection Regulation (NDPR)</strong> solely for land advisory. Zero spam guarantee.
                      </label>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        aria-busy={isSubmitting}
                        className="w-full py-4 px-6 rounded-full bg-primary hover:bg-primary-container text-on-primary text-sm font-semibold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <ButtonSpinner />
                            <span>Sending Inquiry...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Inquiry to Advisory Desk</span>
                            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Office Map & Transit Logistics Card */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 w-full">
        <div className="rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative min-h-[380px] bg-surface-container flex items-center justify-center overflow-hidden">
            <img
              src={IMAGES.contactMap}
              alt="Map showing Kaya Properties Lounge on Admiralty Way, Lekki Phase 1, Lagos"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px]" />
            <div className="relative z-10 p-5 rounded-xl bg-surface-container-lowest/95 backdrop-blur-md shadow-xl max-w-xs text-on-surface border border-outline-variant/10 text-center space-y-2">
              <div className="inline-flex w-12 h-12 rounded-full bg-primary text-on-primary items-center justify-center shadow-md mx-auto">
                <span className="material-symbols-outlined text-[24px]">location_on</span>
              </div>
              <h4 className="text-base font-semibold text-primary">Kaya Properties Lounge</h4>
              <p className="text-sm text-on-surface-variant">
                Plot 14 Admiralty Way, Lekki Phase 1
              </p>
              <div className="pt-1 flex justify-center gap-2 text-xs text-secondary font-semibold">
                <span>· 3 mins from Ikoyi Bridge</span>
                <span>· Valet Parking</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between space-y-5">
            <div>
              <span className="text-xs uppercase tracking-wider text-secondary font-semibold">
                Transit Logistics
              </span>
              <h3 className="font-serif text-[22px] leading-[30px] font-medium text-primary mt-1 mb-2.5">
                Visiting Kaya from the Airport or Island
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Planning a site inspection directly during your Lagos stay? We accommodate visiting investors with end-to-end local navigation:
              </p>
              <div className="mt-4 space-y-3 text-sm text-on-surface">
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                    flight_land
                  </span>
                  <div>
                    <strong>Murtala Muhammed Int&apos;l Airport (LOS):</strong>
                    <br />
                    Approx. 45–60 mins via Third Mainland Bridge or Osborne road bypass.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                    commute
                  </span>
                  <div>
                    <strong>From Ikoyi &amp; Victoria Island:</strong>
                    <br />
                    Under 5 minutes via the Lekki-Ikoyi Link Bridge tollgate.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                    local_taxi
                  </span>
                  <div>
                    <strong>Diaspora Airport Concierge:</strong>
                    <br />
                    Pre-arranged private transfers from your hotel or residence can be coordinated with our advisory desk prior to inspection days.
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(
                  'Hello Kaya, I am planning a visit to Lagos and would like to coordinate an office consultation.',
                  WHATSAPP_DESK_NUMBER
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary transition-colors"
              >
                <span>Coordinate Your Lagos Visit Itinerary</span>
                <span className="material-symbols-outlined text-[18px]">east</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation & Contact FAQs */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 w-full">
        <div className="max-w-3xl mx-auto text-center space-y-2 mb-10">
          <span className="text-xs uppercase tracking-wider text-secondary font-semibold">
            Clear Answers
          </span>
          <h2 className="font-serif text-[28px] leading-[36px] lg:text-[40px] lg:leading-[48px] font-semibold text-primary">
            Consultation &amp; Contact FAQs
          </h2>
          <p className="text-base text-on-surface-variant">
            Everything you should know prior to engaging our advisory desk.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-xl bg-surface-container-lowest p-5 shadow-sm transition-all duration-200"
            >
              <summary className="flex justify-between items-center text-lg font-semibold text-primary cursor-pointer list-none gap-4">
                <span>{faq.q}</span>
                <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform shrink-0">
                  expand_more
                </span>
              </summary>
              <p className="mt-3 text-base text-on-surface-variant leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Pre-Footer Direct CTA Banner */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16 w-full">
        <div className="rounded-xl bg-primary text-on-primary p-8 lg:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 text-center md:text-left z-10">
            <span className="text-xs uppercase tracking-wider text-secondary-fixed font-semibold">
              Instant Clarity
            </span>
            <h3 className="font-serif text-[26px] leading-[34px] font-medium text-on-primary">
              Need an immediate answer before sending a form?
            </h3>
            <p className="text-base text-primary-fixed max-w-xl">
              Speak with our client lead directly on WhatsApp or select a specific calendar time that aligns with your timezone.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 z-10 shrink-0 w-full sm:w-auto">
            <a
              href={buildWhatsAppUrl(
                'Hello Ella, I have a question before submitting a consultation request.',
                WHATSAPP_DESK_NUMBER
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container px-6 py-3.5 text-sm font-semibold transition-colors shadow-md"
            >
              <span className="material-symbols-outlined text-[20px]">chat</span>
              <span>Chat with Ella on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('book-consultation')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-lowest text-primary hover:bg-surface-container px-6 py-3.5 text-sm font-semibold transition-colors shadow-md cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">calendar_month</span>
              <span>Book a 1-on-1 Consultation</span>
            </button>
          </div>
          <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-primary-container/40 pointer-events-none blur-2xl" />
        </div>
      </section>
    </div>
  );
}
