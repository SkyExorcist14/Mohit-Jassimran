"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Gift, Shirt, X } from "lucide-react";
import OrnamentalDivider from "./OrnamentalDivider";
import { rsvp } from "@/data/weddingData";
import { isEventVisible, rsvpHref } from "@/data/variants";

const ATTIRE_SUGGESTIONS = [
  { eventId: "haldi", event: "Haldi", note: "Casual and flowy lightweight clothing." },
  {
    eventId: "sangeet",
    event: "Sangeet",
    note: "Bright & Colorful Indian Party Wear, something that can easily show off your wild moves.",
  },
  {
    eventId: "anand-karaj",
    event: "Anand Karaj",
    note: "Modest traditional or formal Indian attire. Heads are required to be covered, and shoes and socks are to be removed inside the Gurudwara.",
  },
  { eventId: "reception", event: "Reception", note: "Black Tie / Formal Evening Wear." },
].filter(({ eventId }) => isEventVisible(eventId)); // only events this version of the invite shows

export default function RSVPSection() {
  const [giftOpen, setGiftOpen] = useState(false);
  const [attireOpen, setAttireOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ivory-100 to-ivory-200 px-6 py-20 text-center sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-lg"
      >
        <h2 className="font-script text-4xl text-maroon sm:text-5xl">
          Will You Join Us?
        </h2>
        <OrnamentalDivider className="my-6" />
        <p className="font-heading text-lg leading-relaxed text-maroon-dark sm:text-xl">
          Your presence is the greatest blessing we could ask for. Kindly let us
          know you&apos;ll be celebrating alongside us.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          {rsvp.ready ? (
            <a
              href={rsvpHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-8 py-3 font-body text-sm font-medium text-cream-50 shadow-gold transition hover:bg-maroon-dark"
            >
              <Heart className="h-4 w-4" />
              RSVP Now
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 px-8 py-3 font-body text-sm italic text-bark/60">
              {rsvp.label}
            </span>
          )}

          {/* Note for Gifts — opens a gentle popup */}
          <button
            onClick={() => setGiftOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/60 px-8 py-3 font-body text-sm text-maroon transition hover:bg-gold-300/20"
          >
            <Gift className="h-4 w-4" />
            Note for Gifts
          </button>

          {/* Attire Suggestions — opens a dress-code popup */}
          <button
            onClick={() => setAttireOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/60 px-8 py-3 font-body text-sm text-maroon transition hover:bg-gold-300/20"
          >
            <Shirt className="h-4 w-4" />
            Attire Suggestions
          </button>
        </div>
      </motion.div>

      {/* ── Gift note popup ── */}
      <AnimatePresence>
        {giftOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* backdrop */}
            <button
              aria-label="Close"
              onClick={() => setGiftOpen(false)}
              className="absolute inset-0 bg-bark/40 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative z-10 w-full max-w-sm overflow-hidden rounded-3xl border border-gold-400/40 bg-cream-50 p-8 text-center shadow-card"
            >
              <button
                onClick={() => setGiftOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 text-bark/40 transition hover:text-bark"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-300/25">
                <Gift className="h-6 w-6 text-gold-600" />
              </div>
              <p className="mt-5 font-body text-[0.65rem] uppercase tracking-[0.35em] text-bark/50">
                Note for Gifts
              </p>
              <p className="mt-3 font-script text-4xl text-maroon">
                No Boxed Gifts Please!
              </p>
              <OrnamentalDivider className="mx-auto mt-5" />
              <p className="mt-5 font-heading text-base leading-relaxed text-maroon-dark">
                Your presence and blessings are the greatest gifts we could ask for. We kindly request no boxed gifts and are grateful for your love and generosity in whatever form you choose to express it.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Attire suggestions popup ── */}
      <AnimatePresence>
        {attireOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              aria-label="Close"
              onClick={() => setAttireOpen(false)}
              className="absolute inset-0 bg-bark/40 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-gold-400/40 bg-cream-50 p-7 shadow-card sm:p-8"
            >
              <button
                onClick={() => setAttireOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 text-bark/40 transition hover:text-bark"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-300/25">
                  <Shirt className="h-6 w-6 text-gold-600" />
                </div>

                <p className="mt-5 font-body text-[0.65rem] uppercase tracking-[0.35em] text-bark/50">
                  What to Wear
                </p>

                <h3 className="mt-3 font-script text-3xl text-maroon sm:text-4xl">
                  Suggested Wedding Attire
                </h3>

                <OrnamentalDivider className="mx-auto mt-5" />
              </div>

              <ul className="mt-6 list-disc space-y-4 pl-6 text-left marker:text-gold-600">
                {ATTIRE_SUGGESTIONS.map(({ event, note }) => (
                  <li
                    key={event}
                    className="pl-1 font-body text-sm leading-relaxed text-bark/80 sm:text-base"
                  >
                    <span className="font-heading text-lg text-maroon sm:text-xl">
                      {event}:
                    </span>{" "}
                    {note}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
