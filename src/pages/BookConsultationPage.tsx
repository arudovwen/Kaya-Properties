import { FormEvent, useMemo, useState } from 'react';
import { PageRoute, buildWhatsAppUrl } from '../data/kayaData';
import { INTEGRATIONS, submitLead } from '../config/integrations';
import { ButtonSpinner } from '../components/ButtonSpinner';

interface BookConsultationPageProps {
  onNavigate: (route: PageRoute) => void;
  onShowToast: (message: string) => void;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const TIME_SLOTS = [
  '09:30 AM',
  '11:00 AM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
  '06:00 PM',
];

const CONSULTATION_TYPES = [
  {
    type: 'Zoom Video Call',
    title: 'Zoom Call',
    subtitle: 'Screen-share maps',
    icon: 'videocam',
  },
  {
    type: 'WhatsApp Call',
    title: 'WhatsApp Call',
    subtitle: 'Voice or video',
    icon: 'chat',
  },
  {
    type: 'Phone Call',
    title: 'Phone Call',
    subtitle: 'Direct advisory line',
    icon: 'call',
  },
  {
    type: 'In-person in Lagos',
    title: 'In-person (Lagos)',
    subtitle: 'Lekki Phase 1 Office',
    icon: 'location_on',
  },
];

export function BookConsultationPage({
  onNavigate,
  onShowToast,
}: BookConsultationPageProps) {
  const [currentYear, setCurrentYear] = useState(2025);
  const [currentMonth, setCurrentMonth] = useState(2); // March
  const [selectedDay, setSelectedDay] = useState(12);
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [selectedType, setSelectedType] = useState('Zoom Video Call');
  const [timezone, setTimezone] = useState<'WAT' | 'GMT' | 'EST'>('WAT');

  // Form fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [interest, setInterest] = useState('Lagos buyer');
  const [budget, setBudget] = useState('');
  const [notes, setNotes] = useState('');
  const [ndprConsent, setNdprConsent] = useState(true);
  const [confirmed, setConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const summaryText = useMemo(() => {
    const shortMonth = MONTH_NAMES[currentMonth].slice(0, 3);
    const dayName = DAY_NAMES[new Date(currentYear, currentMonth, selectedDay).getDay()];
    return `${dayName}, ${shortMonth} ${selectedDay} · ${selectedTime} ${timezone} · ${selectedType}`;
  }, [currentYear, currentMonth, selectedDay, selectedTime, timezone, selectedType]);

  const handlePrevMonth = () => {
    setSelectedDay(1);
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    setSelectedDay(1);
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !fullName.trim() || !email.trim() || !ndprConsent) return;
    setIsSubmitting(true);
    try {
      await submitLead('consultation', {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        country: country.trim(),
        interest,
        budget,
        notes: notes.trim(),
        date: `${MONTH_NAMES[currentMonth]} ${selectedDay}, ${currentYear}`,
        time: `${selectedTime} ${timezone}`,
        consultationType: selectedType,
      });
      setConfirmed(true);
      onShowToast(
        `Consultation confirmed for ${MONTH_NAMES[currentMonth].slice(0, 3)} ${selectedDay} at ${selectedTime} ${timezone}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setCountry('');
    setNotes('');
    setConfirmed(false);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Section 1: Editorial Header & Time-Zone Reassurance */}
      <section className="relative w-full pt-12 pb-10 lg:pt-16 lg:pb-14 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed">
                <span className="material-symbols-outlined text-[16px]">verified_user</span>
                <span className="text-xs font-semibold uppercase tracking-wider">
                  1-on-1 Land Advisory
                </span>
              </div>
              <h1 className="font-serif text-[36px] leading-[44px] lg:text-[56px] lg:leading-[64px] font-semibold tracking-tight text-primary">
                Let’s talk land. Book your 1-on-1 consultation.
              </h1>
              <p className="text-lg text-on-surface-variant max-w-2xl">
                No pressure, no speculative hype—just clear, verified answers on Lagos land titles, eco-conscious estates, and safe acquisition pathways.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-surface-container-low rounded-xl p-5 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">public</span>
                </div>
                <div className="space-y-1">
                  <p className="text-base font-semibold text-primary">
                    Lagos &amp; Diaspora Friendly
                  </p>
                  <p className="text-sm text-on-surface-variant">
                    Slots adapt to WAT (Lagos), GMT/BST (UK), and EST/PST (North America) so you can connect comfortably.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Two-Column Interactive Booking Workspace */}
      <section className="w-full pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {INTEGRATIONS.calendlyUrl ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-4 sm:p-6 shadow-[0_8px_24px_rgba(27,67,50,0.06)]">
                <iframe
                  title="Schedule a 1-on-1 Kaya Properties Consultation"
                  src={INTEGRATIONS.calendlyUrl}
                  className="w-full min-h-[680px] rounded-lg border-0"
                />
              </div>
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-primary-container text-on-primary rounded-xl p-6 lg:p-7 shadow-[0_8px_24px_rgba(27,67,50,0.12)] space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">forum</span>
                    </div>
                    <div>
                      <h3 className="font-serif text-[20px] leading-[28px] font-medium text-secondary-fixed">
                        Prefer WhatsApp?
                      </h3>
                      <p className="text-sm text-primary-fixed">
                        Instant response during Lagos business hours.
                      </p>
                    </div>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Kaya Properties, I'd like to schedule a 1-on-1 land consultation."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed px-6 py-3 text-sm font-semibold transition-colors shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[18px]">chat</span>
                    <span>Chat on WhatsApp Now</span>
                  </a>
                </div>
              </div>
            </div>
          ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Calendar, Time Picker & Consultation Type */}
            <div className="lg:col-span-5 space-y-6">
              {/* Calendar Card */}
              <div className="bg-surface-container-lowest rounded-xl p-6 lg:p-7 shadow-[0_8px_24px_rgba(27,67,50,0.06)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-xs font-semibold uppercase text-secondary tracking-wider">
                      Step 01
                    </span>
                    <h2 className="font-serif text-[22px] leading-[30px] font-medium text-primary">
                      Select Date &amp; Time
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous month"
                      onClick={handlePrevMonth}
                      className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-primary-fixed text-primary flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                    </button>
                    <span className="text-sm font-semibold text-primary min-w-[118px] text-center tabular-nums">
                      {MONTH_NAMES[currentMonth]} {currentYear}
                    </span>
                    <button
                      type="button"
                      aria-label="Next month"
                      onClick={handleNextMonth}
                      className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-primary-fixed text-primary flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                    </button>
                  </div>
                </div>

                {/* Days of Week */}
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                    <span key={d} className="text-xs font-semibold text-outline py-1">
                      {d}
                    </span>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-1.5 mb-6 tabular-nums">
                  {Array.from({ length: firstDay }).map((_, idx) => (
                    <div key={`empty-${idx}`} />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const day = idx + 1;
                    const isSelected = day === selectedDay;
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedDay(day)}
                        className={`w-full aspect-square rounded-full text-sm transition-all flex items-center justify-center cursor-pointer ${
                          isSelected
                            ? 'font-semibold bg-primary text-on-primary shadow-sm'
                            : 'text-on-surface hover:bg-primary-fixed hover:text-primary'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                {/* Timezone & Time Slots */}
                <div className="bg-surface-container-low rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-primary flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px] text-secondary">
                        schedule
                      </span>
                      Available Times
                    </span>
                    <div className="flex items-center gap-1 bg-surface-container-lowest p-0.5 rounded-full">
                      {(['WAT', 'GMT', 'EST'] as const).map((tz) => (
                        <button
                          key={tz}
                          type="button"
                          onClick={() => setTimezone(tz)}
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                            timezone === tz
                              ? 'bg-primary text-on-primary'
                              : 'text-on-surface-variant hover:text-primary'
                          }`}
                        >
                          {tz}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 tabular-nums">
                    {TIME_SLOTS.map((slot) => {
                      const active = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`py-2.5 px-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-container-lowest text-on-surface hover:bg-primary-fixed hover:text-primary'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Consultation Type Selector */}
              <div className="bg-surface-container-lowest rounded-xl p-6 lg:p-7 shadow-[0_8px_24px_rgba(27,67,50,0.06)] space-y-4">
                <div>
                  <span className="text-xs font-semibold uppercase text-secondary tracking-wider">
                    Step 02
                  </span>
                  <h2 className="font-serif text-[22px] leading-[30px] font-medium text-primary">
                    Consultation Format
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {CONSULTATION_TYPES.map((ct) => {
                    const active = selectedType === ct.type;
                    return (
                      <button
                        key={ct.type}
                        type="button"
                        onClick={() => setSelectedType(ct.type)}
                        className={`flex items-center gap-3 p-3.5 rounded-xl text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-primary text-on-primary shadow-sm'
                            : 'bg-surface-container-low text-on-surface hover:bg-primary-fixed/60'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-[20px] shrink-0 ${
                            active ? 'text-secondary-fixed' : 'text-primary'
                          }`}
                        >
                          {ct.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{ct.title}</p>
                          <p
                            className={`text-xs truncate ${
                              active ? 'opacity-80' : 'text-on-surface-variant'
                            }`}
                          >
                            {ct.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct WhatsApp Card */}
              <div className="bg-primary-container text-on-primary rounded-xl p-6 lg:p-7 shadow-[0_8px_24px_rgba(27,67,50,0.12)] relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-secondary-container/15 blur-2xl pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">forum</span>
                    </div>
                    <div>
                      <h3 className="font-serif text-[20px] leading-[28px] font-medium text-secondary-fixed">
                        Prefer WhatsApp?
                      </h3>
                      <p className="text-sm text-primary-fixed">
                        Instant response during Lagos business hours.
                      </p>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello Kaya, I'd like to book a ${selectedType} consultation on ${MONTH_NAMES[currentMonth]} ${selectedDay} at ${selectedTime} ${timezone}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed px-6 py-3 text-sm font-semibold transition-colors shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[18px]">chat</span>
                    <span>Chat on WhatsApp Now</span>
                  </a>

                  <div className="flex items-start gap-2 pt-1 text-primary-fixed/90">
                    <span className="material-symbols-outlined text-[16px] text-secondary-fixed shrink-0 mt-0.5">
                      info
                    </span>
                    <p className="text-xs leading-relaxed">
                      Confirmation preview: You’ll receive a calendar invite, Zoom/office details, and a pre-call title checklist immediately.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Booking Form */}
            <div className="lg:col-span-7">
              <div className="bg-surface-container-lowest rounded-xl p-6 lg:p-10 shadow-[0_8px_24px_rgba(27,67,50,0.06)]">
                {/* Selected Summary Bar */}
                <div className="bg-primary-fixed/50 rounded-xl p-4 mb-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-[22px]">
                      event_available
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase text-on-primary-fixed-variant">
                        Your Selected Slot
                      </p>
                      <p className="text-base font-semibold text-primary tabular-nums">
                        {summaryText}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-surface-container-lowest text-primary tabular-nums">
                    30 Mins · Free
                  </span>
                </div>

                {confirmed ? (
                  <div className="py-8 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-primary-fixed text-primary flex items-center justify-center mx-auto">
                      <span className="material-symbols-outlined text-[32px]">check_circle</span>
                    </div>
                    <div className="space-y-2 max-w-md mx-auto">
                      <h3 className="font-serif text-[28px] leading-[36px] font-medium text-primary">
                        Consultation Confirmed
                      </h3>
                      <p className="text-base text-on-surface-variant leading-relaxed">
                        Thank you, <strong>{fullName}</strong>. Your{' '}
                        <strong>{selectedType}</strong> is scheduled for{' '}
                        <strong>
                          {MONTH_NAMES[currentMonth].slice(0, 3)} {selectedDay}, {currentYear} at{' '}
                          {selectedTime} {timezone}
                        </strong>
                        . We’ve sent the invite and pre-call title checklist to{' '}
                        <strong>{email}</strong>.
                      </p>
                    </div>
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Kaya Properties, I just booked a ${selectedType} for ${MONTH_NAMES[currentMonth].slice(0, 3)} ${selectedDay}, ${currentYear} at ${selectedTime} ${timezone}. Name: ${fullName} (${country || interest}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container px-6 py-2.5 text-sm font-semibold transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">chat</span>
                        <span>Send Slot to WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center rounded-full bg-surface-container-low text-primary hover:bg-primary-fixed px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Schedule Another Session
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label
                          htmlFor="consult-full-name"
                          className="block text-sm font-semibold text-primary"
                        >
                          Full Name
                        </label>
                        <input
                          id="consult-full-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g., Adaora Okafor"
                          className="w-full rounded-lg bg-surface-container-low px-4 py-3 text-base text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="consult-phone"
                          className="block text-sm font-semibold text-primary"
                        >
                          Phone / WhatsApp Number
                        </label>
                        <input
                          id="consult-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+234 800 000 0000"
                          className="w-full rounded-lg bg-surface-container-low px-4 py-3 text-base text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label
                          htmlFor="consult-email"
                          className="block text-sm font-semibold text-primary"
                        >
                          Email Address
                        </label>
                        <input
                          id="consult-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="adaora@example.com"
                          className="w-full rounded-lg bg-surface-container-low px-4 py-3 text-base text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="consult-country"
                          className="block text-sm font-semibold text-primary"
                        >
                          Country of Residence
                        </label>
                        <input
                          id="consult-country"
                          type="text"
                          required
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          placeholder="e.g., Nigeria, United Kingdom, USA"
                          className="w-full rounded-lg bg-surface-container-low px-4 py-3 text-base text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label
                          htmlFor="consult-interest"
                          className="block text-sm font-semibold text-primary"
                        >
                          Primary Interest
                        </label>
                        <div className="relative">
                          <select
                            id="consult-interest"
                            required
                            value={interest}
                            onChange={(e) => setInterest(e.target.value)}
                            className="w-full appearance-none rounded-lg bg-surface-container-low px-4 py-3 pr-10 text-base text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all"
                          >
                            <option value="Lagos buyer">Lagos Buyer (Residential / Land)</option>
                            <option value="Diaspora">Diaspora Investor</option>
                            <option value="Investor">Portfolio / Commercial Investor</option>
                            <option value="Women's land ownership">
                              Women’s Land Ownership Initiative
                            </option>
                          </select>
                          <span className="material-symbols-outlined text-[20px] text-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            expand_more
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="consult-budget"
                          className="block text-sm font-semibold text-primary"
                        >
                          Budget Range{' '}
                          <span className="text-sm text-outline font-normal">(Optional)</span>
                        </label>
                        <div className="relative">
                          <select
                            id="consult-budget"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            className="w-full appearance-none rounded-lg bg-surface-container-low px-4 py-3 pr-10 text-base text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all"
                          >
                            <option value="">Prefer to discuss on call</option>
                            <option value="5M - 15M">₦5M – ₦15M</option>
                            <option value="15M - 35M">₦15M – ₦35M</option>
                            <option value="35M - 75M">₦35M – ₦75M</option>
                            <option value="75M+">₦75M+</option>
                          </select>
                          <span className="material-symbols-outlined text-[20px] text-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            expand_more
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="consult-notes"
                        className="block text-sm font-semibold text-primary"
                      >
                        Questions or Specific Estates{' '}
                        <span className="text-sm text-outline font-normal">(Optional)</span>
                      </label>
                      <textarea
                        id="consult-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us if you're looking at a specific corridor (e.g., Epe, Ibeju-Lekki) or have title questions..."
                        className="w-full rounded-lg bg-surface-container-low px-4 py-3 text-base text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all resize-none"
                      />
                    </div>

                    <div className="bg-surface-container-low rounded-lg p-4">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          checked={ndprConsent}
                          onChange={(e) => setNdprConsent(e.target.checked)}
                          className="mt-1 w-4 h-4 rounded accent-primary cursor-pointer shrink-0"
                        />
                        <span className="text-sm text-on-surface-variant">
                          I consent to Kaya Properties &amp; Investment processing my personal data to schedule and conduct this consultation in accordance with the{' '}
                          <button
                            type="button"
                            onClick={() => onNavigate('privacy')}
                            className="text-primary font-semibold underline hover:text-secondary cursor-pointer"
                          >
                            Nigeria Data Protection (NDPR) Privacy Policy
                          </button>
                          .
                        </span>
                      </label>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        aria-busy={isSubmitting}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container px-8 py-4 text-sm font-semibold transition-all shadow-md hover:shadow-lg cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <ButtonSpinner />
                            <span>Confirming Consultation...</span>
                          </>
                        ) : (
                          <>
                            <span>Confirm Consultation</span>
                            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
          )}
        </div>
      </section>
    </div>
  );
}
