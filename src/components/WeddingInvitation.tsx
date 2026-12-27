"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ChevronDown, Copy, Heart, MapPin, Phone } from "lucide-react";
import { CountdownTimer } from "./CountdownTimer";
import { PageSlide } from "./PageSlide";
import { RsvpSection } from "./RsvpSection";

const WEEK_DAYS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
// June 2026 starts on Monday (index 0) and has 30 days
const JUNE_2026_DAYS = Array.from({ length: 30 }, (_, i) => i + 1);

const TIMELINE_EVENTS = [
  {
    time: "15:00",
    title: "Gathering",
    description:
      "Time will fly by with champagne, soft melodies, and warm conversation with dear guests.",
    icon: "/images/timeline-icons/gathering.png",
  },
  {
    time: "16:00",
    title: "Ceremony",
    description:
      "Please keep a handkerchief nearby for a heartfelt moment as we exchange our vows.",
    icon: "/images/timeline-icons/ceremony.png",
  },
  {
    time: "17:00",
    title: "Banquet",
    description:
      "An evening of fine dining, joyful laughter, dancing, and unforgettable celebration.",
    icon: "/images/timeline-icons/banquet.png",
  },
];

const DRESS_CODE_COLORS = [
  { name: "Vanilla", hex: "#F5EFE6", border: true },
  { name: "Umber", hex: "#4A3525", border: false },
  { name: "Silver", hex: "#C0C0C0", border: false },
  { name: "Classic Taupe", hex: "#B5A495", border: false },
  { name: "Soft Dune", hex: "#DFD3C3", border: true },
  { name: "Black", hex: "#1A1A1A", border: false },
];

// 4 Frames = 9 Pages total (Frame 1-3: 2 pages each, Frame 4: 3 pages)
const SLIDES = [
  { id: "page-1", frame: 1, label: "Hero" },
  { id: "page-2", frame: 1, label: "Calendar" },
  { id: "page-3", frame: 2, label: "Venue" },
  { id: "page-4", frame: 2, label: "Timeline" },
  { id: "page-5", frame: 3, label: "Dress Code" },
  { id: "page-6", frame: 3, label: "Wishes" },
  { id: "page-7", frame: 4, label: "Gift Note" },
  { id: "page-8", frame: 4, label: "RSVP" },
  { id: "page-9", frame: 4, label: "Closing" },
];

