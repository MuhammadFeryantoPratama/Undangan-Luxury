"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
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
      "TIME WILL FLY BY WITH CHAMPAGNE AND WARM CONVERSATION WITH OTHER GUESTS",
    icon: "/images/timeline-icons/gathering.png",
  },
  {
    time: "16:00",
    title: "Ceremony",
    description:
      "JUST IN CASE, PREPARE A HANDKERCHIEF FOR A TOUCHING MOMENT",
    icon: "/images/timeline-icons/ceremony.png",
  },
  {
    time: "17:00",
    title: "Banquet",
    description:
      "THERE WILL BE LOTS OF DANCING, JOY, AND OF COURSE, TOASTS",
    icon: "/images/timeline-icons/banquet.png",
  },
];

const DRESS_CODE_COLORS = [
  {
    name: "VANILLA",
    background: "#F5EFE6",
    border: true,
  },
  {
    name: "UMBER",
    background: "#3D322C",
    border: false,
  },
  {
    name: "SILVER",
    background:
      "linear-gradient(135deg, #d9dce0 0%, #aeb3ba 50%, #e4e6e9 100%)",
    border: false,
  },
  {
    name: "CLASSIC TAUPE",
    background: "#CFC5B6",
    border: false,
  },
  {
    name: "SOFT DUNE",
    background: "#EAE1D3",
    border: true,
  },
  {
    name: "BLACK",
    background: "#1A1A1A",
    border: false,
  },
];

