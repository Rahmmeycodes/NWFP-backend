# Royale Comfort Suites — 20s social ad

Remotion (React + TypeScript). 1080x1920 and 1080x1080, 30fps, 600 frames.
Renders **silent** — no music track was supplied. Audio support is built
and tested; see "Add music" below, it is a one-line change.

## Commands

Install once:

    cd royale-ad && npm install

**Preview / edit** (opens Remotion Studio, scrub and edit live):

    cd royale-ad && npm run preview

**Re-render everything** into `../out`:

    cd royale-ad
    npx remotion render AdVertical ../out/royale-vertical.mp4 --crf=23
    npx remotion render AdSquare   ../out/royale-square.mp4   --crf=23
    npx remotion still  AdVertical ../out/royale-cover.png    --frame=75

`--crf` controls size vs quality: lower = better and bigger.
23 gives ~6MB. Use 20 for higher quality, 26 to shrink further.
Keep the vertical under 16MB for WhatsApp.

## Editing

**Everything changeable is in `src/config.ts`** — copy, phone numbers,
colours, photo paths, scene timings. You should not need to touch anything
else for a new version.

- Change a headline -> `COPY`
- Change a number or address -> `BRANCHES`
- Swap a photo -> `PHOTOS` (files live in `public/photos/`)
- Retime a scene -> `SCENES` (values are frames; 30 = 1 second)
- Add music -> drop the file in `public/audio/` and set `AUDIO_TRACK`
  in `src/config.ts`. That is the only change needed; the player, the
  start offset (`AUDIO_START_SECONDS`), the level (`AUDIO_VOLUME`) and
  the 1.5s fade-out (`AUDIO_FADE_OUT_FRAMES`) are already wired up in
  `src/Ad.tsx` and have been tested.

**If you change `PHOTOS.rooms`, change `COPY.roomCaptions` to match.**
They are paired by index: a `baale/*` photo must line up with 'Alakuko'
and a `moshalashi/*` photo with 'Alagbado'.

Layout (type sizes, safe margins, square vs vertical) is in `src/layout.ts`.

## Fonts

Cormorant Garamond + Inter, self-hosted in `public/fonts/` and inlined into
`src/fonts.css` as base64. This is deliberate: Remotion freezes timers during
rendering, so any font load that waits on the network hangs the render.
To change weights, edit `scripts/build-fonts.js` and run `node scripts/build-fonts.js`.

Note: Cormorant Garamond has no naira (NGN) glyph. If you ever add prices,
set them in Inter, which does.

## Safe areas

Text is kept out of the top 250px, bottom 400px and right 150px of the
vertical, where Reels/TikTok/Status controls sit. These are in `SAFE`
in `src/config.ts`.
