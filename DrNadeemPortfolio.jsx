"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const asset = (name) => `/assets/${name}`;

const images = {
  hero: asset("image.png"),
  portrait: asset("image5.png"),
  profile: asset("image2.png"),
  academic: asset("image3.png"),
  wide: asset("image4.png"),
  lecture: asset("image6.png"),
  venture: asset("image7.png"),
  metropole: asset("metropol.png"),
};

const nav = [
  ["Profile", "#profile"],
  ["Properties", "#properties"],
  ["Air Blue Mall", "#air-blue-mall"],
  ["Defense", "#defense"],
  ["Ventures", "#ventures"],
  ["Research", "#research"],
  ["Contact", "#contact"],
];

const stats = [
  ["35+", "Years across engineering, defense technology, academia, consulting and ventures"],
  ["120+", "Books and publications in road construction, engineering and management"],
  ["8+", "Self-owned commercial construction and property projects"],
  ["2003", "Presidential Pride of Performance in Engineering"],
];

const education = [
  {
    title: "PhD in Construction Engineering and Management",
    place: "University of Michigan",
    period: "Apr 1986 to Aug 1992",
    detail: "Specialization in Project Management.",
  },
  {
    title: "Master of Engineering in Construction Engineering",
    place: "University of Michigan",
    period: "Mar 1985 to Apr 1986",
  },
  {
    title: "Master of Science in Project Management",
    place: "University of Michigan",
    period: "1984 to 1985",
  },
  {
    title: "Bachelor of Engineering in Civil Engineering",
    place: "Military College of Engineering, MCE / NUST, Risalpur",
    period: "1981",
  },
];

const properties = [
  ["Google Tower", "Shamsabad, Murree Road, Rawalpindi"],
  ["Khan Muhammad Multi-Storey Building", "Waris Khan, Murree Road, Rawalpindi"],
  ["BNA GPO Plaza", "Opposite Madison Mall, Saddar GPO, Rawalpindi"],
  ["One The Mall", "Opposite AFIC, GT Road, Rawalpindi"],
  ["Air Blue Mall", "1 Mehfooz Road, Saddar, near Rawalpindi Railway Station"],
  ["Bin Nadeem Tower", "Shams Colony, Golra Road, Islamabad"],
  ["Bin Nadeem Resort", "Kuldana, Murree"],
  ["Bin Nadeem Farmhouse", "Dhan Gali Road, Qutbal, near Fateh Jhang"],
];

const ventures = [
  {
    name: "Bin Nadeem Associates",
    label: "Infrastructure and EPC consulting",
    href: "https://binnadeem.com/bnaconsultants/",
    body: "Design, development and rehabilitation consulting for large-scale infrastructure and national development projects.",
  },
  {
    name: "Air Blue Mall",
    label: "Commercial property ownership",
    body: "A flagship Rawalpindi commercial development, formerly known as Metropole Mall / Metropole Arcade.",
  },
  {
    name: "Canis Technology Solutions",
    label: "Defense technology",
    href: "https://canistechsol.com",
    body: "Defense technology venture focused on UAV platforms, counter-UAV systems, detection, radar, payloads and integrated protection products.",
  },
  {
    name: "BNA Profiles",
    label: "uPVC manufacturing",
    href: "https://binnadeem.com/upvc/",
    body: "Manufacturing venture for uPVC windows and doors.",
  },
  {
    name: "Bin Nadeem Trust",
    label: "Social impact",
    href: "https://trust.binnadeem.com",
    body: "Social impact platform led through Bin Nadeem Trust.",
  },
  {
    name: "Perri Drugs",
    label: "Healthcare and pharmacy",
    body: "Healthcare and pharmacy venture in the broader Bin Nadeem portfolio.",
  },
  {
    name: "The Smile Factory",
    label: "Dental healthcare",
    body: "Dental healthcare venture connected to the family business portfolio.",
  },
];

