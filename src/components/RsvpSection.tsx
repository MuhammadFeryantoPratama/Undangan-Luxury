"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { Reveal } from "./Reveal";

interface RsvpSectionProps {
  guestName?: string;
}

export function RsvpSection({ guestName = "" }: RsvpSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState(guestName);
  const [attendance, setAttendance] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (guestName) {
      setName(guestName);
    }
  }, [guestName]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <section
      id="rsvp"
      className="relative bg-[#f8f4ee] px-4 py-14 text-center"
    >
      <Reveal className="relative mx-auto flex w-full max-w-[360px] flex-col items-center">
        {/* Oval Gold Frame */}
        <div className="relative flex w-full aspect-[3/4] max-w-[340px] flex-col items-center justify-center">
          <Image
            src="/images/frame-oval-gold.png"
            alt="Gold oval frame"
            fill
            sizes="340px"
            className="pointer-events-none select-none object-contain"
          />

          <div className="relative z-10 flex flex-col items-center px-10 pb-20 pt-4 sm:px-12 sm:pb-20 sm:pt-6">
            <h2 className="font-script text-[46px] leading-none text-[#4a3525] sm:text-[52px]">
              RSVP
            </h2>
            <p className="mt-3 font-serif text-[12.5px] leading-[1.55] tracking-[0.04em] text-[#4a3525] uppercase sm:mt-4 sm:text-[13.5px]">
              We would be honored to celebrate our special day with you.
            </p>
            <p className="mt-2.5 font-serif text-[11.5px] leading-[1.55] tracking-[0.04em] text-[#6d5442] uppercase sm:mt-3 sm:text-[12.5px]">
              Please confirm your attendance by filling out the form below.
            </p>
            <p className="mt-2.5 font-sans text-[8.5px] font-medium tracking-[0.16em] text-[#8c6a32] uppercase sm:mt-3 sm:text-[9.5px]">
              Kindly reply by June 1, 2026
            </p>
          </div>

          {/* Envelope trigger button overlapping bottom of frame */}
          <motion.button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setIsOpen(true);
            }}
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Open RSVP form"
            className="group absolute -bottom-10 z-20 flex flex-col items-center focus:outline-none cursor-pointer"
          >
            <div className="relative h-[165px] w-[195px] drop-shadow-[0_14px_22px_rgba(42,26,18,0.28)] transition-transform duration-300">
              <Image
                src="/images/envelope-seal.png"
                alt="Open RSVP envelope"
                fill
                sizes="195px"
                className="object-contain"
              />
            </div>
            <span className="-mt-2 inline-flex items-center rounded-full border border-[#c8a365]/60 bg-[#f5efe6] px-5 py-1.5 font-sans text-[9.5px] font-medium tracking-[0.22em] text-[#4a3525] uppercase shadow-sm transition-colors group-hover:bg-[#4a3525] group-hover:text-[#f5efe6]">
              Tap to Open
            </span>
          </motion.button>
        </div>

        {/* Extra spacer for overlapping envelope */}
        <div className="h-14" />
      </Reveal>

      {/* RSVP Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a0f0a]/75 p-4 backdrop-blur-sm"
            onClick={handleClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[390px] overflow-hidden rounded-[28px] border border-[#c8a365]/50 bg-[#f8f4ee] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            >
              {/* Decorative top header */}
              <div className="relative bg-[#2a1a12] px-6 py-6 text-center">
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close RSVP modal"
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#c8a365]/40 text-[#f0d79c] transition hover:bg-[#c8a365]/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
                <p className="font-sans text-[9px] font-medium tracking-[0.28em] text-[#d9bc82] uppercase">
                  Confirmation of Attendance
                </p>
                <h3 className="mt-1 font-script text-[42px] leading-none text-gold-gradient">
                  RSVP
                </h3>
              </div>

              <div className="px-6 py-6 text-left">
                {submitted ? (
                  <div className="flex flex-col items-center py-6 text-center">
                    <CheckCircle2 className="h-12 w-12 text-[#8c6a32]" strokeWidth={1.5} />
                    <h4 className="mt-4 font-script text-[38px] leading-none text-[#4a3525]">
                      Thank You!
                    </h4>
                    <p className="mt-3 font-serif text-[16px] leading-relaxed text-[#5e4636]">
                      Dear <span className="font-semibold text-[#3a281d]">{name}</span>,{" "}
                      {attendance === "yes"
                        ? `we are delighted that you will join us (${guests} ${
                            Number(guests) === 1 ? "guest" : "guests"
                          }). We can’t wait to celebrate together!`
                        : "we are sorry you won’t be able to make it, and we truly appreciate your warm wishes."}
                    </p>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-6 rounded-full bg-[#4a3525] px-8 py-2.5 font-sans text-[10px] font-medium tracking-[0.22em] text-[#f5efe6] uppercase transition hover:bg-[#2a1a12] cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="rsvp-name"
                        className="mb-1.5 block font-sans text-[9.5px] font-semibold tracking-[0.2em] text-[#6d5442] uppercase"
                      >
                        Full Name
                      </label>
                      <input
                        id="rsvp-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#d6c7b4] bg-white px-4 py-2.5 font-serif text-[16px] text-[#3a281d] outline-none transition placeholder:text-[#b5a495] focus:border-[#c8a365]"
                      />
                    </div>

                    <div>
                      <span className="mb-1.5 block font-sans text-[9.5px] font-semibold tracking-[0.2em] text-[#6d5442] uppercase">
                        Will you attend?
                      </span>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setAttendance("yes")}
                          className={`rounded-xl border px-3 py-2.5 font-sans text-[10px] font-medium tracking-[0.14em] uppercase transition cursor-pointer ${
                            attendance === "yes"
                              ? "border-[#4a3525] bg-[#4a3525] text-[#f5efe6]"
                              : "border-[#d6c7b4] bg-white text-[#5e4636] hover:border-[#c8a365]"
                          }`}
                        >
                          Joyfully Accept
                        </button>
                        <button
                          type="button"
                          onClick={() => setAttendance("no")}
                          className={`rounded-xl border px-3 py-2.5 font-sans text-[10px] font-medium tracking-[0.14em] uppercase transition cursor-pointer ${
                            attendance === "no"
                              ? "border-[#4a3525] bg-[#4a3525] text-[#f5efe6]"
                              : "border-[#d6c7b4] bg-white text-[#5e4636] hover:border-[#c8a365]"
                          }`}
                        >
                          Regretfully Decline
                        </button>
                      </div>
                    </div>

                    {attendance === "yes" && (
                      <div>
                        <label
                          htmlFor="rsvp-guests"
                          className="mb-1.5 block font-sans text-[9.5px] font-semibold tracking-[0.2em] text-[#6d5442] uppercase"
                        >
                          Number of Guests
                        </label>
                        <select
                          id="rsvp-guests"
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full rounded-xl border border-[#d6c7b4] bg-white px-4 py-2.5 font-serif text-[16px] text-[#3a281d] outline-none transition focus:border-[#c8a365]"
                        >
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                        </select>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="rsvp-message"
                        className="mb-1.5 block font-sans text-[9.5px] font-semibold tracking-[0.2em] text-[#6d5442] uppercase"
                      >
                        Wishes & Notes
                      </label>
                      <textarea
                        id="rsvp-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your prayers or wishes for the couple..."
                        className="w-full resize-none rounded-xl border border-[#d6c7b4] bg-white px-4 py-2.5 font-serif text-[16px] text-[#3a281d] outline-none transition placeholder:text-[#b5a495] focus:border-[#c8a365]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-2 w-full rounded-full bg-[#4a3525] py-3 font-sans text-[10.5px] font-medium tracking-[0.24em] text-[#f5efe6] uppercase shadow-md transition hover:bg-[#2a1a12] cursor-pointer"
                    >
                      Send Confirmation
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
