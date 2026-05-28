"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowRight,
  Calendar,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Quote,
  Scissors,
  Sparkles,
  Star,
  X
} from "lucide-react";

const navItems = ["Home", "Services", "Gallery", "Reviews", "Stylists", "Contact"];

const services = [
  ["Haircuts", "Precision cuts, trims, layers, and style refreshes for every age.", "Clean shape"],
  ["Color", "Rich all-over color, root touch-ups, gloss, and gray blending.", "Luminous tone"],
  ["Highlights", "Face-framing brightness and dimensional blonde with a soft finish.", "Natural lift"],
  ["Balayage", "Hand-painted color that grows out beautifully and feels effortless.", "Modern blend"],
  ["Styling", "Blowouts, curls, updos, and polished looks for everyday or events.", "Finished look"],
  ["Keratin", "Smoothing treatments for shine, frizz control, and easier mornings.", "Silky texture"],
  ["Facial Services", "Thoughtful beauty services in the same welcoming neighborhood space.", "Fresh glow"]
];

const reviews = [
  ["AM", "Best haircut I have had in years. The team listened, took their time, and made the whole visit feel easy."],
  ["RS", "My family has been coming here for more than 20 years. It still feels friendly, honest, and consistent."],
  ["JP", "Affordable, welcoming, and polished. I always leave with color that looks natural and healthy."],
  ["NK", "Flory and the staff are kind, experienced, and never make you feel rushed. A true Dunwoody hidden gem."],
  ["TL", "Perfect highlights, warm conversation, and no pressure. It is exactly what a local salon should be."]
];

const stylists = [
  ["Flory", "Cuts, color, family styling", "25+ years", "F"],
  ["Olivia", "Highlights, blowouts, soft layers", "12 years", "O"],
  ["Fari", "Color correction, keratin, gloss", "18 years", "F"],
  ["Neha", "Balayage, styling, facial services", "10 years", "N"]
];

const gallery = [
  {
    title: "Dimensional Color",
    src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Modern Cut",
    src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Warm Highlights",
    src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Salon Details",
    src: "https://images.unsplash.com/photo-1633681926035-ec1ac984418a?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Soft Styling",
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Fresh Finish",
    src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1000&q=80"
  }
];

