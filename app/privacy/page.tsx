import type { Metadata } from "next";
import Link from "next/link";
import { Plane } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Fly Up North",
  description: "Privacy policy and marketing communications policy for Fly Up North LLC.",
};

const EFFECTIVE_DATE = "May 1, 2026";
const BUSINESS_NAME = "Fly Up North LLC";
const CONTACT_EMAIL = "info@flyupnorth.com"; // TODO: replace with actual email
const CONTACT_PHONE = "231.714.9622";
const LOCATION = "Cherry Capital Airport (KTVC), Traverse City, Michigan";

const section = "mb-10 xl:mb-14";
const h2 = "text-xl xl:text-2xl font-bold text-white mb-4";
const h3 = "text-base xl:text-lg font-semibold text-white mb-3 mt-6";
const p = "text-slate-400 text-sm xl:text-base leading-relaxed mb-4";
const ul = "list-none space-y-2 mb-4";
const li = "flex items-start gap-3 text-slate-400 text-sm xl:text-base";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
        <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28 h-16 xl:h-20 flex items-center justify-between">
          <Link href="/" aria-label="Fly Up North home">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Plane className="w-5 h-5 text-slate-900" strokeWidth={2.5} />
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-tight">Fly Up North</div>
                <div className="text-amber-500 text-xs font-semibold tracking-widest uppercase leading-tight">
                  Aerobatic Experiences
                </div>
              </div>
            </div>
          </Link>
          <Link
            href="/#contact"
            className="text-slate-300 hover:text-white text-sm font-medium transition-colors"
          >
            ← Back to site
          </Link>
        </div>
      </header>

      <main className="w-full max-w-[860px] mx-auto px-5 sm:px-8 xl:px-0 py-16 xl:py-24">
        {/* Title */}
        <div className="mb-12 xl:mb-16 pb-8 border-b border-slate-800">
          <p className="text-amber-500 text-xs font-semibold tracking-widest uppercase mb-4">
            Legal
          </p>
          <h1 className="text-4xl xl:text-5xl font-black text-white tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-500 text-sm">
            Effective date: {EFFECTIVE_DATE} · {BUSINESS_NAME}
          </p>
        </div>

        {/* Intro */}
        <div className={section}>
          <p className={p}>
            {BUSINESS_NAME} ("we," "us," or "our") operates flyupnorth.com (the "Site"). This
            Privacy Policy explains what information we collect, how we use it, and the choices
            you have regarding your information. We are based at {LOCATION}.
          </p>
          <p className={p}>
            We take privacy seriously. We are a small, owner-operated flight instruction
            business. We do not sell your data. We do not run advertising platforms. We collect
            only what we need to respond to your inquiry and run our business.
          </p>
        </div>

        {/* 1. Information We Collect */}
        <div className={section}>
          <h2 className={h2}>1. Information We Collect</h2>

          <h3 className={h3}>Information you provide directly</h3>
          <p className={p}>
            When you fill out a contact form or schedule a flight through our Site, we collect:
          </p>
          <ul className={ul}>
            {[
              "Name",
              "Email address",
              "Phone number (optional)",
              "Message content",
              "Experience type selected (intro flight, pilot proficiency)",
              "Your marketing communications preference (opt-in or opt-out)",
            ].map((item) => (
              <li key={item} className={li}>
                <span className="text-amber-500 flex-shrink-0">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h3 className={h3}>Information collected automatically</h3>
          <p className={p}>
            Our hosting provider (Vercel) collects standard server logs including IP addresses,
            browser type, referring URLs, and pages visited. This data is used for security
            monitoring and performance optimization. We do not use third-party analytics
            trackers (e.g., Google Analytics) on this Site.
          </p>

          <h3 className={h3}>Scheduling information</h3>
          <p className={p}>
            If you book a flight through our online scheduling system (Cal.com), that
            service collects your name, email address, and selected appointment time. Cal.com's
            own privacy policy governs data collected through their platform. We receive a copy
            of your booking details.
          </p>

          <h3 className={h3}>Cookies</h3>
          <p className={p}>
            This Site does not use advertising cookies or tracking pixels. Our hosting provider
            (Vercel) may set functional cookies necessary to operate the Site. No consent banner
            is required for strictly functional cookies under applicable law.
          </p>
        </div>

        {/* 2. How We Use Your Information */}
        <div className={section}>
          <h2 className={h2}>2. How We Use Your Information</h2>
          <p className={p}>We use the information we collect to:</p>
          <ul className={ul}>
            {[
              "Respond to your inquiry or booking request",
              "Confirm, reschedule, or cancel flight appointments",
              "Send you the marketing communications you have opted into (see Section 3)",
              "Comply with FAA and legal requirements for flight instruction records",
              "Improve our Site and services",
            ].map((item) => (
              <li key={item} className={li}>
                <span className="text-amber-500 flex-shrink-0">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className={p}>
            We do not use your information for automated decision-making or profiling.
          </p>
        </div>

        {/* 3. Marketing Communications */}
        <div className={section}>
          <h2 className={h2}>3. Marketing Communications Policy</h2>

          <h3 className={h3}>What we send</h3>
          <p className={p}>
            If you opt in to marketing communications, we may send you occasional messages about:
          </p>
          <ul className={ul}>
            {[
              "Availability and seasonal scheduling openings",
              "Pricing updates or special offers",
              "New session types or aerobatic events",
              "General news about Fly Up North",
            ].map((item) => (
              <li key={item} className={li}>
                <span className="text-amber-500 flex-shrink-0">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className={p}>
            We send these communications infrequently — typically no more than once or twice
            per month. We will never send spam.
          </p>

          <h3 className={h3}>Opt-in</h3>
          <p className={p}>
            Our contact form includes a pre-checked checkbox for marketing opt-in. Pre-checked
            opt-in checkboxes are permitted under U.S. law (CAN-SPAM Act). European visitors
            should note that pre-checked consent may not meet GDPR standards in all
            jurisdictions; if you are located in the EU/EEA, we recommend manually reviewing
            and confirming your preference before submitting.
          </p>
          <p className={p}>
            You may uncheck the box before submitting the form if you do not wish to receive
            marketing communications. Opting out does not affect our ability to send you
            transactional messages related to a flight you have booked.
          </p>

          <h3 className={h3}>Opt-out / unsubscribe</h3>
          <p className={p}>
            You can opt out of marketing communications at any time by:
          </p>
          <ul className={ul}>
            {[
              "Clicking the unsubscribe link in any marketing email we send",
              `Emailing us at ${CONTACT_EMAIL} with "UNSUBSCRIBE" in the subject line`,
              `Calling us at ${CONTACT_PHONE}`,
            ].map((item) => (
              <li key={item} className={li}>
                <span className="text-amber-500 flex-shrink-0">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className={p}>
            We will process opt-out requests within 10 business days. After opting out, you
            may still receive transactional messages directly related to an existing booking.
          </p>
        </div>

        {/* 4. How We Share Information */}
        <div className={section}>
          <h2 className={h2}>4. How We Share Your Information</h2>
          <p className={p}>
            We do not sell, rent, or trade your personal information. We share your information
            only as follows:
          </p>

          <h3 className={h3}>Service providers</h3>
          <p className={p}>
            We use the following third-party services that may process your data on our behalf:
          </p>
          <ul className={ul}>
            {[
              "Vercel — website hosting and infrastructure (vercel.com/legal/privacy-policy)",
              "Cal.com — online appointment scheduling, if you use our booking feature (cal.com/privacy)",
              "Resend — transactional email delivery for form submissions (resend.com/privacy)",
            ].map((item) => (
              <li key={item} className={li}>
                <span className="text-amber-500 flex-shrink-0">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className={p}>
            Each service provider is contractually obligated to protect your data and use it
            only for the purposes we specify.
          </p>

          <h3 className={h3}>Legal requirements</h3>
          <p className={p}>
            We may disclose your information if required by law, court order, or government
            request, or if we believe disclosure is necessary to protect the rights, property,
            or safety of {BUSINESS_NAME}, our users, or others.
          </p>

          <h3 className={h3}>Business transfers</h3>
          <p className={p}>
            If {BUSINESS_NAME} is sold, merged, or otherwise transfers its assets, your
            information may be transferred as part of that transaction. We will notify you
            via email or a prominent notice on the Site before your information becomes
            subject to a different privacy policy.
          </p>
        </div>

        {/* 5. Data Retention */}
        <div className={section}>
          <h2 className={h2}>5. Data Retention</h2>
          <p className={p}>
            We retain contact form submissions and booking records for up to 3 years to
            maintain business records and comply with FAA requirements for flight instruction
            documentation. Marketing opt-out requests are retained indefinitely to ensure
            we honor your preference.
          </p>
          <p className={p}>
            Server log data retained by Vercel is governed by Vercel's retention policies,
            typically no more than 30 days.
          </p>
        </div>

        {/* 6. Your Rights */}
        <div className={section}>
          <h2 className={h2}>6. Your Rights</h2>
          <p className={p}>
            Depending on your location, you may have the following rights regarding your
            personal information:
          </p>
          <ul className={ul}>
            {[
              "Access — request a copy of the personal information we hold about you",
              "Correction — request that we correct inaccurate information",
              "Deletion — request that we delete your information, subject to legal retention obligations",
              "Opt-out of marketing — as described in Section 3",
              "Portability — request your data in a machine-readable format",
            ].map((item) => (
              <li key={item} className={li}>
                <span className="text-amber-500 flex-shrink-0">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className={p}>
            To exercise any of these rights, contact us at {CONTACT_EMAIL} or{" "}
            {CONTACT_PHONE}. We will respond within 30 days. We may need to verify your
            identity before processing your request.
          </p>
          <p className={p}>
            California residents: under the California Consumer Privacy Act (CCPA), you have
            the right to know what personal information we collect, the right to delete it,
            and the right to opt out of its sale. We do not sell personal information.
          </p>
        </div>

        {/* 7. Security */}
        <div className={section}>
          <h2 className={h2}>7. Security</h2>
          <p className={p}>
            We implement reasonable technical measures to protect your information, including
            HTTPS encryption for all data in transit, HTTP Strict Transport Security (HSTS),
            and secure hosting on Vercel's infrastructure. No method of transmission over the
            internet is 100% secure. We cannot guarantee absolute security.
          </p>
        </div>

        {/* 8. Children */}
        <div className={section}>
          <h2 className={h2}>8. Children's Privacy</h2>
          <p className={p}>
            This Site is not directed to children under the age of 13. We do not knowingly
            collect personal information from children under 13. Minors who wish to fly must
            have a parent or guardian complete all forms and be present for the flight.
          </p>
        </div>

        {/* 9. Changes */}
        <div className={section}>
          <h2 className={h2}>9. Changes to This Policy</h2>
          <p className={p}>
            We may update this Privacy Policy from time to time. We will post the updated
            policy on this page with a new effective date. For material changes, we will
            provide additional notice (such as a notice on the Site or an email to affected
            users). Your continued use of the Site after any changes constitutes your
            acceptance of the updated policy.
          </p>
        </div>

        {/* 10. Contact */}
        <div className={section}>
          <h2 className={h2}>10. Contact Us</h2>
          <p className={p}>
            If you have questions about this Privacy Policy or how we handle your information,
            contact us:
          </p>
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 xl:p-8 text-sm xl:text-base text-slate-400 space-y-2">
            <p className="text-white font-bold">{BUSINESS_NAME}</p>
            <p>{LOCATION}</p>
            <p>
              Email:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-amber-500 hover:text-amber-400"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              Phone:{" "}
              <a href="tel:+12317149622" className="text-amber-500 hover:text-amber-400">
                {CONTACT_PHONE}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800">
          <Link
            href="/"
            className="text-slate-400 hover:text-white text-sm transition-colors"
          >
            ← Back to flyupnorth.com
          </Link>
        </div>
      </main>
    </div>
  );
}
