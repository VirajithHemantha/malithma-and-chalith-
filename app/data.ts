// All invitation content lives here — edit this file to personalise the template.

export const C = {
  bg: "#FBFAF8",
  ink: "#33302D",
  primary: "#2B2927",
  primaryDark: "#1C1A19",
  primaryMid: "#4A4642",
  primaryDeep: "#2B2927",
  accentSoft: "#8C857B",
  accent: "#756D64",
  accentLight: "#CFC8BE",
  muted: "#5F5952",
  card: "#FFFFFF",
  cream: "#FAF8F5",
};

export const F = {
  body: 'var(--font-sn-body), "Cormorant Garamond", Georgia, serif',
  script: 'var(--font-mea), "Mea Culpa", cursive',
  sans: 'var(--font-montserrat), "Montserrat", sans-serif',
  deco: 'var(--font-cinzel-decorative), "Cinzel Decorative", serif',
  serif: 'var(--font-serif), "Playfair Display", serif',
  marcellus: 'var(--font-marcellus), "Marcellus", serif',
};

export const invitation = {
  bride: "Malithma",
  groom: "Chalith",
  initials: ["M", "C"] as const,
  parents: ["Mr & Mrs Perera", "Mr & Mrs Liyanage"] as const,
  // ISO date-time with Sri Lanka offset, drives the countdown & calendar links.
  // The card gives no finishing time; weddingEnd is only used for the calendar entry.
  weddingStart: "2027-01-21T09:15:00+05:30",
  weddingEnd: "2027-01-21T16:00:00+05:30",
  dateLong: "Thursday, January 21, 2027",
  dateShort: "21 | 01 | 2027",
  rsvpBy: "RSVP (Regrets only)",
  contacts: [
    { name: "Chalith", phone: "077-5704125" },
    { name: "Malithma", phone: "076-0390296" },
  ],
  maxGuests: 4,

  // Photos (set to null to show the "Your photo" placeholder)
  heroPhoto: "/photos/hero.webp" as string | null,
  storyPhoto: "/photos/story.webp" as string | null,


  events: [
    { icon: "heart", title: "WEDDING CELEBRATION", time: "From 9.15 AM onwards", place: "Clover Banquet & Resorts", detail: "Kelaniya" },
    { icon: "rings", title: "PORUWA CEREMONY", time: "9.30 AM", place: "Clover Banquet & Resorts", detail: "Kelaniya" },
  ],

  venue: {
    name: "Clover Banquet & Resorts",
    address: "Kelaniya, Sri Lanka",
  },

  // Google Apps Script web app URL (ends in /exec) that saves RSVPs & wishes. See google-apps-script/Code.gs.
  googleScriptUrl: "https://script.google.com/macros/s/AKfycbyN40-kuZJJM1-nVFD8WSQODRSh1G0oAsBfUpIcY2v4eMW5fYkS4pj0nRAMlW14hGgm/exec",
};