export function WeddingInvitation() {
  const searchParams = useSearchParams();
  const rawGuest = searchParams.get("to");
  const guestName = rawGuest ? rawGuest.replace(/\+/g, " ").trim() : "";

  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sections = SLIDES.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = SLIDES.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSlide = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText("1234 5678 9012 3456");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const activeSlide = SLIDES[activeIndex];
  const isDarkSlide = [1, 2, 5, 6, 8].includes(activeIndex);

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#261811]">
      {/* Subtle full-screen outer satin background on desktop */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-45"
        style={{
          backgroundImage: "url('/images/bg-satin-brown.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-[#1e120c]/60 via-[#2a1a12]/40 to-[#1a0f0a]/75" />

      {/* Centered Mobile-First Vertical Snap Container (9 Pages / 4 Frames) */}
      <main
        id="invitation-scroll"
        className="relative z-10 mx-auto h-[100dvh] w-full max-w-[430px] snap-y snap-mandatory overflow-y-auto overflow-x-hidden bg-[#f8f4ee] shadow-[0_0_70px_rgba(0,0,0,0.65)]"
      >
        {/* Minimal Fixed Frame/Page Navigation Dots inside the 430px container */}
        <div
          aria-label="Page navigation"
          className="pointer-events-auto fixed right-2 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-2 sm:right-[calc(50%-205px)]"
        >
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => scrollToSlide(slide.id)}
                title={`Frame ${slide.frame} — ${slide.label}`}
                aria-label={`Go to ${slide.label}`}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "h-5 w-1.5 bg-[#c8a365] shadow-[0_0_8px_rgba(200,163,101,0.7)]"
                    : isDarkSlide
                    ? "h-1.5 w-1.5 bg-[#f5efe6]/45 hover:bg-[#ecd7a7]"
                    : "h-1.5 w-1.5 bg-[#4a3525]/30 hover:bg-[#8c6a32]"
                }`}
              />
            );
          })}
          <span
            className={`mt-1 font-sans text-[8px] font-medium tracking-wider transition-colors ${
              isDarkSlide ? "text-[#ecd7a7]/80" : "text-[#6d5442]/80"
            }`}
          >
            {activeIndex + 1}/9
          </span>
        </div>

        {/* ============================================================
            FRAME 1 — PAGE 1/9: HERO SECTION
        ============================================================ */}
        <PageSlide id="page-1" className="bg-[#f8f4ee]" initialVisible>
          <div className="flex h-[100dvh] flex-col justify-between bg-[#f8f4ee]">
            <div className="relative flex-1 overflow-hidden">
              {/* Curved dark brown satin backdrop */}
              <div className="relative h-[74%] min-h-[390px] w-full overflow-hidden rounded-b-[215px]">
                <Image
                  src="/images/bg-satin-brown.jpg"
                  alt="Dark brown satin background"
                  fill
                  priority
                  sizes="430px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#1c100a]/65 via-[#2a1911]/35 to-[#1c100a]/55" />

                {/* Couple Name Calligraphy */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 px-6 pt-10 text-center"
                >
                  <p className="font-sans text-[8.5px] font-medium tracking-[0.34em] text-[#ecd7a7]/90 uppercase">
                    The Wedding Of
                  </p>
                  <h1 className="mt-2 font-script text-[52px] leading-[0.95] text-gold-gradient text-gold-shadow sm:text-[56px]">
                    Tamerlan
                  </h1>
                  <p className="font-script text-[30px] leading-none text-[#e5c989]">
                    &amp;
                  </p>
                  <h1 className="font-script text-[52px] leading-[0.95] text-gold-gradient text-gold-shadow sm:text-[56px]">
                    Anastasia
                  </h1>
                </motion.div>

                {/* Circular Couple Photo inside curved bottom */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.95,
                    delay: 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute bottom-0 left-1/2 z-10 h-[230px] w-[230px] -translate-x-1/2 overflow-hidden rounded-full border-[3px] border-[#e8d2a0]/75 shadow-[0_12px_30px_rgba(0,0,0,0.45)] sm:h-[250px] sm:w-[250px]"
                >
                  <Image
                    src="/images/couple.jpg"
                    alt="Tamerlan and Anastasia"
                    fill
                    priority
                    sizes="250px"
                    className="object-cover object-top"
                  />
                </motion.div>
              </div>

              {/* Baroque gold flourish under circular photo */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="pointer-events-none relative z-20 mx-auto -mt-[42px] h-[88px] w-[180px]"
              >
                <Image
                  src="/images/frame-round-gold.png"
                  alt="Gold baroque frame ornament"
                  fill
                  priority
                  sizes="180px"
                  className="object-contain"
                />
              </motion.div>

              {/* Date & Guest Name */}
              <div className="px-6 pt-1 text-center">
                <p className="font-serif text-[32px] font-medium italic tracking-[0.12em] text-[#9b7438]">
                  26 / 06 / 2026
                </p>
                {guestName && (
                  <div className="mt-2 inline-flex flex-col items-center rounded-2xl border border-[#c8a365]/35 bg-[#f5efe6] px-5 py-1.5">
                    <span className="font-sans text-[8px] font-medium tracking-[0.26em] text-[#8c6a32] uppercase">
                      Specially Invited
                    </span>
                    <span className="font-serif text-[17px] font-semibold text-[#3a281d]">
                      {guestName}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Scroll prompt */}
            <button
              type="button"
              onClick={() => scrollToSlide("page-2")}
              className="flex flex-col items-center pb-4 pt-1 text-[#8c6a32]/85 transition hover:text-[#4a3525] cursor-pointer"
            >
              <span className="font-sans text-[8px] font-medium tracking-[0.26em] uppercase">
                Scroll
              </span>
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
              </motion.div>
            </button>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 1 — PAGE 2/9: INTRO, CALENDAR & COUNTDOWN
        ============================================================ */}
        <PageSlide id="page-2" className="bg-[#f8f4ee] px-3 py-3">
          <div className="flex h-[calc(100dvh-24px)] flex-col justify-between">
            <div className="relative flex flex-1 flex-col justify-center overflow-hidden rounded-t-[200px] rounded-b-[40px] pb-14 pt-20 shadow-[0_18px_40px_rgba(42,26,18,0.22)]">
              <Image
                src="/images/bg-satin-dark.jpg"
                alt="Dark satin arch background"
                fill
                sizes="406px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#1e120c]/55 via-[#2a1a12]/35 to-[#1e120c]/75" />

              {/* Pearl swag + gold chain + tassel at top of arch */}
              <div className="pointer-events-none absolute -top-2 left-1/2 z-10 h-[105px] w-[112%] -translate-x-1/2">
                <Image
                  src="/images/gold-chain-thin.png"
                  alt=""
                  fill
                  sizes="460px"
                  className="object-contain opacity-85"
                />
              </div>
              <div className="pointer-events-none absolute top-0 left-1/2 z-10 h-[98px] w-[108%] -translate-x-1/2">
                <Image
                  src="/images/pearl-swag.png"
                  alt="Pearl swag decoration"
                  fill
                  sizes="440px"
                  className="object-contain"
                />
              </div>
              <div className="pointer-events-none absolute top-0 left-1/2 z-10 h-[78px] w-[52px] -translate-x-1/2">
                <Image
                  src="/images/gold-tassel.png"
                  alt="Gold tassel"
                  fill
                  sizes="52px"
                  className="object-contain"
                />
              </div>

              {/* Welcome Text */}
              <div className="relative z-10 px-6 text-center">
                <h2 className="font-script text-[42px] leading-tight text-gold-gradient text-gold-shadow sm:text-[46px]">
                  {guestName ? `Dear ${guestName}!` : "Dear Guests!"}
                </h2>
                <p className="mx-auto mt-2.5 max-w-[285px] font-serif text-[13px] leading-[1.6] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                  We would be deeply honored to share the most important day of
                  our lives — the beginning of our forever together!
                </p>
              </div>

              {/* Date & June 2026 Calendar */}
              <div className="relative z-10 mt-5 px-5 text-center">
                <p className="font-serif text-[23px] font-light italic tracking-[0.14em] text-[#e7cf9a]">
                  26 / 06 / 2026
                </p>

                <div className="relative mt-1.5">
                  <p className="pointer-events-none select-none font-script text-[46px] leading-none text-[#e5c989]/25">
                    June
                  </p>

                  <div className="-mt-5 grid grid-cols-7 gap-y-1.5 text-center">
                    {WEEK_DAYS.map((day) => (
                      <div
                        key={day}
                        className="font-sans text-[8px] font-medium tracking-[0.16em] text-[#d9bc82]/85"
                      >
                        {day}
                      </div>
                    ))}

                    {JUNE_2026_DAYS.map((day) => {
                      const isWeddingDay = day === 26;
                      return (
                        <div
                          key={day}
                          className="relative flex h-7 items-center justify-center"
                        >
                          {isWeddingDay && (
                            <Heart
                              className="absolute h-7 w-7 text-[#ecd297] drop-shadow-[0_0_8px_rgba(236,210,151,0.5)]"
                              strokeWidth={1.35}
                            />
                          )}
                          <span
                            className={`relative z-10 font-serif text-[14px] italic tabular-nums ${
                              isWeddingDay
                                ? "font-bold text-[#fff7e3]"
                                : "text-[#f5efe6]/90"
                            }`}
                          >
                            {day}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Floral Ribbon overlapping bottom edge */}
            <div className="pointer-events-none relative z-20 -mt-20 -mb-6 flex items-end justify-start">
              <div className="relative -ml-3 h-[115px] w-[170px]">
                <Image
                  src="/images/floral-ribbon.png"
                  alt="Floral and gold ribbon decoration"
                  fill
                  sizes="170px"
                  className="object-contain object-left-bottom drop-shadow-[0_10px_18px_rgba(0,0,0,0.22)]"
                />
              </div>
            </div>

            {/* Interactive Countdown Timer */}
            <div className="relative z-10 -mt-2 pb-1">
              <CountdownTimer />
            </div>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 2 — PAGE 3/9: VENUE (LOKASI)
        ============================================================ */}
        <PageSlide id="page-3" className="bg-[#f8f4ee]">
          <div className="relative flex h-[100dvh] flex-col items-center justify-center overflow-hidden px-6 pb-8 pt-24 text-center">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin venue background"
              fill
              sizes="430px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1e120c]/55 via-[#2a1a12]/40 to-[#1e120c]/80" />

            {/* Gold Torn Paper Edge at Top */}
            <div className="pointer-events-none absolute left-0 right-0 -top-2 z-10 h-[140px] w-full">
              <Image
                src="/images/gold-tear-edge.png"
                alt="Gold torn edge accent"
                fill
                sizes="430px"
                className="object-cover object-top"
              />
            </div>

            <div className="relative z-10 mt-4">
              <p className="font-sans text-[8.5px] font-medium tracking-[0.28em] text-[#d9bc82]/85 uppercase">
                Location
              </p>
              <h2 className="mt-1 font-script text-[52px] leading-tight text-gold-gradient text-gold-shadow">
                The Venue
              </h2>
              <p className="mt-4 font-sans text-[10.5px] font-medium tracking-[0.22em] text-[#ecd7a7] uppercase">
                Grand Conservatory Estate
              </p>
              <p className="mx-auto mt-2 max-w-[260px] font-serif text-[16px] leading-[1.6] tracking-[0.04em] text-[#f5efe6]/90">
                189 Lesnaya Street, Pine Pavilion
                <br />
                Krasnoyarsk
              </p>

              <motion.a
                href="https://maps.google.com/?q=189+Lesnaya+Street+Krasnoyarsk"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f5efe6] px-10 py-2.5 font-sans text-[10.5px] font-semibold tracking-[0.24em] text-[#4a3525] uppercase shadow-[0_6px_18px_rgba(0,0,0,0.28)] transition-colors hover:bg-[#ecd7a7]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#8c6a32]" />
                Open Map
              </motion.a>
            </div>

            {/* Chandelier Illustration */}
            <div className="relative z-10 mx-auto mt-6 h-[240px] w-[220px] sm:h-[260px] sm:w-[235px]">
              <Image
                src="/images/chandelier.png"
                alt="Crystal chandelier illustration"
                fill
                sizes="235px"
                className="object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 2 — PAGE 4/9: TIMELINE ACARA
        ============================================================ */}
        <PageSlide id="page-4" className="bg-[#f8f4ee] px-5 py-6">
          <div className="relative mx-auto flex h-[calc(100dvh-48px)] w-full flex-col justify-center overflow-hidden rounded-[190px] border-[4px] border-[#4a3525] px-6 py-10 shadow-[0_16px_38px_rgba(42,26,18,0.16)]">
            <Image
              src="/images/bg-floral-cream.jpg"
              alt="Cream floral background"
              fill
              sizes="390px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#f8f4ee]/40" />

            <div className="relative z-10 text-center">
              <h2 className="font-script text-[48px] leading-none text-[#4a3525] sm:text-[52px]">
                Timeline
              </h2>

              <div className="relative mx-auto mt-6 flex flex-col items-center gap-5 sm:gap-6">
                {/* Center subtle vertical line */}
                <div className="pointer-events-none absolute top-4 bottom-4 left-1/2 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#b59776]/60 to-transparent" />

                {TIMELINE_EVENTS.map((event) => (
                  <div
                    key={event.time}
                    className="relative z-10 flex w-full flex-col items-center"
                  >
                    <div className="relative h-[68px] w-[68px] rounded-full bg-[#f8f4ee]/85 p-1 sm:h-[78px] sm:w-[78px]">
                      <Image
                        src={event.icon}
                        alt={event.title}
                        fill
                        sizes="78px"
                        className="object-contain"
                      />
                    </div>
                    <span className="mt-1 font-serif text-[20px] font-medium italic tracking-[0.08em] text-[#8c6a32]">
                      {event.time}
                    </span>
                    <h3 className="font-script text-[32px] leading-tight text-[#4a3525] sm:text-[35px]">
                      {event.title}
                    </h3>
                    <p className="mx-auto mt-1 max-w-[235px] font-sans text-[8.5px] leading-[1.6] tracking-[0.14em] text-[#6d5442] uppercase">
                      {event.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 3 — PAGE 5/9: DRESS CODE
        ============================================================ */}
        <PageSlide id="page-5" className="bg-[#f8f4ee]">
          <div className="relative flex h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 py-8 text-center">
            {/* Flowing gold ribbon decoration at top */}
            <div className="pointer-events-none absolute -top-2 left-1/2 h-[145px] w-[118%] -translate-x-1/2">
              <Image
                src="/images/gold-ribbon.png"
                alt="Gold satin ribbon accent"
                fill
                sizes="480px"
                className="object-cover object-center"
              />
            </div>

            <div className="relative z-10 mt-10">
              <h2 className="font-script text-[54px] leading-tight text-[#4a3525]">
                Dress Code
              </h2>
              <p className="mx-auto mt-3 max-w-[300px] font-serif text-[14px] leading-[1.65] tracking-[0.06em] text-[#5e4636] uppercase">
                We would be delighted if you support the aesthetic of our
                wedding and incorporate these suggested shades into your attire.
              </p>

              {/* 6 Color Swatch Palette inside decorative framed box */}
              <div className="relative mx-auto mt-8 max-w-[350px] rounded-[42px] border border-[#b5a495] bg-[#f5efe6]/75 p-2 shadow-inner">
                <div className="grid grid-cols-3 gap-x-3 gap-y-6 rounded-[36px] border border-[#d6c7b4] bg-[#fbf8f3] px-4 py-8">
                  {DRESS_CODE_COLORS.map((color) => (
                    <div
                      key={color.name}
                      className="flex flex-col items-center text-center"
                    >
                      <motion.div
                        whileHover={{ scale: 1.08 }}
                        className={`h-[64px] w-[64px] rounded-full shadow-[0_6px_14px_rgba(42,26,18,0.14)] ${
                          color.border ? "border border-[#d8cbb9]" : ""
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="mt-2.5 font-sans text-[8.5px] font-medium leading-[1.3] tracking-[0.14em] text-[#5e4636] uppercase">
                        {color.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 3 — PAGE 6/9: WISHES
        ============================================================ */}
        <PageSlide id="page-6" className="bg-[#f8f4ee] px-3 py-4">
          <div className="relative flex h-[calc(100dvh-32px)] flex-col items-center justify-center overflow-hidden rounded-[42px] px-8 py-16 text-center shadow-[0_18px_40px_rgba(42,26,18,0.25)]">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin wishes background"
              fill
              sizes="406px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1e120c]/60 via-[#2a1a12]/45 to-[#1e120c]/75" />

            {/* Floral ribbon accent at top-left */}
            <div className="pointer-events-none absolute -top-4 -left-4 z-10 h-[170px] w-[260px]">
              <Image
                src="/images/floral-ribbon.png"
                alt="Floral accent"
                fill
                sizes="260px"
                className="object-contain object-left-top drop-shadow-[0_10px_20px_rgba(0,0,0,0.28)]"
              />
            </div>

            <div className="relative z-10 mt-14">
              <h2 className="font-script text-[54px] leading-tight text-gold-gradient text-gold-shadow">
                Wishes
              </h2>

              <p className="mx-auto mt-6 max-w-[280px] font-serif text-[14.5px] leading-[1.8] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                To keep our hands free for warm embraces, we would be grateful
                for thoughtful gifts in envelopes.
              </p>

              {/* Baroque Ornament Divider */}
              <div className="relative mx-auto my-7 h-[58px] w-[210px]">
                <Image
                  src="/images/ornament-divider.png"
                  alt="Gold ornament divider"
                  fill
                  sizes="210px"
                  className="object-contain"
                />
              </div>

              <p className="mx-auto max-w-[280px] font-serif text-[14.5px] leading-[1.8] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                A lovely compliment to us would be a bottle of wine for our
                family collection instead of cut flowers.
              </p>
            </div>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 4 — PAGE 7/9: WEDDING GIFT / BLESSINGS
        ============================================================ */}
        <PageSlide id="page-7" className="bg-[#f8f4ee] px-3 py-4">
          <div className="relative flex h-[calc(100dvh-32px)] flex-col items-center justify-center overflow-hidden rounded-[42px] px-7 py-14 text-center shadow-[0_18px_40px_rgba(42,26,18,0.25)]">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin gift background"
              fill
              sizes="406px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1e120c]/60 via-[#2a1a12]/45 to-[#1e120c]/75" />

            <div className="pointer-events-none absolute -top-3 -left-3 z-10 h-[155px] w-[240px]">
              <Image
                src="/images/floral-ribbon.png"
                alt="Floral gold ribbon"
                fill
                sizes="240px"
                className="object-contain object-left-top opacity-95"
              />
            </div>

            <div className="relative z-10 mt-10 w-full max-w-[310px]">
              <p className="font-sans text-[8.5px] font-medium tracking-[0.28em] text-[#d9bc82] uppercase">
                Token of Love
              </p>
              <h2 className="mt-1 font-script text-[50px] leading-tight text-gold-gradient text-gold-shadow">
                Wedding Gift
              </h2>
              <p className="mx-auto mt-3 font-serif text-[13.5px] leading-[1.7] tracking-[0.05em] text-[#f5efe6]/85 uppercase">
                Your presence and prayers are our greatest gift. For those who
                wish to send a token of love from afar:
              </p>

              <div className="relative mx-auto my-5 h-[48px] w-[180px]">
                <Image
                  src="/images/ornament-divider.png"
                  alt="Gold ornament divider"
                  fill
                  sizes="180px"
                  className="object-contain"
                />
              </div>

              <div className="rounded-3xl border border-[#c8a365]/40 bg-[#1e120c]/55 px-6 py-5 backdrop-blur-sm">
                <p className="font-sans text-[9px] font-medium tracking-[0.24em] text-[#ecd7a7] uppercase">
                  Private Bank Transfer
                </p>
                <p className="mt-2 font-serif text-[21px] tracking-[0.14em] text-[#fff6e3] tabular-nums">
                  1234 5678 9012 3456
                </p>
                <p className="mt-1 font-sans text-[9px] tracking-[0.18em] text-[#d9bc82]/85 uppercase">
                  Tamerlan &amp; Anastasia
                </p>
                <button
                  type="button"
                  onClick={handleCopyAccount}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#c8a365]/60 bg-[#f5efe6] px-6 py-2 font-sans text-[9.5px] font-semibold tracking-[0.2em] text-[#4a3525] uppercase transition hover:bg-[#ecd7a7] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#8c6a32]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#8c6a32]" />
                      Copy Number
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 4 — PAGE 8/9: RSVP (KONFIRMASI KEHADIRAN)
        ============================================================ */}
        <PageSlide id="page-8" className="bg-[#f8f4ee]">
          <RsvpSection guestName={guestName} />
        </PageSlide>

        {/* ============================================================
            FRAME 4 — PAGE 9/9: CLOSING (PENUTUP)
        ============================================================ */}
        <PageSlide id="page-9" className="bg-[#f8f4ee] px-3 pt-3">
          <div className="relative flex h-[calc(100dvh-12px)] flex-col items-center justify-center overflow-hidden rounded-t-[200px] px-7 pb-10 pt-24 text-center shadow-[0_-12px_36px_rgba(42,26,18,0.2)]">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin closing background"
              fill
              sizes="406px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1e120c]/55 via-[#2a1a12]/40 to-[#1a0f0a]/85" />

            {/* Pearl swag & gold tassel at top */}
            <div className="pointer-events-none absolute top-1 left-1/2 z-10 h-[105px] w-[108%] -translate-x-1/2">
              <Image
                src="/images/pearl-swag.png"
                alt="Pearl swag"
                fill
                sizes="440px"
                className="object-contain"
              />
            </div>
            <div className="pointer-events-none absolute top-0 left-1/2 z-10 h-[82px] w-[54px] -translate-x-1/2">
              <Image
                src="/images/gold-tassel.png"
                alt="Gold tassel"
                fill
                sizes="54px"
                className="object-contain"
              />
            </div>

            <div className="relative z-10">
              <p className="mx-auto max-w-[270px] font-serif text-[13px] leading-[1.7] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                For any questions or assistance, please feel free to contact
                our wedding organizer:
              </p>

              <a
                href="tel:+79831815072"
                className="mt-3 inline-flex items-center gap-2 font-serif text-[18px] tracking-[0.08em] text-[#ecd7a7] transition hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                +7 (983) 181-50-72
              </a>
              <p className="mt-1 font-sans text-[9.5px] font-medium tracking-[0.26em] text-[#d9bc82] uppercase">
                Ksenia — Wedding Organizer
              </p>

              {/* White Floral Gazebo Illustration */}
              <div className="relative mx-auto mt-6 h-[215px] w-[225px] sm:h-[230px] sm:w-[240px]">
                <Image
                  src="/images/gazebo.png"
                  alt="White floral wedding gazebo"
                  fill
                  sizes="240px"
                  className="object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                />
              </div>

              <div className="mt-4">
                <p className="font-script text-[36px] leading-tight text-gold-gradient text-gold-shadow">
                  With love,
                </p>
                <p className="font-script text-[44px] leading-[1.02] text-gold-gradient text-gold-shadow">
                  Tamerlan &amp; Anastasia!
                </p>
              </div>

              <p className="mt-5 font-sans text-[8px] tracking-[0.28em] text-[#d9bc82]/60 uppercase">
                Frame {activeSlide.frame} · 26 · 06 · 2026
              </p>
            </div>
          </div>
        </PageSlide>
      </main>
    </div>
  );
}
