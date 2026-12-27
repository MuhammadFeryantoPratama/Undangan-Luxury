"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, MapPin, Phone } from "lucide-react";
import { CountdownTimer } from "./CountdownTimer";
import { Reveal } from "./Reveal";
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

export function WeddingInvitation() {
  const searchParams = useSearchParams();
  const rawGuest = searchParams.get("to");
  const guestName = rawGuest ? rawGuest.replace(/\+/g, " ").trim() : "";

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#261811]">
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

      {/* Centered Mobile-First Invitation Column */}
      <main className="relative z-10 mx-auto min-h-screen w-full max-w-[430px] overflow-x-clip bg-[#f8f4ee] shadow-[0_0_70px_rgba(0,0,0,0.65)]">
        {/* ============================================================
            1. HERO SECTION
        ============================================================ */}
        <section className="relative bg-[#f8f4ee]">
          <div className="relative overflow-hidden pb-2">
            {/* Curved dark brown satin backdrop */}
            <div className="relative h-[430px] w-full overflow-hidden rounded-b-[215px]">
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
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 px-6 pt-12 text-center"
              >
                <p className="font-sans text-[8.5px] font-medium tracking-[0.34em] text-[#ecd7a7]/90 uppercase">
                  The Wedding Of
                </p>
                <h1 className="mt-2 font-script text-[54px] leading-[0.95] text-gold-gradient text-gold-shadow">
                  Tamerlan
                </h1>
                <p className="font-script text-[32px] leading-none text-[#e5c989]">
                  &amp;
                </p>
                <h1 className="font-script text-[54px] leading-[0.95] text-gold-gradient text-gold-shadow">
                  Anastasia
                </h1>
              </motion.div>

              {/* Circular Couple Photo inside curved bottom */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 1,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute bottom-0 left-1/2 z-10 h-[250px] w-[250px] -translate-x-1/2 overflow-hidden rounded-full border-[3px] border-[#e8d2a0]/70 shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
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
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="pointer-events-none relative z-20 mx-auto -mt-[46px] h-[95px] w-[190px]"
            >
              <Image
                src="/images/frame-round-gold.png"
                alt="Gold baroque frame ornament"
                fill
                priority
                sizes="190px"
                className="object-contain"
              />
            </motion.div>
          </div>

          {/* Date Strip */}
          <Reveal className="px-6 pb-8 pt-1 text-center">
            <p className="font-serif text-[32px] font-medium italic tracking-[0.12em] text-[#9b7438]">
              26 / 06 / 2026
            </p>
            {guestName && (
              <div className="mt-4 inline-flex flex-col items-center rounded-2xl border border-[#c8a365]/35 bg-[#f5efe6] px-6 py-2.5">
                <span className="font-sans text-[8.5px] font-medium tracking-[0.26em] text-[#8c6a32] uppercase">
                  Specially Invited
                </span>
                <span className="mt-0.5 font-serif text-[19px] font-semibold text-[#3a281d]">
                  {guestName}
                </span>
              </div>
            )}
          </Reveal>
        </section>

        {/* ============================================================
            2. INTRO, CALENDAR & COUNTDOWN
        ============================================================ */}
        <section className="relative bg-[#f8f4ee] px-3">
          <div className="relative mx-auto overflow-hidden rounded-t-[200px] rounded-b-[42px] pb-16 pt-28 shadow-[0_18px_40px_rgba(42,26,18,0.22)]">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin arch background"
              fill
              sizes="406px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1e120c]/55 via-[#2a1a12]/35 to-[#1e120c]/75" />

            {/* Pearl swag + gold chain + tassel at top of arch */}
            <div className="pointer-events-none absolute -top-2 left-1/2 z-10 h-[120px] w-[112%] -translate-x-1/2">
              <Image
                src="/images/gold-chain-thin.png"
                alt=""
                fill
                sizes="460px"
                className="object-contain opacity-85"
              />
            </div>
            <div className="pointer-events-none absolute top-1 left-1/2 z-10 h-[110px] w-[108%] -translate-x-1/2">
              <Image
                src="/images/pearl-swag.png"
                alt="Pearl swag decoration"
                fill
                sizes="440px"
                className="object-contain"
              />
            </div>
            <div className="pointer-events-none absolute top-0 left-1/2 z-10 h-[92px] w-[60px] -translate-x-1/2">
              <Image
                src="/images/gold-tassel.png"
                alt="Gold tassel"
                fill
                sizes="60px"
                className="object-contain"
              />
            </div>

            {/* Welcome Text */}
            <Reveal className="relative z-10 px-7 text-center">
              <h2 className="font-script text-[46px] leading-tight text-gold-gradient text-gold-shadow">
                {guestName ? `Dear ${guestName}!` : "Dear Guests!"}
              </h2>
              <p className="mx-auto mt-4 max-w-[290px] font-serif text-[13.5px] leading-[1.7] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                We would be deeply honored to share the most important day of
                our lives — the beginning of our forever together!
              </p>
            </Reveal>

            {/* Date & June 2026 Calendar */}
            <Reveal delay={0.1} className="relative z-10 mt-10 px-6 text-center">
              <p className="font-serif text-[26px] font-light italic tracking-[0.14em] text-[#e7cf9a]">
                26 / 06 / 2026
              </p>

              <div className="relative mt-3">
                <p className="pointer-events-none select-none font-script text-[54px] leading-none text-[#e5c989]/25">
                  June
                </p>

                <div className="-mt-6 grid grid-cols-7 gap-y-2.5 text-center">
                  {WEEK_DAYS.map((day) => (
                    <div
                      key={day}
                      className="font-sans text-[8.5px] font-medium tracking-[0.16em] text-[#d9bc82]/85"
                    >
                      {day}
                    </div>
                  ))}

                  {JUNE_2026_DAYS.map((day) => {
                    const isWeddingDay = day === 26;
                    return (
                      <div
                        key={day}
                        className="relative flex h-8 items-center justify-center"
                      >
                        {isWeddingDay && (
                          <Heart
                            className="absolute h-8 w-8 text-[#ecd297] drop-shadow-[0_0_8px_rgba(236,210,151,0.5)]"
                            strokeWidth={1.35}
                          />
                        )}
                        <span
                          className={`relative z-10 font-serif text-[15px] italic tabular-nums ${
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
            </Reveal>
          </div>

          {/* Floral & Gold Ribbon decoration overlapping bottom edge */}
          <div className="pointer-events-none relative z-20 -mt-28 -mb-14 flex items-end justify-between px-0">
            <div className="relative -ml-4 h-[200px] w-[260px]">
              <Image
                src="/images/floral-ribbon.png"
                alt="Floral and gold ribbon decoration"
                fill
                sizes="260px"
                className="object-contain object-left-bottom drop-shadow-[0_12px_20px_rgba(0,0,0,0.22)]"
              />
            </div>
          </div>

          {/* Interactive Countdown Timer */}
          <Reveal className="pt-8">
            <CountdownTimer />
          </Reveal>
        </section>

        {/* ============================================================
            3. VENUE (LOKASI)
        ============================================================ */}
        <section className="relative mt-2 bg-[#f8f4ee]">
          <div className="relative overflow-hidden rounded-b-[42px] pb-10 pt-24 text-center shadow-[0_18px_40px_rgba(42,26,18,0.22)]">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin venue background"
              fill
              sizes="430px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1e120c]/55 via-[#2a1a12]/40 to-[#1e120c]/75" />

            {/* Gold Torn Paper Edge at Top */}
            <div className="pointer-events-none absolute left-0 right-0 -top-2 z-10 h-[145px] w-full">
              <Image
                src="/images/gold-tear-edge.png"
                alt="Gold torn edge accent"
                fill
                sizes="430px"
                className="object-cover object-top"
              />
            </div>

            <Reveal className="relative z-10 px-8 pt-6">
              <h2 className="font-script text-[48px] leading-tight text-gold-gradient text-gold-shadow">
                The Venue
              </h2>
              <p className="mt-4 font-sans text-[10px] font-medium tracking-[0.22em] text-[#ecd7a7] uppercase">
                Grand Conservatory Estate
              </p>
              <p className="mx-auto mt-2 max-w-[260px] font-serif text-[15px] leading-[1.6] tracking-[0.04em] text-[#f5efe6]/90">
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
            </Reveal>

            {/* Chandelier Illustration */}
            <Reveal delay={0.12} className="relative z-10 mx-auto mt-6 h-[240px] w-[220px]">
              <Image
                src="/images/chandelier.png"
                alt="Crystal chandelier illustration"
                fill
                sizes="220px"
                className="object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
              />
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            4. TIMELINE ACARA
        ============================================================ */}
        <section className="relative bg-[#f8f4ee] px-6 py-12">
          <Reveal>
            <div className="relative mx-auto overflow-hidden rounded-[200px] border-[4px] border-[#4a3525] px-6 py-16 shadow-[0_16px_38px_rgba(42,26,18,0.16)]">
              <Image
                src="/images/bg-floral-cream.jpg"
                alt="Cream floral background"
                fill
                sizes="382px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#f8f4ee]/35" />

              <div className="relative z-10 text-center">
                <h2 className="font-script text-[52px] leading-none text-[#4a3525]">
                  Timeline
                </h2>

                {/* Vertical timeline */}
                <div className="relative mx-auto mt-10 flex flex-col items-center gap-10">
                  {/* Center subtle vertical line */}
                  <div className="pointer-events-none absolute top-4 bottom-4 left-1/2 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#b59776]/60 to-transparent" />

                  {TIMELINE_EVENTS.map((event, index) => (
                    <Reveal
                      key={event.time}
                      delay={index * 0.1}
                      className="relative z-10 flex w-full flex-col items-center"
                    >
                      <div className="relative h-[88px] w-[88px] rounded-full bg-[#f8f4ee]/80 p-1">
                        <Image
                          src={event.icon}
                          alt={event.title}
                          fill
                          sizes="88px"
                          className="object-contain"
                        />
                      </div>
                      <span className="mt-2 font-serif text-[22px] font-medium italic tracking-[0.08em] text-[#8c6a32]">
                        {event.time}
                      </span>
                      <h3 className="mt-0.5 font-script text-[36px] leading-tight text-[#4a3525]">
                        {event.title}
                      </h3>
                      <p className="mx-auto mt-2 max-w-[235px] font-sans text-[9px] leading-[1.7] tracking-[0.14em] text-[#6d5442] uppercase">
                        {event.description}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ============================================================
            5. DRESS CODE
        ============================================================ */}
        <section className="relative overflow-hidden bg-[#f8f4ee] px-5 pb-14 pt-8 text-center">
          {/* Flowing gold ribbon decoration at top */}
          <div className="pointer-events-none relative mx-auto -mt-8 -mb-6 h-[115px] w-[115%] -ml-[7.5%]">
            <Image
              src="/images/gold-ribbon.png"
              alt="Gold satin ribbon accent"
              fill
              sizes="460px"
              className="object-cover"
            />
          </div>

          <Reveal className="relative z-10">
            <h2 className="font-script text-[52px] leading-tight text-[#4a3525]">
              Dress Code
            </h2>
            <p className="mx-auto mt-3 max-w-[300px] font-serif text-[13.5px] leading-[1.65] tracking-[0.06em] text-[#5e4636] uppercase">
              We would be delighted if you support the aesthetic of our wedding
              and incorporate these suggested shades into your attire.
            </p>

            {/* 6 Color Swatch Palette inside decorative framed box */}
            <div className="relative mx-auto mt-8 max-w-[350px] rounded-[42px] border border-[#b5a495] bg-[#f5efe6]/70 p-2 shadow-inner">
              <div className="grid grid-cols-3 gap-x-3 gap-y-6 rounded-[36px] border border-[#d6c7b4] bg-[#fbf8f3] px-4 py-7">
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
          </Reveal>
        </section>

        {/* ============================================================
            6. WISHES / HADIAH
        ============================================================ */}
        <section className="relative bg-[#f8f4ee] px-3 pt-6 pb-4">
          {/* Floral ribbon accent overlapping top-left corner */}
          <div className="pointer-events-none relative z-20 -mb-24 -ml-5 h-[175px] w-[260px]">
            <Image
              src="/images/floral-ribbon.png"
              alt="Floral accent"
              fill
              sizes="260px"
              className="object-contain object-left-top drop-shadow-[0_10px_20px_rgba(0,0,0,0.22)]"
            />
          </div>

          <div className="relative overflow-hidden rounded-[42px] px-8 pb-16 pt-28 text-center shadow-[0_18px_40px_rgba(42,26,18,0.25)]">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin wishes background"
              fill
              sizes="406px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1e120c]/60 via-[#2a1a12]/45 to-[#1e120c]/75" />

            <Reveal className="relative z-10">
              <h2 className="font-script text-[52px] leading-tight text-gold-gradient text-gold-shadow">
                Wishes
              </h2>

              <p className="mx-auto mt-5 max-w-[280px] font-serif text-[13.5px] leading-[1.75] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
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

              <p className="mx-auto max-w-[280px] font-serif text-[13.5px] leading-[1.75] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                A lovely compliment to us would be a bottle of wine for our
                family collection instead of cut flowers.
              </p>

              {/* Second Baroque Ornament Divider */}
              <div className="relative mx-auto mt-7 h-[58px] w-[210px]">
                <Image
                  src="/images/ornament-divider.png"
                  alt="Gold ornament divider"
                  fill
                  sizes="210px"
                  className="object-contain"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            7. RSVP (KONFIRMASI KEHADIRAN)
        ============================================================ */}
        <RsvpSection guestName={guestName} />

        {/* ============================================================
            8. CLOSING (PENUTUP)
        ============================================================ */}
        <section className="relative bg-[#f8f4ee] px-3 pt-4">
          <div className="relative overflow-hidden rounded-t-[200px] px-7 pb-14 pt-32 text-center shadow-[0_-12px_36px_rgba(42,26,18,0.2)]">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin closing background"
              fill
              sizes="406px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1e120c]/55 via-[#2a1a12]/40 to-[#1a0f0a]/85" />

            {/* Pearl swag & gold tassel at top */}
            <div className="pointer-events-none absolute top-1 left-1/2 z-10 h-[110px] w-[108%] -translate-x-1/2">
              <Image
                src="/images/pearl-swag.png"
                alt="Pearl swag"
                fill
                sizes="440px"
                className="object-contain"
              />
            </div>
            <div className="pointer-events-none absolute top-0 left-1/2 z-10 h-[88px] w-[58px] -translate-x-1/2">
              <Image
                src="/images/gold-tassel.png"
                alt="Gold tassel"
                fill
                sizes="58px"
                className="object-contain"
              />
            </div>

            <Reveal className="relative z-10">
              <p className="mx-auto max-w-[270px] font-serif text-[13px] leading-[1.7] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                For any questions or assistance, please feel free to contact
                our wedding organizer:
              </p>

              <a
                href="tel:+79831815072"
                className="mt-4 inline-flex items-center gap-2 font-serif text-[18px] tracking-[0.08em] text-[#ecd7a7] transition hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                +7 (983) 181-50-72
              </a>
              <p className="mt-1 font-sans text-[9.5px] font-medium tracking-[0.26em] text-[#d9bc82] uppercase">
                Ksenia — Wedding Organizer
              </p>

              {/* White Floral Gazebo Illustration */}
              <div className="relative mx-auto mt-8 h-[230px] w-[240px]">
                <Image
                  src="/images/gazebo.png"
                  alt="White floral wedding gazebo"
                  fill
                  sizes="240px"
                  className="object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                />
              </div>

              <div className="mt-6">
                <p className="font-script text-[38px] leading-tight text-gold-gradient text-gold-shadow">
                  With love,
                </p>
                <p className="font-script text-[46px] leading-[1.02] text-gold-gradient text-gold-shadow">
                  Tamerlan &amp; Anastasia!
                </p>
              </div>

              <p className="mt-8 font-sans text-[8px] tracking-[0.28em] text-[#d9bc82]/55 uppercase">
                26 · 06 · 2026
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
