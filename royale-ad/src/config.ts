/* ============================================================
   ROYALE COMFORT SUITES — 20s social ad
   EDIT ME. Everything changeable lives in this one file:
   copy, contacts, colours, photo paths and scene timings.
   Nothing here is invented — every fact is taken from
   royalecomfortsuites.com. See notes marked [UNCONFIRMED].
   ============================================================ */

export const FPS = 30;
export const DURATION_SECONDS = 20;
export const DURATION_FRAMES = FPS * DURATION_SECONDS; // 600

/* ---------- BRAND COLOURS (lifted from the site's own CSS) ---------- */
export const COLORS = {
  ink: '#1a1816',          // deep warm charcoal
  cream: '#faf7f1',        // warm cream ground
  cream2: '#f2ebdf',       // deeper sand wash
  charcoal: '#141310',     // fixed-dark ground (footer/CTA)
  charcoal2: '#242019',
  brass: '#8f6b20',        // working gold — safe on cream
  brassBright: '#c9a227',  // display gold — dark grounds only
  emerald: '#1f5041',
  offwhite: '#faf7f1',
  line: '#e7ddcb',
};

/* ---------- TYPE ---------- */
export const FONTS = {
  serif: '"Cormorant Garamond", Georgia, serif', // display / headlines
  sans: '"Inter", system-ui, sans-serif',        // body / UI
};

/* ---------- SAFE ZONES (platform chrome) ----------
   Instagram Reels / TikTok / WhatsApp Status cover these edges. */
export const SAFE = {
  top: 250,
  bottom: 400,
  right: 150,
  left: 90,
};

/* ---------- COPY ----------
   Opening line: option B, approved.
   Max 7 words on screen at once. Body >=48px, headlines >=100px. */
export const COPY = {
  hookLine1: 'Two addresses.',
  hookLine2: 'One good night’s sleep.',
  hookEyebrow: 'ROYALE COMFORT SUITES · LAGOS',

  /* Room beat. The site publishes no room type names and no prices,
     so rooms are captioned by neighbourhood instead. [EDIT] if you
     want real room names here. */
  roomCaptions: ['Alakuko', 'Alagbado', 'Alakuko'], // must match PHOTOS.rooms order
  roomKicker: 'Rooms at both properties',

  amenitiesTitle: 'Included in every stay',
  /* All four are confirmed on the site. Do not add unconfirmed ones. */
  amenities: [
    { icon: 'wifi', label: 'Free Wi-Fi' },
    { icon: 'parking', label: 'Free parking' },
    { icon: 'breakfast', label: 'Breakfast included' },
    { icon: 'reception', label: '24-hour reception' },
  ],

  branchesTitle: 'Two Lagos addresses',

  ctaHeadline: 'Book your stay today',
  ctaKicker: 'Book direct with the front desk',
  ctaWebsite: 'royalecomfortsuites.com',
  ctaWhatsappLabel: 'Call or WhatsApp',
};

/* ---------- BRANCHES ----------
   Names, addresses and phone numbers verbatim from the site.
   NOTE the site spells it "Moshalashi" (a, not o). */
export const BRANCHES = [
  {
    name: 'Baale Animashaun',
    area: 'Alakuko, Lagos',
    address: '33 Baale Animashaun Road, Alakuko, Lagos',
    phone: '+234 816 922 1147',
    /* [UNCONFIRMED] The site wires this number to its WhatsApp button
       but marks it "assumed same as the front desk line". */
    whatsapp: '+234 816 922 1147',
    photo: 'photos/baale/welcome.jpg',
  },
  {
    name: 'Moshalashi',
    area: 'Alagbado, Lagos',
    address: '9 Moshalashi Street, Moshalashi, Alagbado, Lagos',
    phone: '+234 905 731 7796',
    /* [UNCONFIRMED] — same caveat as above. */
    whatsapp: '+234 905 731 7796',
    photo: 'photos/moshalashi/room-1.jpg',
  },
];

export const CONTACT = {
  email: 'royalecomfortsuites@gmail.com',
  website: 'royalecomfortsuites.com',
};

/* ---------- PHOTOS ----------
   All shot on site and pulled from royalecomfortsuites.com.
   Source files are 1200x1600 (rooms) and 900x1600 (exteriors),
   so they are scaled ~1.2x to fill 1080x1920. */
export const PHOTOS = {
  hook: 'photos/baale/room-3.jpg',
  /* ORDER MATTERS: each entry is captioned by COPY.roomCaptions at the same
     index, so a baale/* photo must line up with 'Alakuko' and a
     moshalashi/* photo with 'Alagbado'. */
  rooms: [
    'photos/baale/room-2.jpg',      // Alakuko
    'photos/moshalashi/room-3.jpg', // Alagbado
    'photos/baale/room-4.jpg',      // Alakuko
  ],
  texture: 'photos/baale/stairs.jpg', // 3D waterfall staircase
  cta: 'photos/baale/room-3.jpg',
};

/* ---------- WARM GRADE ----------
   Pulls the mixed phone-camera white balance together. */
export const GRADE = 'saturate(1.06) contrast(1.05) brightness(1.02) sepia(0.07)';

/* ---------- SCENE TIMING (in frames @30fps) ---------- */
export const SCENES = {
  /* Durations deliberately overrun the next scene's start: the incoming
     scene's entrance IS the transition, so the outgoing one must still be
     underneath it or the bare background shows through. */
  hook:      { from: 0,   duration: 112 }, // 0.0 - 3.0s
  rooms:     { from: 90,  duration: 158 }, // 3.0 - 8.0s
  amenities: { from: 240, duration: 182 }, // 8.0 - 13.0s
  branches:  { from: 390, duration: 115 }, // 13.0 - 16.0s
  cta:       { from: 480, duration: 120 }, // 16.0 - 20.0s
};

/* The amenity items must finish before the branch panels slide in, even
   though the amenities BACKGROUND lingers underneath as the transition
   underlay. So item pacing is derived from this, not from the scene length. */
export const AMENITIES_CONTENT_FRAMES = 150;

/* CTA freezes here and holds dead still to the last frame. */
export const CTA_SETTLE_FRAME = 36; // 1.2s into the CTA => 2.8s static hold

/* ---------- AUDIO ----------
   [EDIT] Drop an .mp3/.wav in public/audio/ and set the path here, e.g.
   'audio/bed.mp3'. Leave it null and the ad renders silent.
   The wiring in Ad.tsx is already in place: set this and re-render. */
export const AUDIO_TRACK: string | null = null;

/** Seconds to skip at the head of the track (to start on a downbeat). */
export const AUDIO_START_SECONDS = 0;

/** Length of the fade-out at the end, in frames. 45 = 1.5s. */
export const AUDIO_FADE_OUT_FRAMES = 45;

/** Overall level, 0-1. */
export const AUDIO_VOLUME = 0.85;