const canisCategories = [
  {
    name: "Mission / Solution Packages",
    products: [
      "LANYING 3B All-day Plus Combination",
      "LANYING 4B All-day Basic Combination",
      "LANYING 5G Plus Package",
      "LANYING 3G Plus Combination",
      "LANYING 3A Plus Combination",
      "LANYING 1A Basic Combination",
    ],
    detail: "Integrated UAV mission packages for reconnaissance, day and night observation, field monitoring and specialized mission support.",
  },
  {
    name: "UAV Airframes / Flying Platforms",
    products: ["LANYING 1", "LANYING 3", "LANYING 4", "LANYING 5", "LANYING 8", "LANYING 12", "LANYING M2"],
    detail: "Fixed-wing, multirotor and specialized platforms with varied payload, endurance and operating profiles.",
  },
  {
    name: "Ground Control Stations",
    products: ["Earth Station"],
    detail: "Ground-based coordination and control systems for UAV operations.",
  },
  {
    name: "EO / IR Payloads, Gimbals and Cameras",
    products: ["Pan-Tilt Camera LS2", "LANYING VT360R", "LANYING VT360RL", "LANYING M7", "LANYING T50"],
    detail: "Visible-light, thermal, stabilized and long-range imaging payloads.",
  },
  {
    name: "Payload Carriers",
    products: ["Wyvern T2", "Wyvern T4", "Wyvern T6", "Wyvern T4M", "Wyvern T6M", "LS1 Wyvern Carrier"],
    detail: "Configurable carrier products shown here at a strategic portfolio level.",
  },
  {
    name: "Anti-Drone Countermeasure Devices",
    products: [
      "Handheld Countermeasures",
      "Hand-held gun type anti-drone device",
      "Shield type anti-drone device",
      "Backpack type anti-drone device",
      "Chassis type anti-drone device",
      "Spherical anti-drone device",
      "Luggage type anti-drone device",
      "LANYING J1-1500",
      "LANYING J4-2000",
      "LANYING J6-2000",
    ],
    detail: "Portable, fixed, directional and omnidirectional counter-UAV products for controlled-area protection.",
  },
  {
    name: "Drone Detection Devices",
    products: ["Hand-held detection device", "Portable detection device", "Spherical detection device", "D7-10000"],
    detail: "Detection products for UAV awareness, monitoring and protected-zone situational understanding.",
  },
  {
    name: "Detection + Countermeasure Systems",
    products: ["Hand-held integrated system", "Spherical integrated system", "Luggage integrated system", "DJS10-5000", "DJS11-5000", "DJ9-5000"],
    detail: "Integrated detection, identification and countermeasure platforms.",
  },
  {
    name: "Navigation Decoy / Spoofing Devices",
    products: ["Fixed decoy device", "LANYING S8-5000"],
    detail: "Navigation-management products for protected zones.",
  },
  {
    name: "Radar and Tracking Systems",
    products: ["LANYING R20-5000", "LANYING R20-15000", "VT22-2000"],
    detail: "Radar, tracking and photoelectric systems for drone detection and protected-area monitoring.",
  },
];

const lectures = [
  {
    title: "Intro to Engineering Project Management",
    body: "An introduction to Engineering Project Management as part of the MSc. in Engineering Management program.",
    href: "https://www.notion.so/414dd976509340c195ccb2c6f7cc441e?pvs=21",
  },
  {
    title: "Seminar on Personality Development, Part A",
    body: "Seminar held at Muhammad Ali Jinnah University, Pakistan.",
    href: "https://www.dailymotion.com/video/x2p6y69",
  },
  {
    title: "Seminar on Personality Development, Part B",
    body: "Seminar held at Muhammad Ali Jinnah University, Pakistan.",
    href: "https://www.dailymotion.com/video/x2pep9l",
  },
  {
    title: "Compassion",
    body: "A public lecture on compassion, service and the human responsibility to respond to suffering.",
    href: "https://www.youtube.com/watch?v=z5EFcAhtcYI",
  },
  {
    title: "Lecture Archive",
    body: "Additional public lecture session.",
    href: "https://www.youtube.com/watch?v=u0koi-_9j1c",
  },
];

const publications = [
  "Effects of heavy-vehicle characteristics on pavement response and performance",
  "Photonic Band Gap Structures of Nano-Polymer Composite",
  "Patterns of Empowerment and Leadership Style in Project Environment",
  "Risk management in construction industry",
  "Integration between customer relationship management and data warehousing",
  "Green Energy Solutions for Power Crisis in Pakistan",
  "Professional Ethics in Construction Industry of Pakistan",
  "Formulation of Road Asset Management System of Pakistan",
  "Probable causal factors in UAV accidents based on human factor analysis",
  "Quantification of Project Execution Complexity and its Effect on Performance of Infrastructure Development Projects",
  "Renewable Energy Technologies for Utility Scale Applications in Pakistan",
  "Identifying Productivity Blemishes in Pakistan Automotive Industry",
  "Status of Performance Measurement Systems in Infrastructure Construction Firms of Pakistan",
  "Leader apologies and followers work attitude",
  "Cost of Alternative Fuels",
];

