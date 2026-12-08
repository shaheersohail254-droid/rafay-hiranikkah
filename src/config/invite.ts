import type { ThemePresetId } from "./themes";

export type IntroStyle = "jharoka" | "curtain" | "envelope" | "scroll";
export type ProgrammeIcon = "door" | "ring" | "dinner" | "moon";

export interface ProgrammeItem {
  time: string;
  title: string;
  icon: ProgrammeIcon;
  urduTitle?: string;
}

export interface InviteEvent {
  id: string;
  name: string;
  date: string; // ISO string with timezone (used for countdown + calendar)
  durationHours: number;
  displayDate: string;
  displayTime: string;
  venue: {
    name: string;
    address?: string;
    mapsUrl: string;
  };
  programme: ProgrammeItem[];
}

export interface InviteConfig {
  meta: {
    title: string;
    description: string;
    ogImage: string;
    siteUrl?: string;
  };
  couple: {
    groom: { firstName: string; fullName: string };
    bride: { firstName: string; fullName: string; show: boolean };
    monogram: string;
  };
  families: {
    groomParents: string;
    brideParents: string;
    hostLine: string;
    unionConnector: string;
  };
  lookingForward: string[];
  islamic: {
    bismillah: string;
    ayah: {
      arabic: string;
      translation: string;
      reference: string;
      urdu?: string;
    };
    dua: {
      arabic: string;
      translation: string;
      urdu?: string;
    };
  };
  events: InviteEvent[];
  rsvp: {
    heading: string;
    subheading: string;
    lookingForwardHeading: string;
    hostsHeading: string;
    complimentsHeading: string;
    hosts: string[];
    compliments: { name: string; phone: string }[];
    whatsappNumber: string; // digits only with country code, e.g. 923001234567
    sendDuasButton: string;
  };
  theme: {
    preset: ThemePresetId;
  };
  features: {
    intro: IntroStyle;
    music: {
      enabled: boolean;
      src: string;
      title: string;
    };
    countdown: boolean;
    programme: boolean;
    gallery: boolean;
    urdu: boolean;
    hashtag: string;
  };
  images: {
    heroCouple: string;
    introCourtyard: string;
    brideVignette: string;
    floralCorner: string;
    doorLeft: string;
    doorRight: string;
  };
  copy: {
    introPrompt: string;
    skipIntro: string;
    heroEyebrow: string;
    scrollCue: string;
    ayahEyebrow: string;
    eventsEyebrow: string;
    eventsHeading: string;
    programmeEyebrow: string;
    programmeHeading: string;
    countdownEyebrow: string;
    countdownHeading: string;
    countdownCompleted: string;
    countdownCompletedSub: string;
    venueEyebrow: string;
    venueHeading: string;
    directionsLabel: string;
    addToCalendarLabel: string;
    duaEyebrow: string;
    footerClosing: string;
    urduWelcome: string;
  };
}

