/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT EVERYTHING HERE
 *  All names, dates, venues, descriptions and map links used on
 *  the invitation live in this one file.
 *
 *  • Leave a text field as "" to show a soft "to be added" placeholder.
 *  • Photos: see src/config/photos.ts (just drop images in
 *    src/assets/photos/).
 * ─────────────────────────────────────────────────────────────
 */

export interface WeddingEvent {
  id: string;
  title: string;
  /** a short poetic line under the title */
  subtitle: string;
  date: string;
  time: string;
  venue: string;
}

export interface Person {
  name: string;
  role: string;
  /** optional — e.g. "Daughter of Mr. & Mrs. ___" (hidden when empty) */
  family: string;
  description: string;
}

const WEDDING_DATE = new Date(2027, 0, 27); // 27 January 2027

export const wedding = {
  /** Used for the page title, nav monogram & sign-off */
  brideName: "Rinku",
  groomName: "Prakash",

  /** Hero */
  invocation: "॥ श्री गणेशाय नमः ॥",
  tagline: "Two Hearts, One Beautiful Journey",

  /** Date */
  dateDisplay: "27 January 2027",
  weekday: WEDDING_DATE.toLocaleDateString("en-IN", { weekday: "long" }),
  day: "27",
  monthYear: "January 2027",

  /**
   * Countdown target (local time of the visitor). No wedding time has been
   * announced, so this counts down to the start of the day.
   * Change to e.g. "2027-01-27T10:30:00" once the muhurat is fixed.
   */
  countdownTarget: "2027-01-27T00:00:00",

  /** Invitation card — the sentence is split around the names */
  invitation: {
    eyebrow: "Wedding Invitation",
    before:
      "With the blessings of our families, we invite you to celebrate the beginning of a beautiful new journey as",
    after: "unite in marriage.",
  },

  bride: {
    name: "Rinku",
    role: "The Bride",
    family: "",
    description:
      "Graceful, warm-hearted and quietly strong, Rinku brings light, laughter and a gentle kindness to everyone who knows her.",
  } as Person,

  groom: {
    name: "Prakash",
    role: "The Groom",
    family: "",
    description:
      "Thoughtful, steady and full of heart, Prakash meets the world with a ready smile and a loyalty that makes every place feel like home.",
  } as Person,

  coupleSection: {
    eyebrow: "The Couple",
    title: "Two Souls, One Story",
  },

  countdown: {
    eyebrow: "The Countdown",
    title: "Until Our Wedding Day",
    doneMessage: "Today, we begin forever.",
  },

  /**
   * Events — no timings or venues have been invented.
   * Fill in `date`, `time` and `venue` whenever you're ready.
   */
  events: [
    {
      id: "haldi",
      title: "Haldi Ceremony",
      subtitle: "A golden blessing",
      date: "",
      time: "",
      venue: "",
    },
    {
      id: "mehendi",
      title: "Mehendi Ceremony",
      subtitle: "Henna & happiness",
      date: "",
      time: "",
      venue: "",
    },
    {
      id: "sangeet",
      title: "Sangeet Night",
      subtitle: "An evening of music & dance",
      date: "",
      time: "",
      venue: "",
    },
    {
      id: "wedding",
      title: "Wedding Ceremony",
      subtitle: "The sacred union",
      date: "27 January 2027",
      time: "",
      venue: "",
    },
  ] as WeddingEvent[],

  details: {
    eyebrow: "Wedding Details",
    title: "Join Us",
    venue: "", // e.g. "The Grand Palace Lawns"
    location: "", // e.g. "Jaipur, Rajasthan"
    /** Paste a Google Maps "Embed a map" src URL to show a live map */
    mapEmbedUrl: "",
    /** Paste a normal Google Maps share link to show the "Open in Maps" button */
    mapLink: "",
  },

  blessing: {
    text: "Your presence and blessings will make our celebration even more special.",
    closing: "With Love,",
    signature: "Rinku & Prakash",
    shloka: "॥ शुभ विवाह ॥",
  },

  nav: [
    { label: "Invitation", href: "#invitation" },
    { label: "Couple", href: "#couple" },
    { label: "Countdown", href: "#countdown" },
    { label: "Events", href: "#events" },
    { label: "Venue", href: "#details" },
  ],
};

/** Placeholder wording used when a field above is left empty */
export const placeholders = {
  date: "Date to be added",
  time: "Time to be added",
  venue: "Venue to be added",
  location: "Location to be added",
};