/* ── helpers ── */

function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

function IconArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

/* ── Cinematic cursor ── */

function CinematicCursor() {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 280, damping: 30 });
  const y = useSpring(rawY, { stiffness: 280, damping: 30 });
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (reduceMotion || typeof window === "undefined") return undefined;
    const move = (event) => {
      rawX.set(event.clientX - 18);
      rawY.set(event.clientY - 18);
    };
    const press = () => setDown(true);
    const release = () => setDown(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
    };
  }, [rawX, rawY, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{ scale: down ? 0.72 : 1 }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-9 w-9 rounded-full border border-cyan-300/50 bg-cyan-300/[0.08] shadow-[0_0_30px_rgba(103,232,249,0.3)] mix-blend-screen backdrop-blur-sm lg:block"
    >
      <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200" />
    </motion.div>
  );
}

/* ── Background ── */

function Background() {
  const reduceMotion = useReducedMotion();
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020617]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(34,211,238,0.14),transparent_28%),radial-gradient(circle_at_78%_18%,rgba(16,185,129,0.12),transparent_26%),linear-gradient(180deg,#020617,#08111f_46%,#020617)]" />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px)] [background-size:72px_72px]" />
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -24, 0], x: [0, 18, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[6vw] top-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl"
      />
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, 20, 0], x: [0, -14, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[4vw] top-36 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl"
      />
    </div>
  );
}

/* ── Header with mobile menu ── */

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl border border-white/[0.08] bg-slate-950/70 px-5 shadow-2xl shadow-black/40 backdrop-blur-2xl">
        <a href="#profile" className="flex items-center gap-2.5" aria-label="Dr. Nadeem Ehsan home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-200 text-xs font-extrabold text-slate-950">
            NE
          </span>
          <span className="hidden text-sm font-semibold text-white/90 sm:block">Dr. Nadeem Ehsan</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="rounded-lg px-3.5 py-2 text-[13px] font-medium text-white/55 transition-all hover:bg-white/[0.06] hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-100 sm:inline-flex">
            Contact
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-white/70 transition hover:bg-white/[0.06] lg:hidden"
            aria-label="Toggle menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/[0.08] bg-slate-950/90 p-3 backdrop-blur-2xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {nav.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-medium text-white/65 transition hover:bg-white/[0.06] hover:text-white">
                {label}
              </a>
            ))}
          </nav>
        </motion.div>
      )}
    </header>
  );
}

/* ── Layered section wrapper ── */

function LayeredSection({ id, children, className = "", layer = 10 }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-10% 0px -15% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [reduceMotion ? 0 : 18, 0, reduceMotion ? 0 : -12]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.65, 1, 1, 0.8]);

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{ y, opacity, zIndex: layer }}
      className={cx("relative isolate mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24", className)}
    >
      <motion.div
        animate={inView || reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0.92, y: 14 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative"
      >
        {children}
      </motion.div>
    </motion.section>
  );
}

/* ── Section heading ── */

function SectionHeading({ eyebrow, title, body }) {
  return (
    <div className="mb-10 max-w-4xl">
      <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-cyan-300/70">{eyebrow}</p>
      <div className="mt-4 h-px w-14 bg-gradient-to-r from-cyan-400/60 to-transparent" />
      <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">{title}</h2>
      {body ? <p className="mt-5 max-w-3xl text-[15px] leading-[1.8] text-slate-400">{body}</p> : null}
    </div>
  );
}

/* ── Card ── */

function Card({ children, className = "" }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className={cx(
        "group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] p-6 backdrop-blur-xl transition-shadow duration-300 hover:shadow-lg hover:shadow-cyan-950/20",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(103,232,249,0.1),transparent_50%)] opacity-0 transition duration-500 group-hover:opacity-100" />
      <div className="relative">{children}</div>
    </motion.div>
  );
}

/* ── CTA button ── */

function CTA({ href, children, variant = "primary" }) {
  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition",
        variant === "primary"
          ? "bg-white text-slate-950 shadow-lg shadow-cyan-500/10 hover:bg-cyan-50"
          : "border border-white/[0.12] bg-white/[0.06] text-white/80 backdrop-blur-sm hover:bg-white/[0.12] hover:text-white"
      )}
    >
      {children}
      <IconArrow />
    </a>
  );
}

