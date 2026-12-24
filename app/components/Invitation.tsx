"use client";

import { motion } from "framer-motion";
import { ChevronUp, Heart, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { C, F, invitation as inv } from "../data";
import Countdown from "./Countdown";
import Curtain from "./Curtain";
import Rsvp from "./Rsvp";
import SaveTheDate from "./SaveTheDate";
import Wishes from "./Wishes";
import { DiamondDivider, Monogram, Reveal, RingsIcon, SectionTitle } from "./ui";

const NAV = [
  { id: "hero", label: "Home" },
  { id: "events", label: "Details" },
  { id: "rsvp", label: "RSVP" },
  { id: "venue", label: "Location" },
];

// [left %, size px, fall s, delay s, sway s, colour, opacity]
const PETALS: [number, number, number, number, number, string, number][] = [
  [4, 13, 15, 0, 4.5, "#F6F1E6", 0.5],
  [12, 9, 19, 4, 5.5, "#EFEBE6", 0.4],
  [22, 16, 13, 7, 4, "#FFFFFF", 0.45],
  [31, 8, 21, 2, 6, "#F1EEEA", 0.35],
  [40, 12, 16, 9, 5, "#F6F1E6", 0.5],
  [49, 10, 18, 5, 4.5, "#EFEBE6", 0.4],
  [58, 15, 14, 11, 4, "#FFFFFF", 0.45],
  [66, 9, 20, 1, 6, "#F1EEEA", 0.35],
  [74, 13, 16, 8, 5, "#F6F1E6", 0.5],
  [82, 8, 22, 3, 5.5, "#EFEBE6", 0.35],
  [90, 14, 15, 6, 4, "#FFFFFF", 0.45],
  [96, 10, 18, 10, 5, "#F1EEEA", 0.4],
];

const mapQuery = encodeURIComponent(`${inv.venue.name}, ${inv.venue.address}`);
const ease = [0.22, 1, 0.36, 1] as const;

export default function Invitation({ guest }: { guest?: string }) {
  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState("hero");
  const audio = useRef<HTMLAudioElement>(null);

  const open = () => {
    setOpened(true);
    audio.current?.play().catch(() => {});
  };

    // highlight the nav link for the section in view
  useEffect(() => {
    const ids = [...NAV.map((n) => n.id), "countdown"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const id = e.target.id === "countdown" ? "hero" : e.target.id;
          setActive(id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip"
      style={{
        backgroundColor: C.bg,
        color: C.ink,
        fontFamily: F.body,
        fontSize: 17,
        lineHeight: 1.6,
        backgroundImage:
          "radial-gradient(1200px 600px at 82% -6%, rgba(117, 109, 100, 0.1), transparent 60%), radial-gradient(900px 520px at -12% 26%, rgba(150, 143, 135, 0.12), transparent 60%)",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        isolation: "isolate",
      }}
    >
      <audio ref={audio} src="/song.mp3" loop preload="auto" />
      <Curtain open={opened} onOpen={open} />

      {/* backdrops */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          zIndex: -1,
          backgroundColor: "#D9D3CC",
          backgroundImage: "linear-gradient(rgba(206, 199, 191, 0.66), rgba(206, 199, 191, 0.66)), url(/eucalyptus-seal/backdrop-floral.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      />

      {/* falling petals */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden" style={{ zIndex: 6 }}>
        {PETALS.map(([left, size, fall, delay, sway, color, opacity], i) => (
          <span key={i} className="absolute top-0" style={{ left: `${left}%`, animation: `lvPetalFall ${fall}s linear ${delay}s infinite` }}>
            <span
              className="block"
              style={{
                width: size,
                height: size,
                borderRadius: "52% 0 52% 52%",
                background: `radial-gradient(circle at 32% 28%, #ffffff, ${color})`,
                opacity,
                boxShadow: "0 1px 3px rgba(120,90,60,0.10)",
                animation: `lvPetalSway ${sway}s ease-in-out ${delay}s infinite alternate`,
              }}
            />
          </span>
        ))}
      </div>

      {/* header */}
      <header
        className="sticky top-0 z-[200] grid items-center gap-4 px-5 py-3.5 sm:px-10"
        style={{ gridTemplateColumns: "1fr auto 1fr", background: "rgba(251, 250, 248, 0.82)", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(117, 109, 100, 0.28)" }}
      >
        <a
          href="#hero"
          aria-label={`${inv.bride} and ${inv.groom}`}
          className="col-[1/-1] justify-self-center leading-none md:col-auto md:justify-self-start"
          style={{ fontFamily: F.deco, color: C.primary, fontSize: "1.4rem", letterSpacing: "0.08em" }}
        >
          <Monogram />
        </a>
        <nav className="hidden justify-center gap-5 md:flex md:gap-7">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="whitespace-nowrap text-[0.74rem] uppercase tracking-[0.22em] transition-colors"
              style={{
                fontFamily: F.sans,
                color: active === n.id ? C.primary : C.muted,
                borderBottom: `1px solid ${active === n.id ? C.accent : "transparent"}`,
                paddingBottom: 4,
              }}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <span aria-hidden="true" />
      </header>

      {/* hero */}
      <div className="relative" style={{ zIndex: 2 }}>
        <section id="hero" className="relative h-svh w-full overflow-hidden">
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={opened ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 1.4, delay: 0.5, ease }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero-frame.webp" alt="" className="h-full w-full object-cover" fetchPriority="high" decoding="async" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center">
              <span className="text-[0.8rem] uppercase tracking-[0.35em] sm:text-sm" style={{ fontFamily: F.serif, color: "#4A3F33" }}>
                Together Forever
              </span>
              <div className="flex w-full max-w-sm items-center gap-3" style={{ color: "#B8924A" }}>
                <span className="h-px flex-1" style={{ background: "#C9A45C" }} />
                <span aria-hidden="true">♡♡</span>
                <span className="h-px flex-1" style={{ background: "#C9A45C" }} />
              </div>
              <div
                style={{ fontFamily: F.deco, color: C.primary, fontSize: "clamp(3.4rem, 15vw, 5.5rem)", lineHeight: 1 }}
                aria-label={`${inv.initials[0]} and ${inv.initials[1]}`}
              >
                <Monogram />
              </div>
              <div style={{ fontFamily: F.script, color: "#A67C34", lineHeight: 1.05 }}>
                <span className="block" style={{ fontSize: "clamp(3rem, 14vw, 5rem)" }}>{inv.bride}</span>
                <div className="my-1 flex w-full items-center gap-4">
                  <span className="h-px flex-1" style={{ background: "#C9A45C" }} />
                  <span style={{ fontSize: "clamp(1.8rem, 8vw, 2.6rem)" }}>and</span>
                  <span className="h-px flex-1" style={{ background: "#C9A45C" }} />
                </div>
                <span className="block" style={{ fontSize: "clamp(3rem, 14vw, 5rem)" }}>{inv.groom}</span>
              </div>
              <div className="flex w-full max-w-sm items-center gap-3" style={{ color: "#B8924A" }}>
                <span className="h-px flex-1" style={{ background: "#C9A45C" }} />
                <RingsIcon />
                <span className="h-px flex-1" style={{ background: "#C9A45C" }} />
              </div>
            </div>
            {/* the sticky header pushes the hero down, so sit clear of the fold */}
            <motion.a
              href="#invite"
              aria-label="Swipe up to see the invitation"
              className="absolute inset-x-0 bottom-[84px] mx-auto flex w-fit flex-col items-center rounded-full px-6 pb-2.5 pt-1.5"
              style={{ background: "rgba(255, 251, 243, 0.88)", border: `1px solid ${C.accentSoft}`, color: C.primaryMid, boxShadow: "0 10px 24px -12px rgba(50, 45, 40, 0.5)" }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronUp className="h-5 w-5" strokeWidth={1.8} aria-hidden />
              <span className="text-[0.68rem] font-semibold uppercase leading-none tracking-[0.26em]" style={{ fontFamily: F.sans }}>
                Swipe up
              </span>
            </motion.a>
          </motion.div>
        </section>
        <section id="invite" className="relative flex justify-center px-6 py-14 sm:px-7 sm:py-20">
          <div className="relative w-full max-w-xl">
            <motion.div
              className="lace flex min-w-0 flex-col items-center gap-5 px-3 py-9 text-center sm:px-6"
              style={{ background: C.card }}
              initial={{ opacity: 0, y: 20 }}
              animate={opened ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 1, delay: 0.9, ease }}
            >
              <span className="text-[0.72rem] font-medium uppercase tracking-[0.34em]" style={{ fontFamily: F.sans, color: C.accent }}>
                Together with their parents
              </span>
              <p className="-mt-2 text-[0.95rem] font-semibold uppercase leading-[1.7] tracking-[0.1em]" style={{ color: C.primary }}>
                <span className="inline-block">{inv.parents[0]}</span> and <span className="inline-block">{inv.parents[1]}</span>
              </p>
              <h2 className="my-1" style={{ fontFamily: F.deco, color: C.primary, lineHeight: 1 }}>
                <span className="block uppercase tracking-[0.04em]" style={{ fontSize: "clamp(2.3rem, 4.6vw, 3.7rem)" }}>
                  {inv.bride}
                </span>
                <span className="my-1 block" style={{ fontFamily: F.script, color: C.accentSoft, fontSize: "clamp(1.8rem, 4vw, 2.6rem)", textTransform: "none" }}>
                  and
                </span>
                <span className="block uppercase tracking-[0.04em]" style={{ fontSize: "clamp(2.3rem, 4.6vw, 3.7rem)" }}>
                  {inv.groom}
                </span>
              </h2>
              {guest ? (
                <p className="flex max-w-full flex-col items-center gap-2 text-sm uppercase leading-[1.85] tracking-[0.15em] sm:text-[0.95rem]" style={{ color: C.ink }}>
                  <span>We cordially invite</span>
                  <span
                    className="max-w-full break-words normal-case tracking-[0.02em]"
                    style={{ fontFamily: F.serif, color: "#5E574F", fontSize: "clamp(1.5rem,4.5vw,2.1rem)", lineHeight: 1.25, textWrap: "balance" }}
                  >
                    {guest}
                  </span>
                  <span>to celebrate our special day with us</span>
                </p>
              ) : (
                <p className="max-w-[30ch] text-sm uppercase leading-[1.85] tracking-[0.15em] sm:text-[0.95rem]" style={{ color: C.ink, textWrap: "balance" }}>
                  request the honour of your presence at the celebration of their marriage
                </p>
              )}
              <DiamondDivider />
              <p className="text-[0.95rem] uppercase tracking-[0.2em]" style={{ fontFamily: F.sans, color: C.primary }}>
                {inv.dateLong}
              </p>
            </motion.div>
          </div>
        </section>
      </div>

      <div className="relative" style={{ zIndex: 2 }}>
        <Countdown />
      </div>

      {/* events */}
      <div className="relative" style={{ zIndex: 2 }}>
        <section id="events" className="mx-auto max-w-6xl px-6 py-16 sm:px-7 sm:py-24">
          <SectionTitle eyebrow={inv.dateLong} first="THE" accent="DETAILS" />
          <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-5 sm:gap-8">
            {inv.events.map((ev, i) => (
              <Reveal
                key={ev.title}
                y={22}
                delay={i * 0.15}
                className="lace group flex w-full flex-col items-center gap-2 px-5 py-9 text-center sm:[--w:calc((100%-2rem)/2)]"
                style={{ background: C.card }}
              >
                <span
                  className="mb-1 grid h-16 w-16 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110"
                  style={{ border: `1px solid ${C.accentLight}`, background: C.bg, color: C.primary }}
                >
                  {ev.icon === "rings" ? <RingsIcon /> : <Heart className="h-7 w-7" strokeWidth={1.3} aria-hidden />}
                </span>
                <h3 style={{ fontFamily: F.marcellus, color: C.primary, fontSize: "clamp(1.05rem,2.7vw,1.35rem)", lineHeight: 1.25, letterSpacing: "0.08em" }}>{ev.title}</h3>
                <div className="tracking-[0.06em]" style={{ fontFamily: F.marcellus, color: C.ink, fontSize: "clamp(0.95rem,2.4vw,1.1rem)" }}>
                  {ev.time}
                </div>
                <span className="my-1.5 h-px w-10" style={{ background: C.accentLight }} aria-hidden="true" />
                <p className="text-[0.96rem]" style={{ color: C.muted }}>
                  {ev.place}
                  <br />
                  {ev.detail}
                </p>
              </Reveal>
            ))}
          </div>
          <SaveTheDate />
        </section>
      </div>

      {/* venue */}
      <div className="relative" style={{ zIndex: 2 }}>
        <section id="venue" className="mx-auto max-w-6xl px-6 py-16 sm:px-7 sm:py-24">
          <SectionTitle eyebrow="How to find us" first="THE" accent="LOCATION" />
          <Reveal className="grid items-stretch gap-5 sm:gap-8 md:grid-cols-[0.85fr_1.15fr]">
            <div className="flex flex-col justify-center">
              <div
                className="lace flex flex-col items-center gap-3 px-5 py-9 text-center sm:flex-row sm:items-start sm:gap-5 sm:text-left"
                style={{ background: C.card }}
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full" style={{ border: `1px solid ${C.accentLight}`, color: C.primary }}>
                  <MapPin className="h-7 w-7" strokeWidth={1.3} aria-hidden />
                </span>
                <div className="flex flex-col gap-1">
                  <span style={{ fontFamily: F.script, color: C.accentSoft, fontSize: "1.5rem", lineHeight: 0.9 }}>Venue</span>
                  <h3 className="uppercase tracking-[0.08em]" style={{ fontFamily: F.marcellus, color: C.primary, fontSize: "1.15rem" }}>
                    {inv.venue.name}
                  </h3>
                  <p className="text-[0.96rem]" style={{ color: C.muted }}>
                    {inv.venue.address}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="relative min-h-[300px] flex-1 overflow-hidden" style={{ borderRadius: 18, border: "1px solid rgba(117, 109, 100, 0.35)", boxShadow: "0 30px 60px -34px rgba(50, 45, 40,0.45)" }}>
                <iframe
                  title={`Map of ${inv.venue.name}`}
                  src={`https://maps.google.com/maps?q=${mapQuery}&z=14&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                  style={{ filter: "grayscale(0.2) saturate(0.9)" }}
                />
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 self-center rounded-full px-7 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
                style={{ fontFamily: F.sans, background: "linear-gradient(135deg,#4A4642,#2B2927)", color: C.cream, boxShadow: "0 14px 26px -14px rgba(28, 26, 25,0.7)" }}
              >
                <MapPin className="h-4 w-4" strokeWidth={1.6} aria-hidden /> Open in Maps
              </a>
            </div>
          </Reveal>
        </section>
      </div>

      <div className="relative" style={{ zIndex: 2 }}>
        <Rsvp guest={guest} />
      </div>

      <div className="relative" style={{ zIndex: 2 }}>
        <Wishes guest={guest} />
      </div>

      {/* footer */}
      <div className="relative" style={{ zIndex: 2 }}>
        <section id="footer" className="mx-auto max-w-6xl px-6 py-12 sm:px-7 sm:py-20">
          <Reveal
            className="relative overflow-hidden px-7 py-14 text-center sm:px-16 sm:py-20"
            style={{
              background:
                "radial-gradient(120% 80% at 50% 0%, rgba(150, 143, 135,0.26) 0%, transparent 55%), radial-gradient(100% 78% at 50% 120%, rgba(117, 109, 100,0.2) 0%, transparent 60%), linear-gradient(165deg,#4A4642 0%,#1C1A19 100%)",
              color: C.cream,
              borderRadius: "clamp(40px,8vw,90px) clamp(40px,8vw,90px) 30px 30px",
              boxShadow: "0 40px 80px -44px rgba(50, 45, 40,0.6)",
              border: "1px solid rgba(225, 220, 213,0.45)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 sm:inset-5"
              style={{ borderRadius: "clamp(30px,7vw,78px) clamp(30px,7vw,78px) 20px 20px", border: "1px solid rgba(225, 220, 213,0.3)" }}
            />
            <div className="relative">
              <div className="text-[0.9rem] uppercase tracking-[0.4em]" style={{ fontFamily: F.sans, opacity: 0.9 }}>
                Save the date
              </div>
              <div className="my-3.5" style={{ fontFamily: F.serif, fontWeight: 500, fontSize: "clamp(2.6rem,10vw,6rem)", lineHeight: 1, letterSpacing: "0.04em" }}>
                {inv.dateShort}
              </div>
              <div className="mb-6" style={{ fontFamily: F.script, color: C.accentLight, fontSize: "clamp(1.7rem,4vw,2.5rem)" }}>
                Sealed with love.
              </div>
              <div style={{ fontFamily: F.deco, fontSize: "2rem", letterSpacing: "0.08em" }}>
                <Monogram />
              </div>
              <div className="mt-1" style={{ fontFamily: F.deco, fontSize: "1.3rem", letterSpacing: "0.06em", color: "rgba(250, 248, 245, 0.92)" }}>
                {inv.bride} &amp; {inv.groom}
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
