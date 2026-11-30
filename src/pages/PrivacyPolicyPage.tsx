import { PageRoute } from '../data/kayaData';

interface PrivacyPolicyPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-12 py-12 lg:py-20 space-y-8">
      <div className="space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
          Legal &amp; Compliance
        </span>
        <h1 className="font-serif text-[32px] leading-[40px] lg:text-[44px] lg:leading-[52px] font-semibold text-primary">
          Nigeria Data Protection Regulation (NDPR) Privacy Policy
        </h1>
        <p className="text-sm text-on-surface-variant">
          Last updated: January 2025 · Kaya Properties &amp; Investment Limited, Lekki Phase 1, Lagos
        </p>
      </div>

      <div className="bg-surface-container-lowest rounded-2xl p-6 lg:p-10 shadow-sm space-y-6 text-base text-on-surface-variant leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-medium text-primary">
            1. Information We Collect
          </h2>
          <p>
            When you submit an inquiry, book a 1-on-1 consultation, request a site inspection, or complete our 7-step guided onboarding, we collect only the contact and preference information you voluntarily provide—such as your full name, email address, phone or WhatsApp number, country of residence, budget range, and land ownership goals.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-medium text-primary">
            2. Zero-Spam &amp; Sole Advisory Use
          </h2>
          <p>
            In strict compliance with the Nigeria Data Protection Regulation (NDPR), Kaya Properties &amp; Investment uses your personal data exclusively to prepare title verification briefs, coordinate physical or virtual inspections, send educational materials you request (such as our Diaspora Land-Buying Cheat Sheet), and deliver conveyancing documents. We never sell, rent, or syndicate client contact records to third-party marketers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-medium text-primary">
            3. Conveyancing &amp; Statutory Retention
          </h2>
          <p>
            For allocated landowners, Deed of Assignment, survey plan, and Alausa Land Registry search records are maintained securely to support title perfection and ongoing covenant stewardship.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-medium text-primary">
            4. Your Data Rights &amp; Contact
          </h2>
          <p>
            You may request access to, correction of, or deletion of your personal data at any time by writing to our Data Protection Officer at{' '}
            <a
              href="mailto:advisory@kayaproperties.ng"
              className="text-primary font-semibold underline hover:text-secondary"
            >
              advisory@kayaproperties.ng
            </a>{' '}
            or visiting Plot 14, Admiralty Way, Lekki Phase 1, Lagos.
          </p>
        </section>
      </div>

      <div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-container px-6 py-3 text-sm font-semibold transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>Return to Home</span>
        </button>
      </div>
    </div>
  );
}