/* ── Hero ── */

function Hero() {
  return (
    <section id="profile" className="relative z-30 mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pt-28">
      <motion.div initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }} className="relative z-10">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2.5 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(103,232,249,0.6)]" />
          <span className="text-[13px] font-medium text-white/60">Engineering · Defense · Research · Enterprise</span>
        </div>

        <div className="mt-8 h-px w-20 bg-gradient-to-r from-cyan-400/70 to-transparent" />
        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.35em] text-cyan-300/60">Ph.D. · Pride of Performance · Sitara-i-Imtiaz</p>

        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05]">
          Dr. Nadeem
          <br />
          Ehsan
        </h1>

        <p className="mt-6 max-w-xl text-lg font-semibold leading-8 text-cyan-100/75">Engineering management, defense technology, infrastructure, real estate, research and entrepreneurship.</p>
        <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-slate-400">
          Academic leader, defense systems strategist, researcher, author, consultant, entrepreneur and investor with a career spanning UAV programs, commercial property ownership, EPC consulting and teaching.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <CTA href="#properties">View Portfolio</CTA>
          <CTA href="#defense" variant="secondary">Explore Defense Systems</CTA>
          <CTA href="tel:+923008540914" variant="secondary">Call</CTA>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
        className="relative z-10"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <figure className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] shadow-2xl shadow-black/40 sm:col-span-2">
            <img src={images.hero} alt="Dr. Nadeem Ehsan" className="h-[380px] w-full object-cover sm:h-[420px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-xl font-bold text-white">Dean · Professor · Chairman · Consultant</p>
              <p className="mt-2 text-[13px] text-slate-400">UAVs, counter-UAV systems, engineering management and commercial development.</p>
            </figcaption>
          </figure>
          {stats.slice(0, 2).map(([value, label]) => (
            <Card key={label}>
              <p className="text-3xl font-extrabold text-cyan-300">{value}</p>
              <p className="mt-3 text-[13px] leading-6 text-slate-400">{label}</p>
            </Card>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ── Profile ── */

function ProfileSection() {
  return (
    <LayeredSection layer={11}>
      <SectionHeading
        eyebrow="Profile"
        title="A career across classrooms, command programs, infrastructure and enterprise."
        body="Dr. Ehsan began as a commissioned officer in the Pakistan Army, built civil engineering expertise in the difficult terrains of Northern Pakistan, pursued advanced study at the University of Michigan, and went on to lead academic, defense, consulting and commercial ventures."
      />
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08]">
          <img src={images.portrait} alt="Dr. Nadeem Ehsan portrait" className="h-full min-h-[420px] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["Engineering Management Educator", "Dean, professor and mentor in engineering management, project management and entrepreneurship."],
            ["Defense Systems Strategist", "Chairman of Canis Technology Solutions with experience across UAV and counter-UAV technology portfolios."],
            ["Real Estate Developer and Investor", "Owner and developer across commercial properties, malls, towers, resort and farmhouse assets."],
            ["Researcher and Author", "Author and researcher with more than 120 books and publications, including road construction work widely referenced in Pakistan."],
          ].map(([title, body]) => (
            <Card key={title}>
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="mt-3 text-[13px] leading-[1.75] text-slate-400">{body}</p>
            </Card>
          ))}
        </div>
      </div>
    </LayeredSection>
  );
}

/* ── Education ── */

function EducationSection() {
  return (
    <LayeredSection layer={12}>
      <SectionHeading eyebrow="Academics" title="University of Michigan foundation with civil engineering roots." />
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item) => (
          <Card key={item.title}>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-200/60">{item.place}</p>
            <h3 className="mt-3 text-xl font-bold text-white">{item.title}</h3>
            <p className="mt-2 text-sm font-semibold text-cyan-100/70">{item.period}</p>
            {item.detail ? <p className="mt-3 text-[13px] leading-[1.75] text-slate-400">{item.detail}</p> : null}
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {[
          ["Dean of Academic Affairs", "Sir Syed CASE Institute of Technology, Jan 2016 to present"],
          ["Professor", "Sir Syed CASE Institute of Technology, 2004 to present"],
          ["Chairman", "Sir Syed CASE Institute of Technology, Dec 2005 to Dec 2015"],
        ].map(([title, body]) => (
          <Card key={title} className="bg-cyan-300/[0.05] border-cyan-300/[0.12]">
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <p className="mt-3 text-[13px] leading-[1.75] text-slate-400">{body}</p>
          </Card>
        ))}
      </div>
    </LayeredSection>
  );
}

