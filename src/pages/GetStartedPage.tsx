import { useState } from 'react';
import { IMAGES, PageRoute, buildWhatsAppUrl } from '../data/kayaData';
import { INTEGRATIONS, submitLead } from '../config/integrations';
import { SafeImage } from '../components/SafeImage';
import { ButtonSpinner } from '../components/ButtonSpinner';

interface GetStartedPageProps {
  onNavigate: (route: PageRoute) => void;
  onShowToast: (message: string) => void;
}

const STEP_LABELS = [
  { step: 1, title: 'Name & Phone' },
  { step: 2, title: 'Email' },
  { step: 3, title: 'Where you live' },
  { step: 4, title: 'What you’re looking for' },
  { step: 5, title: 'Budget range' },
  { step: 6, title: 'Timeline' },
  { step: 7, title: 'How you heard about us' },
];

export function GetStartedPage({ onNavigate, onShowToast }: GetStartedPageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 7;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [ndprConsent, setNdprConsent] = useState(true);
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Lagos, Nigeria');
  const [goal, setGoal] = useState('Residential Plot');
  const [budget, setBudget] = useState('15M-35M');
  const [timeline, setTimeline] = useState('1-3 Months');
  const [source, setSource] = useState('Instagram');
  const [completed, setCompleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const pct = Math.round((currentStep / totalSteps) * 100);

  const handleNext = async () => {
    if (isSubmitting) return;
    if (currentStep === 1 && !ndprConsent) {
      onShowToast('Please accept the NDPR consent checkbox to continue.');
      return;
    }
    if (currentStep < totalSteps) {
      setCurrentStep((s) => s + 1);
    } else {
      setIsSubmitting(true);
      try {
        await submitLead('onboarding', {
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          location,
          goal,
          budget,
          timeline,
          referralSource: source,
        });
        setCompleted(true);
        onShowToast(
          `Profile brief ready${fullName ? ` for ${fullName}` : ''}! An advisor from Lekki Phase 1 is reviewing your goals.`
        );
        document
          .getElementById('after-submission-preview')
          ?.scrollIntoView({ behavior: 'smooth' });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Header & Step Tabs */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 pt-10 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[16px]">eco</span>
              <span>Guided Onboarding · 2 Minutes</span>
            </div>
            <h1 className="font-serif text-[32px] leading-[40px] lg:text-[40px] lg:leading-[48px] font-semibold text-on-surface">
              Let’s map out your ideal Lagos land journey.
            </h1>
            <p className="text-lg text-on-surface-variant">
              Answer seven quick, conversational questions so our advisory team can tailor verified estate options and educational resources to your exact goals.
            </p>
          </div>
          <div className="hidden lg:flex items-center gap-3 text-on-surface-variant text-sm bg-surface-container-low px-4 py-3 rounded-xl">
            <span className="material-symbols-outlined material-symbols-filled text-primary text-[20px]">
              verified_user
            </span>
            <span>NDPR Compliant · Zero-pressure advisory</span>
          </div>
        </div>

        {/* Step Navigation Pills */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          {STEP_LABELS.map((item) => {
            const isCurrent = item.step === currentStep;
            const isDone = item.step < currentStep || completed;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setCurrentStep(item.step)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-primary text-on-primary shadow-sm'
                    : isDone
                    ? 'bg-primary-fixed text-on-primary-fixed'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] tabular-nums ${
                    isCurrent
                      ? 'bg-on-primary/20'
                      : isDone
                      ? 'bg-primary/15'
                      : 'bg-on-surface/10'
                  }`}
                >
                  {item.step}
                </span>
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Wizard Card + Sidebar */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 8-col Form Panel */}
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl shadow-xl p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden">
            {INTEGRATIONS.tallyFormUrl ? (
              <iframe
                title="Kaya Properties Guided Onboarding Form"
                src={INTEGRATIONS.tallyFormUrl}
                className="w-full min-h-[540px] rounded-lg border-0"
              />
            ) : (
            <>
            <div className="space-y-3 mb-8">
              <div className="flex items-center justify-between tabular-nums">
                <span className="text-sm font-semibold text-primary">
                  Step {currentStep} of {totalSteps}
                </span>
                <span className="text-xs font-semibold text-on-surface-variant">
                  {pct}% Complete
                </span>
              </div>
              <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                />
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleNext();
              }}
              className="flex-1 flex flex-col justify-between space-y-8"
            >
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-serif text-[26px] leading-[34px] font-medium text-on-surface">
                      What is your name and phone number?
                    </h2>
                    <p className="text-base text-on-surface-variant">
                      We’ll use this to address you properly and share your tailored estate brief via WhatsApp or call.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="gs-full-name"
                        className="block text-sm font-semibold text-on-surface"
                      >
                        Full Name
                      </label>
                      <input
                        id="gs-full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Amaka Okafor"
                        className="w-full rounded-lg bg-surface-container-low px-4 py-3.5 text-base text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="gs-phone"
                        className="block text-sm font-semibold text-on-surface"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="gs-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +234 803 000 0000"
                        className="w-full rounded-lg bg-surface-container-low px-4 py-3.5 text-base text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all"
                      />
                    </div>
                  </div>
                  <div className="bg-primary-fixed/40 rounded-lg p-4 flex items-start gap-3">
                    <input
                      id="gs-ndpr"
                      type="checkbox"
                      checked={ndprConsent}
                      onChange={(e) => setNdprConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded accent-primary cursor-pointer"
                    />
                    <label
                      htmlFor="gs-ndpr"
                      className="text-sm text-on-primary-fixed cursor-pointer leading-relaxed"
                    >
                      <strong className="font-semibold">NDPR Consent:</strong> I agree to Kaya Properties &amp; Investment processing my contact details in accordance with the Nigeria Data Protection Regulation (NDPR) solely for real estate advisory. No spam, ever.
                    </label>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-serif text-[26px] leading-[34px] font-medium text-on-surface">
                      What’s the best email address for your estate brief?
                    </h2>
                    <p className="text-base text-on-surface-variant">
                      We send verified C of O summaries, survey plans, and our free Diaspora Due Diligence Cheat Sheet here.
                    </p>
                  </div>
                  <div className="space-y-2 max-w-lg">
                    <label
                      htmlFor="gs-email"
                      className="block text-sm font-semibold text-on-surface"
                    >
                      Email Address
                    </label>
                    <input
                      id="gs-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. amaka.okafor@example.com"
                      className="w-full rounded-lg bg-surface-container-low px-4 py-3.5 text-base text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-serif text-[26px] leading-[34px] font-medium text-on-surface">
                      Where do you currently live?
                    </h2>
                    <p className="text-base text-on-surface-variant">
                      This helps us schedule inspections or virtual video tours in your time zone.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Lagos, Nigeria',
                      'Other Nigerian State',
                      'United Kingdom / Europe',
                      'North America / Other Diaspora',
                    ].map((opt) => (
                      <label
                        key={opt}
                        className={`flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-colors ${
                          location === opt
                            ? 'bg-primary-fixed/60 ring-1 ring-primary'
                            : 'bg-surface-container-low hover:bg-primary-fixed/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="location"
                          checked={location === opt}
                          onChange={() => setLocation(opt)}
                          className="accent-primary h-4 w-4"
                        />
                        <span className="text-base text-on-surface">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-serif text-[26px] leading-[34px] font-medium text-on-surface">
                      What are you primarily looking for?
                    </h2>
                    <p className="text-base text-on-surface-variant">
                      Select the option that best matches your current investment or homebuilding goal.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { value: 'Residential Plot', label: 'Residential Plot (Build Soon)' },
                      { value: 'Land Banking', label: 'Land Banking (Appreciation)' },
                      { value: 'Commercial', label: 'Commercial / Mixed-Use' },
                      { value: 'Advisory', label: 'Education & Advisory First' },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className={`flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-colors ${
                          goal === opt.value
                            ? 'bg-primary-fixed/60 ring-1 ring-primary'
                            : 'bg-surface-container-low hover:bg-primary-fixed/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="goal"
                          checked={goal === opt.value}
                          onChange={() => setGoal(opt.value)}
                          className="accent-primary h-4 w-4"
                        />
                        <span className="text-base text-on-surface">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-serif text-[26px] leading-[34px] font-medium text-on-surface">
                      What is your comfortable budget range?
                    </h2>
                    <p className="text-base text-on-surface-variant">
                      We offer flexible 3-to-12-month payment plans across our eco-conscious estates.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { value: '5M-15M', label: '₦5M – ₦15M' },
                      { value: '15M-35M', label: '₦15M – ₦35M' },
                      { value: '35M-75M', label: '₦35M – ₦75M' },
                      { value: '75M+', label: '₦75M+ (Multiple Plots / Acreage)' },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className={`flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-colors ${
                          budget === opt.value
                            ? 'bg-primary-fixed/60 ring-1 ring-primary'
                            : 'bg-surface-container-low hover:bg-primary-fixed/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="budget"
                          checked={budget === opt.value}
                          onChange={() => setBudget(opt.value)}
                          className="accent-primary h-4 w-4"
                        />
                        <span className="text-base text-on-surface">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 6 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-serif text-[26px] leading-[34px] font-medium text-on-surface">
                      What is your preferred timeline?
                    </h2>
                    <p className="text-base text-on-surface-variant">
                      Whether you’re ready this week or planning for next year, we pace our guidance to match you.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { value: 'Immediate', label: 'Immediately (Within 30 days)' },
                      { value: '1-3 Months', label: '1 – 3 Months' },
                      { value: '3-6 Months', label: '3 – 6 Months' },
                      { value: 'Researching', label: 'Just researching & learning' },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className={`flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-colors ${
                          timeline === opt.value
                            ? 'bg-primary-fixed/60 ring-1 ring-primary'
                            : 'bg-surface-container-low hover:bg-primary-fixed/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="timeline"
                          checked={timeline === opt.value}
                          onChange={() => setTimeline(opt.value)}
                          className="accent-primary h-4 w-4"
                        />
                        <span className="text-base text-on-surface">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 7 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-serif text-[26px] leading-[34px] font-medium text-on-surface">
                      How did you hear about Kaya Properties?
                    </h2>
                    <p className="text-base text-on-surface-variant">
                      We love knowing which of our educational channels brought you here.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { value: 'Instagram', label: 'Instagram (Land tips & red flags)' },
                      { value: 'TikTok', label: 'TikTok (Weekly Women Day)' },
                      { value: 'YouTube', label: 'YouTube / Podcast' },
                      { value: 'Referral', label: 'Friend or Family Referral' },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className={`flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-colors ${
                          source === opt.value
                            ? 'bg-primary-fixed/60 ring-1 ring-primary'
                            : 'bg-surface-container-low hover:bg-primary-fixed/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="source"
                          checked={source === opt.value}
                          onChange={() => setSource(opt.value)}
                          className="accent-primary h-4 w-4"
                        />
                        <span className="text-base text-on-surface">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={currentStep === 1}
                  onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
                  className={`inline-flex items-center gap-2 rounded-full bg-surface-container text-on-surface-variant hover:bg-surface-container-high px-6 py-3 text-sm font-semibold transition-colors ${
                    currentStep === 1 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container px-8 py-3 text-sm font-semibold shadow-md transition-all cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <ButtonSpinner />
                      <span>Submitting Profile...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {currentStep === totalSteps ? 'Complete & Unlock Hub' : 'Next Step'}
                      </span>
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </>
                  )}
                </button>
              </div>
            </form>
            </>
            )}
          </div>

          {/* 4-col Why We Ask Sidebar */}
          <div className="lg:col-span-4 bg-primary-container text-on-primary rounded-xl p-8 flex flex-col justify-between relative overflow-hidden shadow-lg">
            <div className="relative z-10 space-y-6">
              <div className="w-full h-44 rounded-lg overflow-hidden shadow-md">
                <SafeImage
                  src={IMAGES.getStartedEstate}
                  alt="Serene eco-conscious residential land estate in Lekki Lagos"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider text-secondary-fixed font-semibold">
                  Why We Ask
                </span>
                <h3 className="font-serif text-[22px] leading-[30px] font-medium text-on-primary">
                  Education before transaction.
                </h3>
                <p className="text-sm text-primary-fixed leading-relaxed">
                  Every plot we recommend comes with verified title documentation (C of O or Governor’s Consent) and an ecological impact brief.
                </p>
              </div>
            </div>
            <div className="relative z-10 pt-6 mt-6 flex items-center gap-3 text-secondary-fixed text-sm">
              <span className="material-symbols-outlined text-[20px]">support_agent</span>
              <span>Dedicated Lagos &amp; Diaspora Desk</span>
            </div>
          </div>
        </div>
      </section>

      {/* After Submission Experience Preview */}
      <section
        id="after-submission-preview"
        className={`w-full py-20 transition-colors ${
          completed ? 'bg-primary-fixed/30' : 'bg-surface-container-low'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-wider text-secondary font-semibold">
                {completed ? 'Profile Brief Unlocked' : 'Preview · After Submission Experience'}
              </span>
              <h2 className="font-serif text-[26px] leading-[34px] font-medium text-on-surface">
                {completed
                  ? `Welcome${fullName ? `, ${fullName}` : ''} — here is your tailored roadmap`
                  : 'What happens right after you submit'}
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant max-w-md">
              You’ll immediately unlock your personalized welcome hub, educational channels, and direct next steps.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex items-start gap-5 max-w-2xl">
              <div className="w-14 h-14 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined material-symbols-filled text-[28px]">
                  waving_hand
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-[22px] leading-[30px] font-medium text-on-surface">
                  Welcome to the Kaya Community{fullName ? `, ${fullName}` : ''}!
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  {completed
                    ? `Your profile (${location} · ${goal} · Budget ${budget} · Timeline ${timeline}) has been assigned to an advisor at our Lekki Phase 1 desk. While we prepare your estate dossier, explore our educational channels and take your next step below.`
                    : 'Thank you for sharing your goals with us. An advisor from our Lekki Phase 1 desk reviews every profile personally. While we prepare your tailored estate brief, explore our educational channels and take your next step below.'}
                </p>
              </div>
            </div>
            <div className="shrink-0 bg-secondary-container/40 text-on-secondary-fixed px-4 py-2 rounded-full text-xs font-semibold tabular-nums">
              Response time: &lt; 2 hours
            </div>
          </div>

          {/* 5 Educational Social Channels */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-on-surface">
              Follow our daily land intelligence
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                {
                  name: 'Instagram',
                  desc: 'Land tips & red flags',
                  icon: 'photo_camera',
                  href: 'https://instagram.com',
                },
                {
                  name: 'TikTok',
                  desc: 'Weekly Women Day content',
                  icon: 'music_note',
                  href: 'https://tiktok.com',
                },
                {
                  name: 'X (Twitter)',
                  desc: 'Lagos policy & title updates',
                  icon: 'public',
                  href: 'https://x.com',
                },
                {
                  name: 'WhatsApp Channel',
                  desc: 'Instant verified plot alerts',
                  icon: 'campaign',
                  href: buildWhatsAppUrl('Hello Kaya, please add me to your Verified Plot Alerts WhatsApp channel.'),
                },
                {
                  name: 'YouTube',
                  desc: 'Full site tours & breakdowns',
                  icon: 'play_circle',
                  href: 'https://youtube.com',
                },
              ].map((ch) => (
                <a
                  key={ch.name}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <span className="material-symbols-outlined text-[20px]">{ch.icon}</span>
                  </div>
                  <div>
                    <div className="text-base font-semibold text-on-surface">{ch.name}</div>
                    <p className="text-sm text-on-surface-variant mt-1">{ch.desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* 3 Next-Step Actions */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-on-surface">Your 3 Next-Step Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-primary text-on-primary rounded-xl p-8 shadow-md flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary-container text-on-secondary-fixed">
                    <span className="material-symbols-outlined text-[24px]">calendar_month</span>
                  </span>
                  <h4 className="font-serif text-[22px] leading-[30px] font-medium text-on-primary">
                    Book a consultation
                  </h4>
                  <p className="text-sm text-primary-fixed leading-relaxed">
                    Schedule a 1-on-1 virtual or in-person session at our Lekki Phase 1 office to review title documents.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('book-consultation')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed px-6 py-3 text-sm font-semibold transition-colors w-full cursor-pointer"
                >
                  <span>Schedule Session</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-8 shadow-md flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed">
                    <span className="material-symbols-outlined text-[24px]">menu_book</span>
                  </span>
                  <h4 className="font-serif text-[22px] leading-[30px] font-medium text-on-surface">
                    Get the free diaspora cheat sheet
                  </h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Access our 12-point checklist for verifying Lagos land titles safely from abroad.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onShowToast('Opening The Lagos Land Buyer’s Guide & Free Diaspora Cheat Sheet.');
                    onNavigate('book');
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-fixed text-on-primary-fixed hover:bg-primary hover:text-on-primary px-6 py-3 text-sm font-semibold transition-colors w-full cursor-pointer"
                >
                  <span>Get Cheat Sheet</span>
                  <span className="material-symbols-outlined text-[18px]">download</span>
                </button>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-8 shadow-md flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed">
                    <span className="material-symbols-outlined text-[24px]">forum</span>
                  </span>
                  <h4 className="font-serif text-[22px] leading-[30px] font-medium text-on-surface">
                    Join our WhatsApp community
                  </h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Connect with fellow first-time landowners and diaspora investors in our moderated group.
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Kaya Properties! I just completed onboarding (${goal}, ${budget}) and would like to join the landowner community.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary px-6 py-3 text-sm font-semibold transition-colors w-full"
                >
                  <span>Join Community</span>
                  <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
