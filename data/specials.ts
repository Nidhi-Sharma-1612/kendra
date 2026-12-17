/**
 * Specials, exactly as the owner sent them (Dec 2026). Only these three; no in-cabin add-ons
 * (the owner has no staff to have things waiting in the cabin).
 *
 * Owner's answers (Dec 2026): the midweek special is for the studio cabins only (not Mountain
 * Laurel) and is booked by phone or text. The week special applies to every cabin: guests book
 * online, then call right away so the owner can find the booking and apply the free night.
 */

export type Special = {
  id: string;
  /** Short name for the quick links at the top of the page. */
  short: string;
  eyebrow: string;
  title: string;
  accent: string;
  /** Price badge, e.g. "$599" + "Ceremony add-on". */
  price: { value: string; label: string };
  /** One line under the title, in italics. */
  tagline: string;
  /** Optional sub-heading, e.g. "A Private Smoky Mountain Elopement". */
  subtitle?: string;
  body: string[];
  includes?: { heading: string; items: string[] };
  /** Closing line, set large in italics. */
  closing: string;
  /** Optional final sign-off line under the closing. */
  signoff?: string;
  /** Fine print. */
  terms: string;
  /** Optional "how to book" note shown above the buttons. */
  howToBook?: string;
  /** How guests take it up. */
  cta: "inquire" | "phone" | "book-then-call";
  /** `position`: CSS object-position, to keep the subject in frame in the tall and wide crops. */
  image: { src: string; alt: string; position?: string };
};

export const specials: Special[] = [
  {
    id: "elopement",
    short: "Smoky Mountain Elopement",
    eyebrow: "Elopement",
    title: "Five Nights.",
    accent: "One Beautiful Beginning.",
    subtitle: "A Private Smoky Mountain Elopement",
    price: { value: "$599", label: "Ceremony add-on" },
    tagline: "Some of life's biggest moments deserve to be celebrated simply.",
    body: [
      "Escape to the Smokies for five nights of mountain mornings, cozy cabin evenings, and time together. Then, make your getaway unforgettable with an intimate wedding ceremony in the beautiful log chapel at Creekwalk Inn at Whisperwood Farm.",
    ],
    includes: {
      heading: "Exclusively available to our guests staying five nights or longer, this special elopement experience includes:",
      items: ["A private ceremony for just the two of you", "An officiating minister", "Use of our charming log chapel at Creekwalk Inn at Whisperwood Farm"],
    },
    closing: "No crowds. No elaborate plans. Just the two of you, a beautiful mountain setting, and a moment you'll remember forever.",
    signoff: "Five nights to escape. One moment to remember forever.",
    terms:
      "Elopement Ceremony Add-On: $599. Available exclusively with a stay of five nights or more at Gatlinburg Adventure Cabins. Cabin accommodations are booked separately. Guests travel to Creekwalk Inn at Whisperwood Farm for the ceremony.",
    cta: "inquire",
    // The owner's photo of the log chapel (Dec 2026); kept low so the couple stays in the wide phone crop.
    image: { src: "/images/specials/log-chapel-doors.jpg", alt: "A bride and groom on the steps of the log chapel at Creekwalk Inn at Whisperwood Farm, its tall doors open behind them", position: "center 75%" },
  },
  {
    id: "midweek",
    short: "Midweek Mountain Escape",
    eyebrow: "Midweek special",
    title: "Midweek",
    accent: "Mountain Escape.",
    price: { value: "$499", label: "4 nights" },
    tagline: "A little more mountain time, for a little less.",
    body: [
      "Escape the weekend crowds and enjoy four peaceful nights tucked away in the Smokies. Slow mornings, quiet trails, cozy cabin evenings, and more time to simply unwind.",
    ],
    includes: {
      heading: "Your Midweek Special:",
      items: ["$499 for 4 nights", "Studio cabins only (not available for Mountain Laurel)", "Sunday check-in, Thursday check-out", "Available January through June", "Holiday weeks excluded", "Book exclusively by phone or text!"],
    },
    closing: "Give us a call or send us a text to reserve your midweek mountain getaway!",
    terms: "Subject to availability. Cannot be booked online.",
    cta: "phone",
    image: { src: "/images/mountain-mint/02.jpg", alt: "Two rocking chairs in front of a crackling stone fireplace" },
  },
  {
    id: "week",
    short: "A Week in the Wilderness",
    eyebrow: "Weekly special",
    title: "A Week Away",
    accent: "in the Wilderness.",
    price: { value: "7 for 6", label: "Stay 7 nights, pay for 6" },
    tagline: "Some places are worth slowing down for.",
    body: [
      "Trade the busy schedule for mountain mornings, peaceful afternoons, and cozy evenings tucked away in the Smokies. With a full week to unwind, there's no need to rush through your getaway.",
      "Stay seven consecutive nights and enjoy one night on us.",
    ],
    closing: "More time to explore. More time together. More reasons to stay a little longer.",
    terms:
      "Subject to availability. The complimentary night will be the night with the lowest nightly rental rate during your stay. Holiday weeks and the months of July and October are excluded. Cannot be combined with other specials.",
    howToBook: "Available for all of our cabins. Book your seven nights online, then call or text us right away so we can find your booking and apply your free night.",
    cta: "book-then-call",
    image: { src: "/images/property/05.jpg", alt: "Layers of Smoky Mountain ridges in fall color, seen from the property" },
  },
];