/* ── Properties ── */

function PropertiesSection() {
  return (
    <LayeredSection id="properties" layer={13}>
      <SectionHeading
        eyebrow="Commercial Property"
        title="Self-owned construction and real estate portfolio."
        body="A portfolio of commercial properties across Rawalpindi, Islamabad, Murree and Fateh Jhang, combining investment, ownership, construction and long-term commercial positioning."
      />
      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
        <CTA href="#air-blue-mall">View Air Blue Mall</CTA>
        <CTA href="#contact" variant="secondary">Discuss Projects</CTA>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {properties.map(([title, location], index) => (
          <Card key={title}>
            <p className="text-[11px] font-bold tabular-nums text-cyan-300/50">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 text-lg font-bold text-white">{title}</h3>
            <p className="mt-2 text-[13px] leading-6 text-slate-400">{location}</p>
          </Card>
        ))}
      </div>
    </LayeredSection>
  );
}

/* ── Air Blue Mall ── */

function AirBlueMallSection() {
  return (
    <LayeredSection id="air-blue-mall" layer={14} className="max-w-none overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(251,191,36,0.1),transparent_30%),linear-gradient(180deg,transparent,#020617_90%)]" />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Flagship Venture"
          title="Air Blue Mall"
          body="Formerly known as Metropole Mall / Metropole Arcade, Air Blue Mall is presented as a major Rawalpindi commercial destination and ownership venture."
        />
        <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
          <Card className="bg-amber-300/[0.05] border-amber-300/[0.12]">
            <h3 className="text-2xl font-bold text-white">Rawalpindi commercial core</h3>
            <p className="mt-4 text-[13px] leading-[1.75] text-slate-400">
              The development story includes retail planning, food court potential, atriums, escalators, controlled access, parking, backup power and high-footfall connectivity near Rawalpindi Railway Station.
            </p>
            <div className="mt-6 grid gap-2.5">
              {["34.88 kanals", "1 Mehfooz Road, Saddar", "Formerly Metropole Mall", "Retail, lifestyle and commercial destination"].map((item) => (
                <p key={item} className="rounded-xl border border-amber-300/[0.1] bg-amber-300/[0.04] px-4 py-3 text-sm font-semibold text-amber-100/80">
                  {item}
                </p>
              ))}
            </div>
          </Card>
          <div className="group relative h-[560px] overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-950/60">
            <img src={images.metropole} alt="Air Blue Mall / Metropole brochure visual" className="h-full w-full object-top object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent pb-6 pt-16">
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white/50 backdrop-blur-sm">Scroll to explore brochure</span>
            </div>
          </div>
        </div>
      </div>
    </LayeredSection>
  );
}

/* ── Defense ── */

