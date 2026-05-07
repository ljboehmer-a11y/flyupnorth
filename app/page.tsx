"use client";

import { useState } from "react";
import Script from "next/script";
import { Plane, MapPin, Phone, Mail, Menu, X, Calendar, MessageSquare } from "lucide-react";

// TODO: After creating your Cal.com account, replace this with your actual link
// e.g. "flyupnorth/aerobatic-intro" or "yourname/aerobatic-flight"
// Leave as null to show the scheduling placeholder UI
const CAL_LINK: string | null = null;

const container = "w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28";

function LogoMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 xl:w-12 xl:h-12 bg-amber-500 rounded-2xl flex items-center justify-center flex-shrink-0">
        <Plane className="w-5 h-5 xl:w-6 xl:h-6 text-slate-900" strokeWidth={2.5} />
      </div>
      <div>
        <div className="text-white font-bold text-lg xl:text-xl leading-tight">Fly Up North</div>
        <div className="text-amber-500 text-xs font-semibold tracking-widest uppercase leading-tight">
          Aerobatic Experiences
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Experience", href: "#experience" },
    { label: "Aircraft", href: "#aircraft" },
    { label: "Pilots", href: "#pilots" },
    { label: "Schedule", href: "#schedule" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
      <div className={`${container} h-16 xl:h-20 flex items-center justify-between`}>
        <a href="#" aria-label="Fly Up North home">
          <LogoMark />
        </a>

        <nav className="hidden md:flex items-center gap-8 xl:gap-12">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-300 hover:text-white text-sm xl:text-base font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#schedule"
            className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-sm xl:text-base px-6 py-2.5 rounded-xl transition-colors"
          >
            Book Now
          </a>
        </nav>

        <button
          className="md:hidden text-slate-300 hover:text-white"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900 px-5 py-5 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-300 hover:text-white text-base font-medium"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#schedule"
            className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-sm px-5 py-3 rounded-xl text-center transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="min-h-[calc(100vh-64px)] xl:min-h-[calc(100vh-80px)] flex flex-col justify-center py-20 xl:py-28">
      <div className={container}>
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-20 2xl:gap-28 items-center">
          <div>
            <p className="text-amber-500 text-xs xl:text-sm font-semibold tracking-widest uppercase mb-6">
              Cherry Capital Airport · KTVC · Traverse City, MI
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl 2xl:text-[6rem] font-black tracking-tight text-white leading-[1.0] mb-6 xl:mb-8">
              Northern Michigan from above.{" "}
              <span className="text-amber-500">Inverted.</span>
            </h1>
            <p className="text-slate-300 text-lg xl:text-xl 2xl:text-2xl leading-relaxed mb-10 xl:mb-12">
              Northern Michigan from a perspective that changes everything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#schedule"
                className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-8 xl:px-10 py-4 xl:py-5 rounded-xl text-center transition-colors text-sm xl:text-base"
              >
                Book an Experience
              </a>
              <a
                href="#pilots"
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold px-8 xl:px-10 py-4 xl:py-5 rounded-xl text-center transition-colors text-sm xl:text-base"
              >
                For Licensed Pilots
              </a>
            </div>
          </div>

          {/* TODO: replace with: <Image src="/hero.jpg" alt="Zlin 242L over Grand Traverse Bay" width={1200} height={675} className="w-full rounded-2xl object-cover" /> */}
          <div className="aspect-video bg-slate-800 rounded-2xl flex items-center justify-center">
            <span className="text-slate-500 text-sm text-center px-6">
              REPLACE: hero shot of Zlin over Grand Traverse Bay
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const cards = [
    {
      title: "30-Minute Aerobatic Lesson",
      price: "$450",
      desc: "Hands-on instruction from the back seat. Loops, rolls, hammerheads. You fly the maneuvers with guidance from the front seat CFI. No prior aerobatic experience required.",
    },
    {
      title: "Full Aerobatic Flight Brief",
      price: "Included",
      desc: "Every flight starts on the ground. We cover the maneuvers, aircraft systems, and what to expect physiologically — before the prop turns.",
    },
    {
      title: "Cherry Capital Airport (KTVC)",
      price: "Convenient base",
      desc: "Class D airspace, paved runways, easy parking. Five minutes from downtown Traverse City. Fuel and FBO services on-field.",
    },
  ];

  return (
    <section id="experience" className="py-20 lg:py-28 xl:py-36 bg-slate-900">
      <div className={container}>
        <div className="mb-12 xl:mb-16">
          <p className="text-amber-500 text-xs xl:text-sm font-semibold tracking-widest uppercase mb-3">
            What to expect
          </p>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black text-white tracking-tight">
            One flight. No gimmicks.
          </h2>
          <p className="text-slate-400 mt-4 text-base xl:text-lg 2xl:text-xl max-w-2xl">
            Real aerobatic instruction in a certified aircraft. You leave with
            an understanding of flight that most pilots never get.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 xl:gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-7 xl:p-10"
            >
              <div className="text-amber-500 text-2xl xl:text-3xl font-black mb-2">
                {card.price}
              </div>
              <h3 className="text-white font-bold text-lg xl:text-xl mb-4">{card.title}</h3>
              <p className="text-slate-400 text-sm xl:text-base leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Aircraft() {
  const specs = [
    ["Aircraft", "Zlin 242L"],
    ["Engine", "Lycoming AEIO-360 (aerobatic, inverted oil system)"],
    ["G-envelope", "+6g / -3g aerobatic certified"],
    ["Prop", "MT constant-speed (overhauled 2025)"],
    ["IFR", "IFR certified"],
    ["Avionics", "Garmin GNX 375 / GNC 215 / GTR 205"],
    ["Configuration", "Two-seat tandem aerobatic"],
  ];

  return (
    <section id="aircraft" className="py-20 lg:py-28 xl:py-36 bg-slate-950">
      <div className={container}>
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 2xl:gap-28 items-center">
          <div>
            <p className="text-amber-500 text-xs xl:text-sm font-semibold tracking-widest uppercase mb-3">
              Our Airplane
            </p>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black text-white tracking-tight mb-6 xl:mb-8">
              Built for this.
            </h2>
            <p className="text-slate-400 text-base xl:text-lg leading-relaxed mb-10">
              The Zlin 242L is a Czech aerobatic trainer used by military and
              civilian programs worldwide. Inverted oil system, negative-g
              fuel, carbon spar. Pure fun.
            </p>

            <div className="divide-y divide-slate-800">
              {specs.map(([label, value]) => (
                <div key={label} className="grid grid-cols-2 py-4 xl:py-5 gap-4">
                  <span className="text-slate-500 text-sm xl:text-base">{label}</span>
                  <span className="text-white text-sm xl:text-base font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* TODO: replace with: <Image src="/aircraft.jpg" alt="Zlin 242L on ramp at KTVC" width={1200} height={675} className="w-full rounded-2xl object-cover" /> */}
          <div className="aspect-video bg-slate-800 rounded-2xl flex items-center justify-center">
            <span className="text-slate-500 text-sm text-center px-6">
              REPLACE: Zlin 242L exterior shot
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pilots() {
  return (
    <section id="pilots" className="py-20 lg:py-28 xl:py-36 bg-slate-900">
      <div className={container}>
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 2xl:gap-28 items-center">
          {/* TODO: replace with: <Image src="/cockpit.jpg" alt="Cockpit of Zlin 242L" width={1200} height={675} className="w-full rounded-2xl object-cover" /> */}
          <div className="aspect-video bg-slate-800 rounded-2xl flex items-center justify-center">
            <span className="text-slate-500 text-sm text-center px-6">
              REPLACE: cockpit or in-flight shot
            </span>
          </div>

          <div>
            <p className="text-amber-500 text-xs xl:text-sm font-semibold tracking-widest uppercase mb-3">
              Rated pilots
            </p>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black text-white tracking-tight mb-6 xl:mb-8">
              IFR proficiency and upset recovery.
            </h2>
            <p className="text-slate-400 text-base xl:text-lg leading-relaxed mb-6">
              2-hour sessions designed for instrument-rated pilots who
              want unusual attitude training and aerobatic currency. Ground
              brief, flight, and debrief included.
            </p>
            <p className="text-slate-400 text-base xl:text-lg leading-relaxed mb-2">
              The session covers:
            </p>
            <ul className="text-slate-400 text-sm xl:text-base space-y-2 xl:space-y-3 mb-8 xl:mb-10 list-none">
              {[
                "Unusual attitude recognition and recovery",
                "Positive and negative-g exposure",
                "Energy management at aerobatic speeds",
                "Spin entry and recovery (optional)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-amber-500 mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-baseline gap-3 mb-8 xl:mb-10">
              <span className="text-amber-500 text-3xl xl:text-4xl font-black">$700</span>
              <span className="text-slate-500 text-sm xl:text-base">/ 2-hour session</span>
            </div>
            <a
              href="#schedule"
              className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-8 xl:px-10 py-4 xl:py-5 rounded-xl transition-colors text-sm xl:text-base"
            >
              Schedule a Session
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function OptInCheckbox({ id = "marketing_opt_in" }: { id?: string }) {
  const [checked, setChecked] = useState(true);
  return (
    <label htmlFor={id} className="flex items-start gap-3 cursor-pointer">
      <input
        id={id}
        name="marketing_opt_in"
        type="checkbox"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        value="yes"
        className="mt-0.5 w-4 h-4 accent-amber-500 flex-shrink-0 cursor-pointer"
      />
      <span className="text-slate-500 text-xs leading-relaxed">
        I agree to receive occasional updates about Fly Up North experiences, availability,
        and seasonal offers. You can unsubscribe at any time. By submitting this form you
        also agree to our{" "}
        <a href="/privacy" className="text-amber-500 hover:text-amber-400 underline">
          Privacy Policy
        </a>
        .
      </span>
    </label>
  );
}

function Schedule() {
  return (
    <section id="schedule" className="py-20 lg:py-28 xl:py-36 bg-slate-950">
      <div className={container}>
        <div className="mb-12 xl:mb-16">
          <p className="text-amber-500 text-xs xl:text-sm font-semibold tracking-widest uppercase mb-3">
            Book a flight
          </p>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black text-white tracking-tight">
            Pick a time.
          </h2>
          <p className="text-slate-400 mt-4 text-base xl:text-lg 2xl:text-xl">
            Select a session below. Weather holds happen — we reschedule, not cancel.
          </p>
        </div>

        {CAL_LINK ? (
          <>
            {/* Cal.com inline embed — activated once CAL_LINK is set */}
            <Script
              id="cal-embed-init"
              strategy="lazyOnload"
              dangerouslySetInnerHTML={{
                __html: `
                  (function(C,A,L){
                    let p=function(a,ar){a.q.push(ar)};
                    let d=C.document;
                    C.Cal=C.Cal||function(){
                      let cal=C.Cal,ar=arguments;
                      if(!cal.loaded){cal.ns={};cal.q=cal.q||[];d.head.appendChild(d.createElement("script")).src=A;cal.loaded=true}
                      if(ar[0]===L){const api=function(){p(api,arguments)};const ns=ar[1];api.q=api.q||[];typeof ns==="string"?(cal.ns[ns]=api)&&p(api,ar):p(cal,ar);return}
                      p(cal,ar)
                    }
                  })(window,"https://app.cal.com/embed/embed.js","init");
                  Cal("init","fun",{origin:"https://cal.com"});
                  Cal.ns["fun"]("inline",{
                    elementOrSelector:"#cal-inline",
                    calLink:"${CAL_LINK}",
                    layout:"month_view"
                  });
                  Cal.ns["fun"]("ui",{
                    "styles":{"branding":{"brandColor":"#f59e0b"}},
                    "hideEventTypeDetails":false,
                    "layout":"month_view"
                  });
                `,
              }}
            />
            <div
              id="cal-inline"
              className="w-full rounded-2xl overflow-hidden bg-slate-800"
              style={{ height: 660 }}
            />
          </>
        ) : (
          /* Placeholder shown until CAL_LINK is configured */
          <div className="bg-slate-800 border border-slate-700 border-dashed rounded-2xl p-10 xl:p-16 text-center">
            <div className="w-14 h-14 bg-slate-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-7 h-7 text-amber-500" />
            </div>
            <h3 className="text-white font-bold text-xl xl:text-2xl mb-3">
              Online scheduling coming soon.
            </h3>
            <p className="text-slate-400 text-sm xl:text-base mb-6 max-w-md mx-auto">
              Use the contact form below or call directly to book your session.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+12317149622"
                className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-8 py-3 rounded-xl text-sm transition-colors"
              >
                Call 231.714.9622
              </a>
              <a
                href="#contact"
                className="bg-slate-700 hover:bg-slate-600 border border-slate-600 text-white font-bold px-8 py-3 rounded-xl text-sm transition-colors"
              >
                Send a Message
              </a>
            </div>
          </div>
        )}

        {/* Contact info alongside scheduler */}
        <div className="mt-10 xl:mt-14 grid sm:grid-cols-3 gap-5 xl:gap-8">
          {[
            { icon: Phone, label: "Phone", value: "231.714.9622", href: "tel:+12317149622" },
            { icon: MapPin, label: "Location", value: "Cherry Capital Airport (KTVC), Traverse City, MI", href: null },
            { icon: Mail, label: "Hours", value: "By appointment — weekdays and weekends", href: null },
          ].map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="bg-slate-800 border border-slate-700 rounded-2xl p-6 xl:p-8 flex items-start gap-4">
              <div className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-amber-500" />
              </div>
              <div>
                <div className="text-slate-500 text-xs uppercase tracking-widest mb-1">{label}</div>
                {href ? (
                  <a href={href} className="text-white font-medium text-sm xl:text-base hover:text-amber-400 transition-colors">
                    {value}
                  </a>
                ) : (
                  <div className="text-white font-medium text-sm xl:text-base">{value}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    // TODO: wire up to /api/contact (add Resend or Formspree)
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => null);
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-20 lg:py-28 xl:py-36 bg-slate-900">
      <div className={container}>
        <div className="mb-12 xl:mb-16">
          <p className="text-amber-500 text-xs xl:text-sm font-semibold tracking-widest uppercase mb-3">
            Other inquiries
          </p>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black text-white tracking-tight">
            Questions?
          </h2>
          <p className="text-slate-400 mt-4 text-base xl:text-lg">
            Not ready to book. That is fine — send a message.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 2xl:gap-28">
          {/* Before you fly */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-7 xl:p-10 self-start">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <MessageSquare className="w-4 h-4 text-amber-500" />
              </div>
              <h3 className="text-white font-bold text-base xl:text-lg">Before you fly</h3>
            </div>
            <ul className="space-y-3 xl:space-y-4 text-slate-400 text-sm xl:text-base">
              {[
                "No prior aerobatic experience required for intro flights",
                "Weight limit 230 lbs (parachute included)",
                "Eat lightly 2–3 hours before",
                "Weather-dependent — we reschedule, not cancel",
                "Bring a government-issued ID. Rated pilots bring your logbook.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-amber-500 flex-shrink-0 mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact form */}
          <div>
            {submitted ? (
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-10 xl:p-14 text-center">
                <div className="w-12 h-12 xl:w-16 xl:h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Plane className="w-6 h-6 xl:w-8 xl:h-8 text-slate-900" />
                </div>
                <h3 className="text-white font-bold text-xl xl:text-2xl mb-3">Message received.</h3>
                <p className="text-slate-400 text-sm xl:text-base">
                  We will be in touch within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 xl:space-y-6">
                <div className="grid sm:grid-cols-2 gap-5 xl:gap-6">
                  <div>
                    <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2">
                      Name
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 xl:py-4 text-white placeholder-slate-500 text-sm xl:text-base focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2">
                      Phone
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="231-555-0100"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 xl:py-4 text-white placeholder-slate-500 text-sm xl:text-base focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 xl:py-4 text-white placeholder-slate-500 text-sm xl:text-base focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="What would you like to know?"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 xl:py-4 text-white placeholder-slate-500 text-sm xl:text-base focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                  />
                </div>

                <OptInCheckbox id="contact_marketing_opt_in" />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-900 font-bold py-4 xl:py-5 rounded-xl text-sm xl:text-base transition-colors"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-10 xl:py-14">
      <div className={container}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <LogoMark />
          <div className="flex flex-col md:items-end gap-3">
            <div className="flex gap-6 text-xs">
              <a href="/privacy" className="text-slate-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
            </div>
            <div className="text-slate-500 text-xs space-y-1 md:text-right max-w-sm xl:max-w-md">
              <p>© 2026 Fly Up North LLC. All rights reserved.</p>
              <p>
                Aerobatic flight instruction provided under FAR Part 61.
                FAA-certificated flight instructor. Parachutes provided per 14 CFR 91.307.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Aircraft />
        <Pilots />
        <Schedule />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
