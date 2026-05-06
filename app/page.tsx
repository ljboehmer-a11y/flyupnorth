"use client";

import { useState } from "react";
import { Plane, MapPin, Phone, Mail, ChevronDown, Menu, X } from "lucide-react";

// Fluid container: full-width up to ~1600px with padding that scales with viewport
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
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
      <div className={`${container} h-16 xl:h-20 flex items-center justify-between`}>
        <a href="#" aria-label="Fly Up North home">
          <LogoMark />
        </a>

        {/* Desktop nav */}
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
            href="#contact"
            className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-sm xl:text-base px-6 py-2.5 rounded-xl transition-colors"
          >
            Book Now
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-slate-300 hover:text-white"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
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
            href="#contact"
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
            <p className="text-slate-300 text-lg xl:text-xl 2xl:text-2xl leading-relaxed mb-4">
              Northern Michigan from a perspective that changes everything.
            </p>
            <p className="text-slate-400 text-base xl:text-lg leading-relaxed mb-10 xl:mb-12">
              Aerobatic flight experiences over Grand Traverse Bay. 1995 Zlin
              242L. Certified instruction. Two seats.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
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

        <div className="mt-16 xl:mt-24 flex justify-center">
          <a href="#experience" aria-label="Scroll to experience">
            <ChevronDown className="w-6 h-6 text-slate-500 animate-bounce" />
          </a>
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
    ["Aircraft", "1995 Zlin 242L"],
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
              The machine
            </p>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black text-white tracking-tight mb-6 xl:mb-8">
              Built for this.
            </h2>
            <p className="text-slate-400 text-base xl:text-lg leading-relaxed mb-10">
              The Zlin 242L is a Czech aerobatic trainer used by military and
              civilian programs worldwide. Inverted oil system, negative-g
              fuel, carbon spar. It does not feel like a Cessna.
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
              60–75 minute sessions designed for instrument-rated pilots who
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
              <span className="text-slate-500 text-sm xl:text-base">/ 60–75 min session</span>
            </div>
            <a
              href="#contact"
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

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    // TODO: wire up to /api/contact when ready (add Resend or Formspree)
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => null);
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-20 lg:py-28 xl:py-36 bg-slate-950">
      <div className={container}>
        <div className="mb-12 xl:mb-16">
          <p className="text-amber-500 text-xs xl:text-sm font-semibold tracking-widest uppercase mb-3">
            Get started
          </p>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black text-white tracking-tight">
            Get in touch.
          </h2>
          <p className="text-slate-400 mt-4 text-base xl:text-lg 2xl:text-xl">
            Ask a question, check availability, or book a flight.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 2xl:gap-28">
          {/* Contact info */}
          <div>
            <div className="space-y-8 xl:space-y-10">
              <div className="flex items-start gap-4 xl:gap-6">
                <div className="w-11 h-11 xl:w-14 xl:h-14 bg-slate-800 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 xl:w-5 xl:h-5 text-amber-500" />
                </div>
                <div>
                  <div className="text-slate-500 text-xs uppercase tracking-widest mb-1">Phone</div>
                  <a
                    href="tel:+12317149622"
                    className="text-white font-medium xl:text-lg hover:text-amber-400 transition-colors"
                  >
                    231.714.9622
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 xl:gap-6">
                <div className="w-11 h-11 xl:w-14 xl:h-14 bg-slate-800 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 xl:w-5 xl:h-5 text-amber-500" />
                </div>
                <div>
                  <div className="text-slate-500 text-xs uppercase tracking-widest mb-1">Location</div>
                  <div className="text-white font-medium xl:text-lg">Cherry Capital Airport (KTVC)</div>
                  <div className="text-slate-400 text-sm xl:text-base">Traverse City, MI</div>
                </div>
              </div>

              <div className="flex items-start gap-4 xl:gap-6">
                <div className="w-11 h-11 xl:w-14 xl:h-14 bg-slate-800 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 xl:w-5 xl:h-5 text-amber-500" />
                </div>
                <div>
                  <div className="text-slate-500 text-xs uppercase tracking-widest mb-1">Hours</div>
                  <div className="text-white font-medium xl:text-lg">Weekdays and weekends</div>
                  <div className="text-slate-400 text-sm xl:text-base">By appointment</div>
                </div>
              </div>
            </div>

            <div className="mt-10 xl:mt-14 bg-slate-800 border border-slate-700 rounded-2xl p-6 xl:p-8">
              <h3 className="text-white font-bold mb-4 text-sm xl:text-base">Before you fly</h3>
              <ul className="space-y-3 text-slate-400 text-sm xl:text-base">
                {[
                  "No prior aerobatic experience required for intro flights",
                  "Weight limit 230 lbs (parachute included)",
                  "Eat lightly 2–3 hours before",
                  "Weather-dependent — we reschedule, not cancel",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-amber-500 flex-shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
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
                    Experience Type
                  </label>
                  <select
                    name="experience_type"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 xl:py-4 text-white text-sm xl:text-base focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Select one</option>
                    <option value="30min_intro">30-Minute Aerobatic Intro ($450)</option>
                    <option value="pilot_proficiency">Pilot Proficiency / Upset Recovery ($700)</option>
                    <option value="question">Just a question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Availability, questions, pilot certificate number if applicable..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 xl:py-4 text-white placeholder-slate-500 text-sm xl:text-base focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                  />
                </div>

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
          <div className="text-slate-500 text-xs xl:text-sm space-y-1 md:text-right max-w-sm xl:max-w-md">
            <p>© 2026 Fly Up North LLC. All rights reserved.</p>
            <p>
              Aerobatic flight instruction provided under FAR Part 61.
              FAA-certificated flight instructor. Parachutes provided per 14 CFR 91.307.
            </p>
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
        <Contact />
      </main>
      <Footer />
    </>
  );
}