function DefenseSection() {
  const [active, setActive] = useState(canisCategories[0]);

  return (
    <LayeredSection id="defense" layer={15} className="max-w-none overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_12%,rgba(16,185,129,0.14),transparent_28%),linear-gradient(180deg,#020617,#03110e_55%,#020617)]" />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Canis Technology Solutions"
          title="Defense Systems"
          body="As Chairman of Canis Technology Solutions, Dr. Nadeem Ehsan is connected to a defense technology portfolio spanning UAV platforms, payloads, detection systems, counter-UAV devices, radar, tracking systems and integrated protection products."
        />
        <div className="mb-7 flex flex-col gap-3 sm:flex-row">
          <CTA href="https://canistechsol.com">Open Canis</CTA>
          <CTA href="https://canistechsol.vercel.app/products" variant="secondary">View Products</CTA>
          <CTA href="https://alibinnadeem-ai.github.io/ADS-Buyer_portal/" variant="secondary">Anti Drone System</CTA>
        </div>
        <Card className="mb-7 border-emerald-300/[0.15] bg-emerald-300/[0.05]">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300/60">Defense background</p>
          <h3 className="mt-3 text-xl font-bold text-white">Shahpar UAV Program</h3>
          <p className="mt-3 max-w-4xl text-[13px] leading-[1.75] text-slate-400">
            Shahpar is part of Dr. Ehsan's earlier national UAV contribution through leadership roles before Canis Technology Solutions. It should be presented as professional background, not as a Canis product.
          </p>
        </Card>
        <div className="grid gap-6 lg:grid-cols-[0.38fr_0.62fr]">
          <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1 [scrollbar-width:thin]">
            {canisCategories.map((category) => (
              <button
                key={category.name}
                type="button"
                onClick={() => setActive(category)}
                className={cx(
                  "w-full rounded-xl border px-4 py-3.5 text-left transition-all",
                  active.name === category.name
                    ? "border-emerald-300/30 bg-emerald-300/15 text-white"
                    : "border-white/[0.06] bg-white/[0.03] text-white/60 hover:bg-white/[0.06] hover:text-white/80"
                )}
              >
                <span className="block text-sm font-semibold">{category.name}</span>
                <span className="mt-0.5 block text-[11px] font-medium opacity-60">{category.products.length} products</span>
              </button>
            ))}
          </div>
          <motion.article key={active.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="rounded-2xl border border-emerald-300/[0.12] bg-slate-950/60 p-6 backdrop-blur-xl">
            <h3 className="text-2xl font-bold text-white">{active.name}</h3>
            <p className="mt-3 text-[13px] leading-[1.75] text-slate-400">{active.detail}</p>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {active.products.map((product) => (
                <div key={product} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5 text-[13px] font-medium text-white/80">
                  {product}
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </LayeredSection>
  );
}

/* ── Ventures ── */

function VenturesSection() {
  const [active, setActive] = useState(ventures[0]);

  return (
    <LayeredSection id="ventures" layer={16}>
      <SectionHeading
        eyebrow="Strategic Ventures"
        title="Consulting, defense technology, commercial real estate, manufacturing, healthcare and social impact."
      />
      <div className="grid gap-6 lg:grid-cols-[0.35fr_0.65fr]">
        <div className="space-y-2">
          {ventures.map((venture) => (
            <button
              key={venture.name}
              type="button"
              onClick={() => setActive(venture)}
              className={cx(
                "w-full rounded-xl border px-4 py-3.5 text-left transition-all",
                active.name === venture.name
                  ? "border-cyan-300/25 bg-cyan-300/10 text-white"
                  : "border-white/[0.06] bg-white/[0.03] text-white/60 hover:bg-white/[0.06] hover:text-white/80"
              )}
            >
              <span className="block text-[11px] font-bold uppercase tracking-[0.15em] opacity-60">{venture.label}</span>
              <span className="mt-0.5 block text-sm font-semibold">{venture.name}</span>
            </button>
          ))}
        </div>
        <motion.article key={active.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl">
          <img src={active.name === "Air Blue Mall" ? images.metropole : images.venture} alt={active.name} className="h-[320px] w-full object-cover object-top" />
          <div className="p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-200/60">{active.label}</p>
            <h3 className="mt-3 text-3xl font-bold text-white">{active.name}</h3>
            <p className="mt-3 text-[15px] leading-[1.8] text-slate-400">{active.body}</p>
            {active.href ? (
              <div className="mt-5">
                <CTA href={active.href}>Open</CTA>
              </div>
            ) : null}
          </div>
        </motion.article>
      </div>
    </LayeredSection>
  );
}

/* ── Lectures ── */

function LecturesSection() {
  const scrollRef = useRef(null);

  return (
    <LayeredSection id="lectures" layer={17}>
      <SectionHeading eyebrow="Talks and Lectures" title="Teaching, seminars and public sessions." />
      <div className="relative">
        <div ref={scrollRef} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {lectures.map((lecture) => (
            <motion.article key={lecture.title} whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 220, damping: 22 }} className="min-w-[80vw] snap-center overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-950/60 backdrop-blur-sm sm:min-w-[400px]">
              <div className="relative">
                <img src={images.lecture} alt={lecture.title} className="h-52 w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-white">{lecture.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.75] text-slate-400">{lecture.body}</p>
                <div className="mt-4">
                  <CTA href={lecture.href} variant="secondary">Watch</CTA>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#020617] to-transparent" />
      </div>
    </LayeredSection>
  );
}

/* ── Research ── */

function ResearchSection() {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const filtered = useMemo(() => publications.filter((item) => item.toLowerCase().includes(query.toLowerCase())), [query]);
  const visible = showAll ? filtered : filtered.slice(0, 8);

  return (
    <LayeredSection id="research" layer={18}>
      <SectionHeading
        eyebrow="Research"
        title="Road construction, engineering management, UAVs, technology and applied systems."
        body="A research profile spanning pavement systems, construction management, project execution, quality, telecom, IT, renewable energy, UAVs and organizational systems."
      />
      <label className="mb-7 block max-w-xl">
        <span className="sr-only">Search publications</span>
        <div className="relative">
          <svg className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setShowAll(true);
            }}
            placeholder="Search publications..."
            className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-3.5 pl-11 pr-5 text-[15px] text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/30 focus:ring-2 focus:ring-cyan-300/10"
          />
        </div>
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((item, index) => (
          <Card key={item}>
            <p className="text-[11px] font-bold tabular-nums text-cyan-200/40">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 text-[15px] font-semibold leading-[1.7] text-white/90">{item}</h3>
          </Card>
        ))}
      </div>
      {!showAll && filtered.length > visible.length ? (
        <div className="mt-7">
          <button type="button" onClick={() => setShowAll(true)} className="rounded-xl bg-cyan-300/90 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200">
            Show more research
          </button>
        </div>
      ) : null}
    </LayeredSection>
  );
}

/* ── Awards ── */

function AwardsSection() {
  return (
    <LayeredSection layer={19}>
      <SectionHeading eyebrow="Honors" title="National, military and academic recognitions." />
      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            title: "Presidential Pride of Performance",
            body: "Awarded in 2003 in the field of Engineering.",
            icon: (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
              </svg>
            ),
          },
          {
            title: "Sitara-i-Imtiaz Military",
            body: "Awarded for meritorious color service in Pakistan Army.",
            icon: (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
              </svg>
            ),
          },
          {
            title: "Goodrich Scholarship",
            body: "University of Michigan, Construction Management Department, 1991.",
            icon: (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
              </svg>
            ),
          },
        ].map(({ title, body, icon }) => (
          <Card key={title} className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-300/10 text-amber-300">{icon}</div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="mt-3 text-[13px] leading-[1.75] text-slate-400">{body}</p>
          </Card>
        ))}
      </div>
    </LayeredSection>
  );
}