export function WeddingInvitation() {
  const searchParams = useSearchParams();
  const rawGuest = searchParams.get("to");
  const guestName = rawGuest ? rawGuest.replace(/\+/g, " ").trim() : "";

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#261811]">
      {/* Outer dark satin brown background on desktop */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-65"
        style={{
          backgroundImage: "url('/images/bg-satin-brown.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-[#1c100a]/45 via-[#2a1a12]/25 to-[#1a0f0a]/55" />

      {/* Centered Mobile-First Vertical Column (max-width 430px) */}
      <main
        id="invitation-scroll"
        className="relative z-10 mx-auto h-[100dvh] w-full max-w-[430px] snap-y snap-mandatory overflow-y-auto overflow-x-hidden bg-[#faf7f2] shadow-[0_0_70px_rgba(0,0,0,0.65)]"
      >
        {/* ============================================================
            FRAME 1 — PAGE 1/9: HERO
            Exact match: Full-bleed forest couple photo with curved bottom,
            gold script names overlaid directly on top canopy,
            gold baroque flourish right under bottom curve, date below.
        ============================================================ */}
        <PageSlide id="page-1" className="bg-[#faf7f2]" initialVisible>
          <div className="relative flex h-[100dvh] w-full flex-col bg-[#faf7f2]">
            {/* Full-bleed couple photo with curved bottom edge */}
            <div className="relative h-[70%] w-full overflow-hidden rounded-b-[230px]">
              <Image
                src="/images/couple.jpg"
                alt="Tamerlan and Anastasia"
                fill
                priority
                sizes="430px"
                className="object-cover object-center"
              />
              {/* Soft dark vignette at top for gold calligraphy legibility */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[48%] bg-gradient-to-b from-[#18120c]/75 via-[#18120c]/30 to-transparent" />

              {/* Gold Calligraphy Name directly over forest */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 px-4 pt-9 text-center"
              >
                <h1 className="font-script text-[62px] leading-[0.88] text-gold-gradient drop-shadow-[0_3px_10px_rgba(0,0,0,0.65)] sm:text-[66px]">
                  Tamerlan
                </h1>
                <p className="font-script text-[38px] leading-[0.85] text-[#ebd29a] drop-shadow-[0_3px_10px_rgba(0,0,0,0.65)]">
                  &amp;
                </p>
                <h1 className="font-script text-[62px] leading-[0.88] text-gold-gradient drop-shadow-[0_3px_10px_rgba(0,0,0,0.65)] sm:text-[66px]">
                  Anastasia
                </h1>
              </motion.div>
            </div>

            {/* Baroque Gold Flourish hanging right on the curved bottom edge (native 1:1) */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="pointer-events-none relative z-20 mx-auto -mt-[84px] aspect-square w-[180px] shrink-0"
            >
              <Image
                src="/images/frame-round-gold.png"
                alt="Gold baroque flourish"
                fill
                priority
                sizes="180px"
                className="object-contain"
              />
            </motion.div>

            {/* Clean ivory bottom strip with italic gold date */}
            <div className="flex flex-1 flex-col items-center justify-center pb-8 pt-2 text-center">
              <p className="font-serif text-[34px] font-medium italic tracking-[0.12em] text-[#9b7438] drop-shadow-[0_3px_8px_rgba(155,116,56,0.28)] sm:text-[38px]">
                26 / 06 / 2026
              </p>
              {guestName && (
                <p className="mt-2 font-serif text-[17px] italic tracking-[0.06em] text-[#5e4636]">
                  Dear {guestName}
                </p>
              )}
            </div>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 1 — PAGE 2/9: INTRO, CALENDAR & COUNTDOWN
            Exact match: Arch dark satin card with pearl swag & tassel,
            June 2026 calendar layered over big script "June",
            floral + gold ribbon overlapping bottom, clean countdown below.
        ============================================================ */}
        <PageSlide id="page-2" className="bg-[#faf7f2] px-1 pt-2 pb-1">
          <div className="relative flex h-[calc(100dvh-12px)] w-full flex-col justify-between">
            <div className="relative flex flex-1 flex-col justify-start overflow-hidden rounded-t-[215px] rounded-b-[46px] pb-24 pt-[72px]">
              <Image
                src="/images/bg-satin-dark.jpg"
                alt="Dark satin background"
                fill
                sizes="422px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#1a0f0a]/20" />

              {/* Layered gold chain, pearl swag & central gold tassel (exact native ratios) */}
              <div className="pointer-events-none absolute -top-5 left-1/2 z-10 w-[102%] aspect-[16/9] -translate-x-1/2">
                <Image
                  src="/images/gold-chain-thin.png"
                  alt=""
                  fill
                  sizes="440px"
                  className="object-contain object-top opacity-90"
                />
              </div>
              <div className="pointer-events-none absolute -top-1 left-1/2 z-10 w-[98%] aspect-[16/9] -translate-x-1/2">
                <Image
                  src="/images/pearl-swag.png"
                  alt="Pearl swag"
                  fill
                  sizes="420px"
                  className="object-contain object-top"
                />
              </div>
              <div className="pointer-events-none absolute top-0 left-1/2 z-10 w-[40px] aspect-[3/4] -translate-x-1/2">
                <Image
                  src="/images/gold-tassel.png"
                  alt="Gold tassel"
                  fill
                  sizes="40px"
                  className="object-contain object-top"
                />
              </div>

              {/* Greeting */}
              <div className="relative z-10 px-8 text-center">
                <h2 className="font-script text-[46px] leading-tight text-gold-gradient drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                  {guestName ? `Dear ${guestName}!` : "Dear Guests!"}
                </h2>
                <p className="mx-auto mt-2 max-w-[265px] font-serif text-[11.5px] leading-[1.5] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                  We will be happy to share with you the most important day for
                  us — the day our family is born!
                </p>
              </div>

              {/* Date + June 2026 Calendar over big script "June" */}
              <div className="relative z-10 mt-4 px-5 text-center">
                <p className="font-serif text-[26px] font-light italic tracking-[0.12em] text-[#ecd7a7]">
                  26/06/2026
                </p>

                <div className="relative mt-1.5">
                  {/* Large background script month name */}
                  <p className="pointer-events-none absolute inset-x-0 -top-2 select-none font-script text-[82px] leading-none text-[#e5c989]/25">
                    June
                  </p>

                  <div className="relative z-10 grid grid-cols-7 gap-y-1.5 pt-3 text-center">
                    {WEEK_DAYS.map((day) => (
                      <div
                        key={day}
                        className="font-sans text-[8px] font-medium tracking-[0.14em] text-[#f5efe6]/85"
                      >
                        {day}
                      </div>
                    ))}

                    {JUNE_2026_DAYS.map((day) => {
                      const isWeddingDay = day === 26;
                      return (
                        <div
                          key={day}
                          className="relative flex h-6.5 items-center justify-center"
                        >
                          {isWeddingDay && (
                            <Heart
                              className="absolute h-7 w-7 text-[#ecd7a7]"
                              strokeWidth={1.3}
                            />
                          )}
                          <span
                            className={`relative z-10 font-serif text-[14.5px] italic tabular-nums ${
                              isWeddingDay
                                ? "font-bold text-white"
                                : "text-[#f5efe6]/95"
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

              {/* Floral & gold ribbon tucked neatly at bottom edge (never covers calendar) */}
              <div className="pointer-events-none absolute -bottom-2 -left-1 z-[5] aspect-square w-[250px]">
                <Image
                  src="/images/floral-ribbon.png"
                  alt="White roses and gold satin ribbon"
                  fill
                  sizes="250px"
                  className="object-contain object-left-bottom"
                />
              </div>
            </div>

            {/* Countdown Timer on clean ivory background */}
            <div className="relative z-10">
              <CountdownTimer />
            </div>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 2 — PAGE 3/9: VENUE
            Exact match: Full-width dark satin panel with rounded bottom,
            gold & cream torn edge full-width across top,
            script title, uppercase address, plain cream pill "OPEN MAP",
            and large crystal chandelier centered below.
        ============================================================ */}
        <PageSlide id="page-3" className="bg-[#faf7f2] pb-6">
          <div className="relative flex h-[calc(100dvh-24px)] w-full flex-col items-center justify-start overflow-hidden rounded-b-[46px] text-center">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin background"
              fill
              sizes="430px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#1a0f0a]/15" />

            {/* Liquid Gold & Cream Tear Edge across top (exact native 16:9 ratio) */}
            <div className="pointer-events-none relative z-10 -mt-1 w-full aspect-[16/9] shrink-0">
              <Image
                src="/images/gold-tear-edge.png"
                alt="Gold torn paint edge"
                fill
                sizes="430px"
                className="object-contain object-top"
              />
            </div>

            <div className="relative z-10 -mt-16 px-6">
              <h2 className="font-script text-[52px] leading-tight text-gold-gradient drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                The Venue
              </h2>
              <p className="mt-4 font-serif text-[13px] leading-[1.55] tracking-[0.08em] text-[#f5efe6]/90 uppercase">
                Krasnoyarsk
                <br />
                Event House &ldquo;Pines&rdquo;
                <br />
                189 Lesnaya Street
              </p>

              <a
                href="https://maps.google.com/?q=189+Lesnaya+Street+Krasnoyarsk"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block rounded-full bg-[#f6efe6] px-16 py-2.5 font-serif text-[16px] font-medium tracking-[0.16em] text-[#9b7438] uppercase shadow-[0_6px_18px_rgba(0,0,0,0.25)] transition hover:bg-white"
              >
                Open Map
              </a>
            </div>

            {/* Crystal Chandelier (exact native 3:4 ratio) */}
            <div className="relative z-10 mt-3 w-[235px] aspect-[3/4] shrink-0">
              <Image
                src="/images/chandelier.png"
                alt="Crystal chandelier"
                fill
                sizes="235px"
                className="object-contain object-top drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 2 — PAGE 4/9: TIMELINE
            Exact match: Ivory background, thick chocolate-brown bordered
            tall capsule arch card filled with cream floral art.
        ============================================================ */}
        <PageSlide id="page-4" className="bg-[#faf7f2] px-6 py-5">
          <div className="relative mx-auto flex h-[calc(100dvh-40px)] w-full max-w-[355px] flex-col justify-center overflow-hidden rounded-[180px] border-[10px] border-[#4a3525] px-6 py-10 text-center">
            <Image
              src="/images/bg-floral-cream.jpg"
              alt="Cream floral background"
              fill
              sizes="355px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#faf7f2]/25" />

            <div className="relative z-10">
              <h2 className="font-script text-[52px] leading-none text-[#7c5d3a]">
                Timeline
              </h2>

              <div className="mt-6 flex flex-col items-center gap-6">
                {TIMELINE_EVENTS.map((event) => (
                  <div
                    key={event.time}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="relative h-[78px] w-[78px]">
                      <Image
                        src={event.icon}
                        alt={event.title}
                        fill
                        sizes="78px"
                        className="object-contain"
                      />
                    </div>
                    <span className="mt-1 font-serif text-[20px] font-medium tracking-[0.06em] text-[#8c6a32]">
                      {event.time}
                    </span>
                    <h3 className="font-script text-[36px] leading-none text-[#7c5d3a]">
                      {event.title}
                    </h3>
                    <p className="mx-auto mt-1.5 max-w-[215px] font-serif text-[10px] leading-[1.45] tracking-[0.06em] text-[#6d5442] uppercase">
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
            Exact match: Flowing gold ribbon across top & right edge,
            clean ivory backdrop, framed double-outline palette panel
            holding 6 color circles.
        ============================================================ */}
        <PageSlide id="page-5" className="bg-[#faf7f2]">
          <div className="relative flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 text-center">
            {/* Flowing gold satin ribbon spanning edge-to-edge across top & right */}
            <div className="pointer-events-none absolute -top-3 -left-[4%] w-[108%] aspect-[16/9]">
              <Image
                src="/images/gold-ribbon.png"
                alt="Gold satin ribbon"
                fill
                sizes="470px"
                className="object-contain object-top"
              />
            </div>

            <div className="relative z-10 mt-24 w-full max-w-[385px]">
              <h2 className="font-script text-[54px] leading-tight text-[#4a3525]">
                Dress Code
              </h2>
              <p className="mx-auto mt-3 max-w-[290px] font-serif text-[12px] leading-[1.55] tracking-[0.06em] text-[#4a3525] uppercase">
                We will be pleased if you support the style of our wedding and
                use the suggested colors in your outfits.
              </p>

              {/* Double-outlined taupe rounded palette frame */}
              <div className="mx-auto mt-10 rounded-[44px] border border-[#9e8f7f] bg-[#eae3d9] p-2.5 shadow-[0_6px_20px_rgba(42,26,18,0.08)]">
                <div className="grid grid-cols-3 gap-x-2 gap-y-7 rounded-[36px] border border-[#b5a495]/60 bg-[#f6f1ea] px-4 py-8">
                  {DRESS_CODE_COLORS.map((color) => (
                    <div
                      key={color.name}
                      className="flex flex-col items-center text-center"
                    >
                      <div
                        className={`h-[72px] w-[72px] rounded-full shadow-[0_4px_10px_rgba(42,26,18,0.12)] sm:h-[78px] sm:w-[78px] ${
                          color.border ? "border border-[#d8cbb9]" : ""
                        }`}
                        style={{ background: color.background }}
                      />
                      <span className="mt-2.5 font-serif text-[10px] leading-[1.25] tracking-[0.08em] text-[#4a3525] uppercase">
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
            Exact match: Rounded dark satin card with large floral & gold
            ribbon across top corner, gold script title, two paragraphs
            separated by baroque gold ornament dividers.
        ============================================================ */}
        <PageSlide id="page-6" className="bg-[#faf7f2] px-2 py-6">
          <div className="relative flex h-[calc(100dvh-48px)] w-full flex-col items-center justify-center overflow-hidden rounded-[44px] px-8 py-12 text-center">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin background"
              fill
              sizes="414px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#1a0f0a]/15" />

            {/* Floral & gold ribbon flipped vertically so roses sit top-left and ribbon drapes down right */}
            <div className="pointer-events-none absolute -top-5 -left-3 z-10 aspect-square w-[310px]">
              <Image
                src="/images/floral-ribbon.png"
                alt="Floral gold ribbon"
                fill
                sizes="310px"
                className="origin-center -scale-y-100 object-contain object-left-bottom"
              />
            </div>

            <div className="relative z-10 mt-24">
              <h2 className="font-script text-[52px] leading-tight text-gold-gradient drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                Wishes
              </h2>

              <p className="mx-auto mt-4 max-w-[270px] font-serif text-[13px] leading-[1.6] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                So that our hands are free for hugs, we will be happy with light
                gifts in envelopes
              </p>

              <div className="relative mx-auto my-1 aspect-[16/9] w-[215px]">
                <Image
                  src="/images/ornament-divider.png"
                  alt="Gold ornament divider"
                  fill
                  sizes="215px"
                  className="object-contain"
                />
              </div>

              <p className="mx-auto max-w-[270px] font-serif text-[13px] leading-[1.6] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                A pleasant compliment for us will be if, instead of flowers, you
                decide to gift a bottle of wine for our family collection
              </p>

              <div className="relative mx-auto mt-1 aspect-[16/9] w-[215px]">
                <Image
                  src="/images/ornament-divider.png"
                  alt="Gold ornament divider"
                  fill
                  sizes="215px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 4 — PAGE 7/9: WISHES (Top card of Strip 4)
            Exact match to Strip 4 top panel in reference image.
        ============================================================ */}
        <PageSlide id="page-7" className="bg-[#faf7f2] px-2 py-6">
          <div className="relative flex h-[calc(100dvh-48px)] w-full flex-col items-center justify-center overflow-hidden rounded-[44px] px-8 py-12 text-center">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin background"
              fill
              sizes="414px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#1a0f0a]/15" />

            <div className="pointer-events-none absolute -top-5 -left-3 z-10 aspect-square w-[310px]">
              <Image
                src="/images/floral-ribbon.png"
                alt="Floral gold ribbon"
                fill
                sizes="310px"
                className="origin-center -scale-y-100 object-contain object-left-bottom"
              />
            </div>

            <div className="relative z-10 mt-24">
              <h2 className="font-script text-[54px] leading-tight text-gold-gradient drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                Wishes
              </h2>

              <p className="mx-auto mt-5 max-w-[270px] font-serif text-[13px] leading-[1.6] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                So that our hands are free for hugs, we will be happy with light
                gifts in envelopes
              </p>

              <div className="relative mx-auto my-2 aspect-[16/9] w-[225px]">
                <Image
                  src="/images/ornament-divider.png"
                  alt="Gold ornament divider"
                  fill
                  sizes="225px"
                  className="object-contain"
                />
              </div>

              <p className="mx-auto max-w-[270px] font-serif text-[13px] leading-[1.6] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                A pleasant compliment for us will be if, instead of flowers, you
                decide to gift a bottle of wine for our family collection
              </p>
            </div>
          </div>
        </PageSlide>

        {/* ============================================================
            FRAME 4 — PAGE 8/9: RSVP
            Exact match: Gold oval frame + overlapping wax-seal envelope.
        ============================================================ */}
        <PageSlide id="page-8" className="bg-[#faf7f2]">
          <RsvpSection guestName={guestName} />
        </PageSlide>

        {/* ============================================================
            FRAME 4 — PAGE 9/9: CLOSING
            Exact match: Tall arched dark satin card, pearl swag & tassel,
            WO contact text (no icons), white floral gazebo, gold script
            "With love, Tamerlan & Anastasia!" at bottom.
        ============================================================ */}
        <PageSlide id="page-9" className="bg-[#faf7f2] px-1 pt-4">
          <div className="relative flex h-[calc(100dvh-16px)] w-full flex-col items-center justify-between overflow-hidden rounded-t-[215px] px-6 pb-8 pt-28 text-center">
            <Image
              src="/images/bg-satin-dark.jpg"
              alt="Dark satin background"
              fill
              sizes="422px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#1a0f0a]/15" />

            {/* Layered gold chain, pearl swag & central gold tassel (exact native ratios) */}
            <div className="pointer-events-none absolute -top-5 left-1/2 z-10 w-[104%] aspect-[16/9] -translate-x-1/2">
              <Image
                src="/images/gold-chain-thin.png"
                alt=""
                fill
                sizes="440px"
                className="object-contain object-top opacity-90"
              />
            </div>
            <div className="pointer-events-none absolute -top-1 left-1/2 z-10 w-[100%] aspect-[16/9] -translate-x-1/2">
              <Image
                src="/images/pearl-swag.png"
                alt="Pearl swag"
                fill
                sizes="420px"
                className="object-contain object-top"
              />
            </div>
            <div className="pointer-events-none absolute top-0 left-1/2 z-10 w-[44px] aspect-[3/4] -translate-x-1/2">
              <Image
                src="/images/gold-tassel.png"
                alt="Gold tassel"
                fill
                sizes="44px"
                className="object-contain object-top"
              />
            </div>

            <div className="relative z-10">
              <p className="mx-auto max-w-[270px] font-serif text-[12px] leading-[1.6] tracking-[0.06em] text-[#f5efe6]/90 uppercase">
                For all questions you may contact our wedding organizer:
              </p>
              <a
                href="tel:+79831815072"
                className="mt-3 block font-serif text-[14px] tracking-[0.08em] text-[#f5efe6] transition hover:text-[#ecd7a7]"
              >
                +7 (983) 181-50-72
              </a>
              <p className="mt-0.5 font-serif text-[12px] tracking-[0.14em] text-[#f5efe6]/90 uppercase">
                Ksenia
              </p>
            </div>

            {/* White Floral Gazebo (exact native 1:1 ratio) */}
            <div className="relative z-10 my-2 w-[235px] aspect-square shrink-0">
              <Image
                src="/images/gazebo.png"
                alt="White floral wedding gazebo"
                fill
                sizes="235px"
                className="object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.4)]"
              />
            </div>

            <div className="relative z-10">
              <p className="font-script text-[44px] leading-[0.95] text-[#f0cfa0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                With love,
              </p>
              <p className="font-script text-[46px] leading-[0.95] text-[#f0cfa0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                Tamerlan &amp; Anastasia!
              </p>
            </div>
          </div>
        </PageSlide>
      </main>
    </div>
  );
}
