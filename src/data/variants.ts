// ─────────────────────────────────────────────────────────────────────────────
// INVITE VERSIONS
//
// One codebase builds five versions of the invitation. Each Vercel project
// picks its version with the environment variable NEXT_PUBLIC_INVITE_VARIANT:
//
//   (not set) or "classic"   → Jassimran first, all events (the original site)
//   "groom-first"            → Mohit first, all events
//   "reception"              → Mohit first, The Royal Reception only, no scratch card,
//                              its own RSVP form
//   "wedding-reception"      → Mohit first, Anand Karaj + The Royal Reception,
//                              its own RSVP form
//   "sangeet-wedding-reception" → Mohit first, Sangeet + Anand Karaj + Reception,
//                              same RSVP form as wedding-reception
//
// The value is read at build time, so after changing it in Vercel you must
// redeploy that project for it to take effect.
// ─────────────────────────────────────────────────────────────────────────────

import { couple, events, rsvp, type WeddingEvent } from "./weddingData";

type VariantConfig = {
  /** Show Mohit's name before Jassimran's everywhere on the site. */
  groomFirst: boolean;
  /** Event ids to show, in their normal order. `null` = every event. */
  eventIds: string[] | null;
  /** Show the "Scratch to Reveal" date card (and the countdown it unlocks). */
  showScratchReveal: boolean;
  /** RSVP form for this version. Leave out to use the main one in weddingData. */
  rsvpHref?: string;
};

const VARIANTS = {
  classic: { groomFirst: false, eventIds: null, showScratchReveal: true },
  "groom-first": { groomFirst: true, eventIds: null, showScratchReveal: true },
  reception: {
    groomFirst: true,
    eventIds: ["reception"],
    showScratchReveal: false,
    rsvpHref:
      "https://docs.google.com/forms/d/e/1FAIpQLSdGuDg9n3VTyrwkzpckren7pmBScIaPyHi5T8uqFKnwRacjwg/viewform?usp=header",
  },
  "wedding-reception": {
    groomFirst: true,
    eventIds: ["anand-karaj", "reception"],
    showScratchReveal: true,
    rsvpHref:
      "https://docs.google.com/forms/d/e/1FAIpQLSeYKcuiXYOZU6EGUW2NMlubAqYm43RhmLfkbZP1fw3Z_gTrng/viewform?usp=header",
  },
  "sangeet-wedding-reception": {
    groomFirst: true,
    eventIds: ["sangeet", "anand-karaj", "reception"],
    showScratchReveal: true,
    rsvpHref:
      "https://docs.google.com/forms/d/e/1FAIpQLSeYKcuiXYOZU6EGUW2NMlubAqYm43RhmLfkbZP1fw3Z_gTrng/viewform?usp=header",
  },
} satisfies Record<string, VariantConfig>;

export type InviteVariant = keyof typeof VARIANTS;

const raw = (process.env.NEXT_PUBLIC_INVITE_VARIANT ?? "").trim();

if (raw !== "" && !(raw in VARIANTS)) {
  // Fail the build loudly instead of silently showing every event to guests
  // who should only see some of them.
  throw new Error(
    `Unknown NEXT_PUBLIC_INVITE_VARIANT "${raw}". Use one of: ${Object.keys(VARIANTS).join(", ")}`,
  );
}

export const inviteVariant: InviteVariant = raw === "" ? "classic" : (raw as InviteVariant);
const config: VariantConfig = VARIANTS[inviteVariant];

/** Events this version of the invite shows. */
export const visibleEvents: WeddingEvent[] =
  config.eventIds === null
    ? events
    : events.filter((e) => (config.eventIds as string[]).includes(e.id));

/** Whether this version shows the "Scratch to Reveal" date card. */
export const showScratchReveal = config.showScratchReveal;

/** The RSVP form link for this version. */
export const rsvpHref: string = config.rsvpHref ?? rsvp.href;

/** True when the event with this id is shown in this version. */
export const isEventVisible = (id: string) => visibleEvents.some((e) => e.id === id);

type Person = {
  first: string;
  full: string;
  parents: string;
  grandparents: string;
};

const bride: Person = {
  first: couple.brideFirst,
  full: couple.brideFull,
  parents: couple.brideParents,
  grandparents: couple.brideGrandparents,
};

const groom: Person = {
  first: couple.groomFirst,
  full: couple.groomFull,
  parents: couple.groomParents,
  grandparents: couple.groomGrandparents,
};

/** The couple in the order this version shows them: [first, second]. */
export const orderedCouple: [Person, Person] = config.groomFirst ? [groom, bride] : [bride, groom];