/* ── Contact ── */

function ContactSection() {
  return (
    <LayeredSection id="contact" layer={20}>
      <div className="rounded-2xl border border-cyan-200/[0.12] bg-gradient-to-br from-cyan-300/[0.08] via-white/[0.03] to-emerald-400/[0.06] p-8 text-center backdrop-blur-xl sm:p-14">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-cyan-200/60">Contact</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-5xl">Connect with Dr. Nadeem Ehsan.</h2>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.8] text-slate-400">
          Academic leadership, engineering management, commercial development, Canis Technology Solutions, lectures, research and consulting inquiries.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <CTA href="tel:+923008540914">Call +92 300 8540914</CTA>
          <CTA href="mailto:m4nadeem@yahoo.com" variant="secondary">m4nadeem@yahoo.com</CTA>
          <CTA href="https://pk.linkedin.com/in/drnadeemehsan" variant="secondary">LinkedIn</CTA>
          <CTA href="https://poplme.co/drnadeemehsan" variant="secondary">Professional Archive</CTA>
        </div>
      </div>
    </LayeredSection>
  );
}

/* ── Footer ── */

function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/[0.05]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-200 text-[10px] font-extrabold text-slate-950">NE</span>
            <div>
              <span className="text-sm font-semibold text-white/80">Dr. Nadeem Ehsan</span>
              <p className="text-[11px] text-white/30">Engineering · Defense · Research · Enterprise</p>
            </div>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Footer navigation">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="text-[13px] text-white/40 transition hover:text-white/70">
                {label}
              </a>
            ))}
          </nav>
          <p className="text-[13px] text-white/25">&copy; {new Date().getFullYear()} Dr. Nadeem Ehsan</p>
        </div>
      </div>
    </footer>
  );
}

/* ── Main export ── */

export default function DrNadeemPortfolio() {
  return (
    <main className="min-h-screen scroll-smooth overflow-x-hidden bg-[#020617] text-white selection:bg-cyan-200/25 selection:text-white">
      <a href="#profile" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-xl focus:bg-white focus:px-5 focus:py-3 focus:text-slate-950 focus:shadow-lg">
        Skip to main content
      </a>
      <CinematicCursor />
      <Background />
      <Header />
      <Hero />
      <ProfileSection />
      <EducationSection />
      <PropertiesSection />
      <AirBlueMallSection />
      <DefenseSection />
      <VenturesSection />
      <LecturesSection />
      <ResearchSection />
      <AwardsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