export const invite: InviteConfig = {
  meta: {
    title: "Abdul Rafay Abbasi & Hira Faran | Nikkah Invitation",
    description:
      "With the blessings of Allah, Muhammad Jamil Abbasi & Shazia Jamil cordially invite you to the Nikkah of Abdul Rafay Abbasi & Hira Faran",
    ogImage: "/og.jpg",
    siteUrl: "https://rafay-hira.vercel.app",
  },
  couple: {
    groom: { firstName: "Rafay", fullName: "Abdul Rafay Abbasi" },
    bride: { firstName: "Hira", fullName: "Hira Faran", show: true },
    monogram: "R & H",
  },
  families: {
    groomParents: "Muhammad Jamil Abbasi",
    brideParents: "Shazia Jamil",
    hostLine: "cordially request the honour of your presence at the Nikkah of",
    unionConnector: "with",
  },
  lookingForward: ["Muhammad Jamil Abbasi", "Shazia Jamil"],
  islamic: {
    bismillah: "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ",
    ayah: {
      arabic:
        "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
      translation:
        "And among His signs is that He created for you mates from among yourselves, that you may find tranquility in them; and He placed between you affection and mercy.",
      reference: "Surah Ar-Rum 30:21",
      urdu: "اور اس کی نشانیوں میں سے ہے کہ اس نے تمہارے لیے تمہاری ہی جنس سے جوڑے بنائے تاکہ تم ان سے سکون پاؤ، اور تمہارے درمیان محبت اور رحمت پیدا فرمائی۔",
    },
    dua: {
      arabic:
        "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      translation:
        "May Allah bless you both, shower His blessings upon you, and unite you both in goodness.",
      urdu: "اللہ تعالیٰ آپ دونوں کو برکت عطا فرمائے، آپ پر اپنی رحمتیں نازل فرمائے اور آپ دونوں کو خیر و عافیت کے ساتھ جمع فرمائے۔",
    },
  },
  events: [
    {
      id: "nikkah",
      name: "The Nikkah Ceremony",
      date: "2027-03-15T19:00:00+05:00", // Internal ISO date for countdown & calendar
      durationHours: 3,
      displayDate: "Monday, 15 March",
      displayTime: "Evening · Dinner",
      venue: {
        name: "White Rose Executive",
        address: "",
        mapsUrl: "https://maps.app.goo.gl/J7No4rqMkCZK5HTL8",
      },
      programme: [
        {
          time: "Evening",
          title: "Arrival of Guests",
          icon: "door",
          urduTitle: "استقبالِ مہمانان",
        },
        {
          time: "Evening",
          title: "Nikkah",
          icon: "ring",
          urduTitle: "نکاح",
        },
        {
          time: "Evening",
          title: "Dinner",
          icon: "dinner",
          urduTitle: "ضیافت",
        },
      ],
    },
  ],
  rsvp: {
    heading: "Send Duas",
    subheading:
      "Share your warm prayers and heartfelt wishes for the bride & groom.",
    lookingForwardHeading: "Looking Forward",
    hostsHeading: "Hosted By",
    complimentsHeading: "With Best Compliments",
    hosts: ["Muhammad Jamil Abbasi", "Shazia Jamil"],
    compliments: [
      { name: "Contact ", phone: "+92 300 5144764" }
    ],
    whatsappNumber: "923406004007", // Replace with family WhatsApp number
    sendDuasButton: "Send Duas",
  },
  theme: {
    preset: "ivory-gold", // "ivory-gold" | "emerald-gold" | "blush-gold" | "maroon-gold" | "midnight-gold"
  },
  features: {
    intro: "jharoka", // "jharoka" | "curtain" | "envelope" | "scroll"
    music: {
      enabled: true,
      src: "/audio/bismillah.mp3",
      title: "Bismillah — Salim-Sulaiman & Kailash Kher",
    },
    countdown: true,
    programme: true,
    gallery: false,
    urdu: false,
    hashtag: "#RafayWedsHira",
  },
  images: {
    heroCouple: "/images/hero-couple-v4.webp",
    introCourtyard: "/images/intro-courtyard.webp",
    brideVignette: "/images/floral-divider.png",
    floralCorner: "/images/floral-corner.png",
    doorLeft: "/images/door-left.webp",
    doorRight: "/images/door-right.webp",
  },
  copy: {
    introPrompt: "Tap to open the invitation",
    skipIntro: "Skip intro",
    heroEyebrow: "The Nikkah Ceremony",
    scrollCue: "Scroll gently",
    ayahEyebrow: "From the Noble Qur'an",
    eventsEyebrow: "Sacred Gathering",
    eventsHeading: "Ceremony Details",
    programmeEyebrow: "Order of Events",
    programmeHeading: "Ceremony Programme",
    countdownEyebrow: "Counting the Moments",
    countdownHeading: "Until We Gather",
    countdownCompleted: "Alhamdulillah, the Nikkah has taken place",
    countdownCompletedSub:
      "Thank you for keeping Abdul Rafay & Hira in your heartfelt duas.",
    venueEyebrow: "Location & Calendar",
    venueHeading: "Venue & Directions",
    directionsLabel: "Get Directions",
    addToCalendarLabel: "Add to Calendar",
    duaEyebrow: "Blessings & Prayer",
    footerClosing: "With love & gratitude",
    urduWelcome: "آپ کی تشریف آوری ہمارے لیے باعثِ مسرت ہوگی",
  },
};