function MagneticButton({ children, dark = false, href = "#contact" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18 });
  const springY = useSpring(y, { stiffness: 180, damping: 18 });

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.22);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`magnetic group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition duration-300 ${
        dark
          ? "bg-ink text-cream shadow-soft hover:bg-[#2a2119]"
          : "bg-cream text-ink shadow-glow hover:bg-white"
      }`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
    </motion.a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed left-0 right-0 top-0 z-50 transition duration-500 ${
          scrolled ? "bg-ink/72 shadow-soft backdrop-blur-2xl" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-champagne/50 bg-cream/10 text-sm font-bold text-champagne">
              AZ
            </span>
            <span className="font-display text-xl text-cream">Azima Salon</span>
          </a>
          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="group relative text-sm text-cream/78 transition hover:text-cream">
                {item}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-champagne transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
          <a href="tel:+17709139363" className="hidden rounded-full border border-cream/20 px-4 py-2 text-sm font-semibold text-cream/88 transition hover:border-champagne/70 hover:text-champagne lg:block">
            (770) 913-9363
          </a>
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </motion.header>

      <motion.div
        initial={false}
        animate={open ? { opacity: 1, pointerEvents: "auto" } : { opacity: 0, pointerEvents: "none" }}
        className="fixed inset-0 z-[70] bg-ink/96 backdrop-blur-xl lg:hidden"
      >
        <div className="flex h-20 items-center justify-between px-5">
          <span className="font-display text-xl">Azima Salon</span>
          <button aria-label="Close menu" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-cream/20">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex min-h-[70vh] flex-col justify-center px-8">
          {navItems.map((item, index) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              initial={false}
              animate={open ? { x: 0, opacity: 1 } : { x: 24, opacity: 0 }}
              transition={{ delay: index * 0.04 }}
              className="border-b border-cream/10 py-5 font-display text-4xl"
            >
              {item}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ y: 42, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.45], [0, 160]);
  const scale = useTransform(scrollYProgress, [0, 0.45], [1.07, 1.18]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-ink">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image src="/images/azima-hero.png" alt="Warm modern salon interior" fill priority className="object-cover opacity-70" />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,16,14,.92),rgba(17,16,14,.45),rgba(17,16,14,.74))]" />
      <div className="hero-glow absolute inset-0 bg-[radial-gradient(circle_at_22%_35%,rgba(215,181,109,.22),transparent_28%),radial-gradient(circle_at_70%_18%,rgba(255,250,242,.12),transparent_22%)]" />
      <div className="absolute inset-0">
        {[...Array(18)].map((_, index) => (
          <motion.span
            key={index}
            className="absolute h-1 w-1 rounded-full bg-champagne/60"
            style={{ left: `${8 + ((index * 37) % 84)}%`, top: `${18 + ((index * 23) % 70)}%` }}
            animate={{ y: [-10, 12, -10], opacity: [0.25, 0.9, 0.25] }}
            transition={{ duration: 5 + (index % 5), repeat: Infinity, delay: index * 0.35 }}
          />
        ))}
      </div>
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-end px-5 pb-20 pt-32 sm:px-8 lg:items-center lg:pb-0">
        <div className="max-w-4xl">
          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="section-kicker mb-5">
            Dunwoody / Atlanta
          </motion.p>
          <motion.h1
            initial={{ y: 70, opacity: 0, filter: "blur(10px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3.2rem,10vw,8.5rem)] leading-[0.9] tracking-normal"
          >
            Modern Style. Local Soul.
          </motion.h1>
          <motion.p
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="mt-7 max-w-2xl text-lg leading-8 text-cream/78 sm:text-xl"
          >
            Premium haircuts, color, styling, and beauty services with a welcoming neighborhood feel trusted by Dunwoody families since 1994.
          </motion.p>
          <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.55 }} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href="#contact">Book Appointment</MagneticButton>
            <MagneticButton href="#services" dark>
              View Services
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="light-band px-5 py-28 text-ink sm:px-8 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <Reveal>
          <p className="section-kicker">Since 1994</p>
          <h2 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">A local salon with a long memory.</h2>
          <p className="mt-6 text-lg leading-8 text-ink/70">
            Azima Salon has grown through loyal repeat clients, multi-generational families, and the kind of word-of-mouth trust that only comes from showing up for people year after year.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["20+ years trusted", "Friendly stylists", "Affordable quality"].map((item) => (
              <div key={item} className="rounded-lg border border-ink/10 bg-white/45 p-4 shadow-sm">
                <Sparkles className="mb-3 h-5 w-5 text-clay" />
                <p className="text-sm font-bold">{item}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="relative min-h-[500px]">
          <motion.div whileHover={{ y: -10, rotate: -1 }} className="absolute left-0 top-8 h-72 w-[62%] overflow-hidden rounded-lg shadow-soft">
            <Image src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80" alt="Salon styling station" fill className="object-cover" />
          </motion.div>
          <motion.div whileHover={{ y: -12, rotate: 1.5 }} className="absolute bottom-0 right-0 h-80 w-[64%] overflow-hidden rounded-lg shadow-soft">
            <Image src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80" alt="Stylist preparing hair" fill className="object-cover" />
          </motion.div>
          <motion.div whileHover={{ scale: 1.04 }} className="glass absolute right-8 top-0 max-w-56 rounded-lg p-5 text-cream">
            <p className="font-display text-4xl">4.8</p>
            <p className="mt-2 text-sm text-cream/75">Review-inspired reputation for warmth, value, and color clients love.</p>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="soft-gradient px-5 py-28 sm:px-8 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">Services</p>
          <h2 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">Everything you need for the next version of your look.</h2>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, copy, tag], index) => (
            <Reveal key={title} delay={index * 0.045}>
              <motion.div whileHover={{ y: -8 }} className="group min-h-64 rounded-lg border border-cream/12 bg-cream/[0.055] p-6 backdrop-blur transition duration-300 hover:border-champagne/45 hover:bg-cream/[0.09]">
                <div className="mb-10 flex items-center justify-between">
                  <span className="rounded-full bg-champagne/15 px-3 py-1 text-xs font-bold text-champagne">{tag}</span>
                  <Scissors className="h-5 w-5 text-cream/45 transition group-hover:rotate-12 group-hover:text-champagne" />
                </div>
                <h3 className="font-display text-3xl">{title}</h3>
                <p className="mt-4 leading-7 text-cream/66">{copy}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const duplicated = useMemo(() => [...reviews, ...reviews], []);
  return (
    <section id="reviews" className="bg-cream py-28 text-ink lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker">Reviews</p>
            <h2 className="mt-4 font-display text-5xl sm:text-6xl">Words clients keep repeating.</h2>
          </div>
          <div className="flex gap-1 text-champagne">{[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}</div>
        </Reveal>
      </div>
      <div className="mt-14 overflow-hidden">
        <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }} className="flex w-max gap-5 px-5 sm:px-8">
          {duplicated.map(([initials, quote], index) => (
            <article key={`${initials}-${index}`} className="relative w-[340px] rounded-lg border border-ink/10 bg-white p-6 shadow-soft sm:w-[440px]">
              <Quote className="absolute right-5 top-5 h-9 w-9 text-champagne/35" />
              <div className="grid h-12 w-12 place-items-center rounded-full bg-ink text-sm font-bold text-cream">{initials}</div>
              <p className="mt-7 text-lg leading-8 text-ink/76">{quote}</p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Stylists() {
  return (
    <section id="stylists" className="soft-gradient px-5 py-28 sm:px-8 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">Featured Stylists</p>
          <h2 className="mt-4 font-display text-5xl sm:text-6xl">Experienced hands. Easy conversation.</h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {stylists.map(([name, specialty, years, initial], index) => (
            <Reveal key={name} delay={index * 0.06}>
              <motion.article whileHover={{ y: -10 }} className="rounded-lg border border-cream/12 bg-cream/[0.06] p-6 text-center backdrop-blur">
                <div className="mx-auto grid h-28 w-28 place-items-center rounded-full border border-champagne/35 bg-[radial-gradient(circle_at_35%_25%,#fffaf2,#d7b56d_45%,#2b2119_100%)] font-display text-5xl text-ink shadow-glow">
                  {initial}
                </div>
                <h3 className="mt-6 font-display text-3xl">{name}</h3>
                <p className="mt-2 text-sm font-bold text-champagne">{years}</p>
                <p className="mt-4 leading-7 text-cream/66">{specialty}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [active, setActive] = useState(null);
  return (
    <section id="gallery" className="light-band px-5 py-28 text-ink sm:px-8 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">Gallery</p>
          <h2 className="mt-4 font-display text-5xl sm:text-6xl">Soft dimension, polished finishes, calm details.</h2>
        </Reveal>
        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {gallery.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04} className="mb-5 break-inside-avoid">
              <motion.button
                type="button"
                onClick={() => setActive(item)}
                whileHover={{ scale: 0.985, rotate: index % 2 ? 0.4 : -0.4 }}
                className="group relative block w-full overflow-hidden rounded-lg bg-ink text-left shadow-soft"
              >
                <Image src={item.src} alt={item.title} width={760} height={index % 2 ? 920 : 680} className="h-auto w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 text-cream">
                  <p className="font-display text-2xl">{item.title}</p>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>
      {active && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)} className="fixed inset-0 z-[80] grid place-items-center bg-ink/90 p-5 backdrop-blur">
          <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative max-h-[86vh] w-full max-w-5xl overflow-hidden rounded-lg">
            <Image src={active.src} alt={active.title} width={1400} height={900} className="max-h-[86vh] w-full object-cover" />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

function Booking() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 py-28 sm:px-8 lg:py-36">
      <div className="absolute inset-0 soft-gradient" />
      <motion.div animate={{ x: [0, 28, 0], y: [0, -24, 0] }} transition={{ duration: 10, repeat: Infinity }} className="absolute right-[-10%] top-16 h-80 w-80 rounded-full bg-champagne/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
        <Reveal className="flex flex-col justify-center">
          <p className="section-kicker">Book</p>
          <h2 className="mt-4 font-display text-5xl leading-tight sm:text-7xl">Ready for your next look?</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-cream/70">Call to book a haircut, color refresh, smoothing service, or a style for someone in the family.</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href="tel:+17709139363">Book Appointment</MagneticButton>
            <MagneticButton href="https://maps.google.com/?q=Azima+Salon+1575+Mt+Vernon+Rd+Dunwoody+GA+30338" dark>
              Get Directions
            </MagneticButton>
          </div>
          <div className="mt-10 grid gap-4 text-cream/78 sm:grid-cols-2">
            <p className="flex gap-3"><Phone className="h-5 w-5 text-champagne" /> (770) 913-9363</p>
            <p className="flex gap-3"><Clock className="h-5 w-5 text-champagne" /> Mon-Sat, 9 AM-6 PM</p>
            <p className="flex gap-3 sm:col-span-2"><MapPin className="h-5 w-5 text-champagne" /> 1575 Mt Vernon Rd, Dunwoody, GA 30338</p>
          </div>
        </Reveal>
        <Reveal className="min-h-[420px] overflow-hidden rounded-lg border border-cream/12 bg-cream/10 shadow-glow">
          <iframe
            title="Azima Salon map"
            src="https://www.google.com/maps?q=Azima%20Salon%201575%20Mt%20Vernon%20Rd%20Dunwoody%20GA%2030338&output=embed"
            className="h-full min-h-[420px] w-full grayscale-[.15] invert-0"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink px-5 py-10 text-cream sm:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="mb-8 h-px origin-left bg-gradient-to-r from-transparent via-champagne to-transparent" />
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl">Azima Salon</p>
            <p className="mt-2 text-sm text-cream/60">1575 Mt Vernon Rd, Dunwoody, GA 30338</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="#contact" aria-label="Book appointment" className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 transition hover:border-champagne hover:text-champagne">
              <Calendar className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 transition hover:border-champagne hover:text-champagne">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 transition hover:border-champagne hover:text-champagne">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
          <p className="text-sm text-cream/50">Copyright 2026 Azima Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.85 });
    let frame;
    function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".hero-glow", {
      yPercent: 25,
      scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true }
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <main>
      <div className="noise" />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Reviews />
      <Stylists />
      <Gallery />
      <Booking />
      <Footer />
    </main>
  );
}
