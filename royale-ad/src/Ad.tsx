import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  Easing,
} from 'remotion';
import './fonts.css';
import {
  COLORS,
  COPY,
  FONTS,
  BRANCHES,
  CONTACT,
  PHOTOS,
  SCENES,
  CTA_SETTLE_FRAME,
  AMENITIES_CONTENT_FRAMES,
  AUDIO_TRACK,
  AUDIO_START_SECONDS,
  AUDIO_FADE_OUT_FRAMES,
  AUDIO_VOLUME,
  DURATION_FRAMES,
  FPS,
} from './config';
import {LAYOUTS, Format, Layout} from './layout';
import {Photo, Scrim, Vignette} from './components/Photo';
import {MaskedLine, RiseIn, GoldRule} from './components/MaskedText';
import {Icon} from './components/Icons';

const EASE = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_IO = Easing.bezier(0.65, 0, 0.35, 1);

/* ============================ 0–3s  HOOK ============================ */
const Hook: React.FC<{L: Layout}> = ({L}) => {
  return (
    <AbsoluteFill>
      <Photo
        src={PHOTOS.hook}
        duration={SCENES.hook.duration}
        scaleFrom={1.0}
        scaleTo={1.09}
        panY={[5, -5]}
      />
      <Vignette />
      {/* Deep scrim: the bedding in this shot is near-white, so cream type
          needs a lot of ground under it to stay legible. */}
      <Scrim height="82%" opacity={0.9} />
      <AbsoluteFill
        style={{
          padding: `0 ${L.padRight}px 0 ${L.padLeft}px`,
          justifyContent: 'flex-end',
          alignItems: L.align === 'center' ? 'center' : 'flex-start',
          textAlign: L.align,
          paddingBottom: L.safeBottom + (L.height === 1920 ? 110 : 40),
        }}
      >
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: L.headline,
            fontWeight: 700,
            color: COLORS.offwhite,
            maxWidth: L.contentWidth,
            letterSpacing: '-0.005em',
            textShadow: '0 2px 28px rgba(0,0,0,0.5)',
          }}
        >
          <MaskedLine delay={6} duration={26}>
            {COPY.hookLine1}
          </MaskedLine>
        </div>
        {/* Second half of the approved line, set as a subhead. At 100px+ it
            cannot fit on one line inside the safe area, and breaking it
            leaves an orphan, so the hierarchy carries it instead. */}
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: L.subhead,
            fontWeight: 600,
            color: COLORS.offwhite,
            maxWidth: L.contentWidth,
            marginTop: 6,
            textShadow: '0 2px 24px rgba(0,0,0,0.5)',
          }}
        >
          <MaskedLine delay={20} duration={26}>
            {COPY.hookLine2}
          </MaskedLine>
        </div>
        <div style={{marginTop: 34}}>
          <GoldRule delay={38} width={190} color={COLORS.brassBright} thickness={3} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================ 3–8s  ROOMS ============================ */
const RoomShot: React.FC<{
  L: Layout;
  src: string;
  caption: string;
  duration: number;
  hold: number;
  mode: 'wipe' | 'dissolve' | 'slide';
}> = ({L, src, caption, duration, hold, mode}) => {
  const frame = useCurrentFrame();
  const inP = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IO,
  });
  /* Caption clears before the next photo starts dissolving in. */
  const captionOut = interpolate(frame, [hold - 13, hold - 1], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IO,
  });

  let clip: string | undefined;
  let opacity = 1;
  let transform: string | undefined;

  if (mode === 'wipe') {
    clip = `inset(0 ${(1 - inP) * 100}% 0 0)`;
  } else if (mode === 'dissolve') {
    opacity = inP;
    transform = `scale(${interpolate(inP, [0, 1], [1.04, 1])})`;
  } else {
    clip = `inset(${(1 - inP) * 100}% 0 0 0)`;
  }

  return (
    <AbsoluteFill style={{clipPath: clip, opacity, transform}}>
      <Photo src={src} duration={duration} scaleFrom={1.0} scaleTo={1.07} panX={[-3, 3]} />
      <Scrim height="56%" opacity={0.82} />
      {/* Gold leading edge on the wipe */}
      {mode === 'wipe' && inP < 1 ? (
        <AbsoluteFill
          style={{
            left: `${inP * 100}%`,
            width: 7,
            background: COLORS.brassBright,
            opacity: 0.95,
          }}
        />
      ) : null}
      <AbsoluteFill
        style={{
          padding: `0 ${L.padRight}px 0 ${L.padLeft}px`,
          paddingBottom: L.safeBottom + (L.height === 1920 ? 60 : 30),
          justifyContent: 'flex-end',
          alignItems: L.align === 'center' ? 'center' : 'flex-start',
          textAlign: L.align,
          opacity: captionOut,
        }}
      >
        <MaskedLine delay={10} duration={24}>
          <span
            style={{
              fontFamily: FONTS.serif,
              fontSize: L.caption + 26,
              fontWeight: 600,
              color: COLORS.offwhite,
              textShadow: '0 2px 22px rgba(0,0,0,0.55)',
            }}
          >
            {caption}
          </span>
        </MaskedLine>
        <RiseIn delay={18} duration={22} rise={18}>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: L.body - 4,
              fontWeight: 500,
              color: '#e3d7bd',
              letterSpacing: '0.06em',
              marginTop: 10,
              textShadow: '0 2px 18px rgba(0,0,0,0.85)',
            }}
          >
            {COPY.roomKicker}
          </div>
        </RiseIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Rooms: React.FC<{L: Layout}> = ({L}) => {
  const each = 52;
  const modes: ('wipe' | 'dissolve' | 'slide')[] = ['wipe', 'dissolve', 'slide'];
  return (
    <AbsoluteFill>
      {PHOTOS.rooms.map((src, i) => (
        <Sequence key={src} from={i * each} durationInFrames={each + 20}>
          <RoomShot
            L={L}
            src={src}
            caption={COPY.roomCaptions[i]}
            duration={each + 20}
            hold={each}
            mode={modes[i]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

/* ========================= 8–13s  AMENITIES ========================= */
const AmenityItem: React.FC<{L: Layout; icon: string; label: string; life: number}> = ({
  L,
  icon,
  label,
  life,
}) => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [life - 9, life], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IO,
  });
  const lift = interpolate(frame, [life - 9, life], [0, -22], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: out,
        transform: `translateY(${lift}px)`,
      }}
    >
      <RiseIn delay={0} duration={20} rise={14}>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <Icon name={icon} delay={2} color={COLORS.brass} size={L.iconSize} />
        </div>
      </RiseIn>
      <div style={{height: 34}} />
      <div
        style={{
          fontFamily: FONTS.serif,
          fontSize: L.subhead,
          fontWeight: 600,
          color: COLORS.ink,
          textAlign: 'center',
          maxWidth: L.contentWidth,
        }}
      >
        <MaskedLine delay={8} duration={22}>
          {label}
        </MaskedLine>
      </div>
    </AbsoluteFill>
  );
};

const Amenities: React.FC<{L: Layout}> = ({L}) => {
  const frame = useCurrentFrame();
  const each = Math.floor(AMENITIES_CONTENT_FRAMES / COPY.amenities.length); // 37
  // Cream ground scales up as the photo scene drops away
  const ground = interpolate(frame, [0, 12], [1.06, 1], {
    extrapolateRight: 'clamp',
    easing: EASE_IO,
  });
  const fade = interpolate(frame, [0, 9], [0, 1], {extrapolateRight: 'clamp'});
  /* Chrome clears just before the branch panels arrive, leaving plain cream
     for them to slide over. */
  const chrome = interpolate(frame, [AMENITIES_CONTENT_FRAMES - 6, AMENITIES_CONTENT_FRAMES + 4], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IO,
  });

  return (
    <AbsoluteFill style={{background: COLORS.cream, opacity: fade, transform: `scale(${ground})`}}>
      {/* quiet sand wash so the flat ground is not dead */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 38%, ${COLORS.cream} 30%, ${COLORS.cream2} 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          alignItems: 'center',
          paddingTop: L.safeTop + (L.height === 1920 ? 70 : 10),
          opacity: chrome,
        }}
      >
        <RiseIn delay={6} duration={24} rise={16}>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: L.eyebrow,
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: COLORS.brass,
              textTransform: 'uppercase',
            }}
          >
            {COPY.amenitiesTitle}
          </div>
        </RiseIn>
        <div style={{marginTop: 22}}>
          <GoldRule delay={14} width={120} color={COLORS.brass} thickness={2} />
        </div>
      </AbsoluteFill>

      {COPY.amenities.map((a, i) => (
        <Sequence key={a.label} from={i * each} durationInFrames={each + 2}>
          <AmenityItem L={L} icon={a.icon} label={a.label} life={each} />
        </Sequence>
      ))}

      {/* progress ticks — tells a sound-off viewer how much is left */}
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: L.safeBottom + (L.height === 1920 ? 40 : 10),
          opacity: chrome,
        }}
      >
        <div style={{display: 'flex', gap: 12}}>
          {COPY.amenities.map((a, i) => {
            const on = frame >= i * each;
            return (
              <div
                key={a.label}
                style={{
                  width: on ? 40 : 14,
                  height: 6,
                  borderRadius: 4,
                  background: on ? COLORS.brass : COLORS.line,
                  transition: 'none',
                }}
              />
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ========================= 13–16s  BRANCHES ========================= */
const BranchPanel: React.FC<{
  L: Layout;
  branch: (typeof BRANCHES)[number];
  index: number;
  fromDir: -1 | 1;
}> = ({L, branch, index, fromDir}) => {
  const frame = useCurrentFrame();
  const isRows = L.split === 'rows';
  const p = interpolate(frame, [index * 5, 22 + index * 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE,
  });
  const offset = (1 - p) * 100 * fromDir;

  return (
    <div
      style={{
        position: 'relative',
        flex: 1,
        overflow: 'hidden',
        transform: isRows ? `translateX(${offset}%)` : `translateY(${offset}%)`,
      }}
    >
      <Photo
        src={branch.photo}
        duration={SCENES.branches.duration}
        scaleFrom={1.02}
        scaleTo={1.1}
        panX={[fromDir * -4, fromDir * 4]}
        objectPosition="center 45%"
      />
      <AbsoluteFill style={{background: 'rgba(12,11,9,0.58)'}} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: isRows ? '0 60px' : '0 32px',
          /* The lower panel's label would otherwise sit only ~24px clear of
             the platform's bottom button bar. Lift it into real clearance. */
          paddingBottom: isRows && index === 1 ? 150 : 0,
          paddingTop: isRows && index === 0 ? 40 : 0,
        }}
      >
        <MaskedLine delay={16 + index * 5} duration={22}>
          <span
            style={{
              fontFamily: FONTS.serif,
              fontSize: L.branchName,
              fontWeight: 700,
              color: COLORS.offwhite,
              textShadow: '0 2px 24px rgba(0,0,0,0.6)',
            }}
          >
            {branch.name}
          </span>
        </MaskedLine>
        <RiseIn delay={24 + index * 5} duration={20} rise={14}>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: isRows ? L.body : L.body - 6,
              fontWeight: 500,
              color: COLORS.brassBright,
              letterSpacing: isRows ? '0.07em' : '0.03em',
              whiteSpace: 'nowrap',
              marginTop: 12,
              textShadow: '0 2px 18px rgba(0,0,0,0.8)',
            }}
          >
            {branch.area}
          </div>
        </RiseIn>
      </AbsoluteFill>
    </div>
  );
};

const Branches: React.FC<{L: Layout}> = ({L}) => {
  const isRows = L.split === 'rows';
  /* No background here on purpose: the panels slide in over whatever scene
     is still underneath, which is the transition. */
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{display: 'flex', flexDirection: isRows ? 'column' : 'row'}}>
        <BranchPanel L={L} branch={BRANCHES[0]} index={0} fromDir={-1} />
        <div style={{background: COLORS.brassBright, ...(isRows ? {height: 4} : {width: 4})}} />
        <BranchPanel L={L} branch={BRANCHES[1]} index={1} fromDir={1} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* =========================== 16–20s  CTA =========================== */
const CTA: React.FC<{L: Layout}> = ({L}) => {
  const frame = useCurrentFrame();
  // Charcoal panel rises to full, then everything settles and holds dead still.
  const rise = interpolate(frame, [0, 26], [100, 0], {
    extrapolateRight: 'clamp',
    easing: EASE_IO,
  });
  const f = Math.min(frame, CTA_SETTLE_FRAME); // freeze all motion at the settle point

  return (
    <AbsoluteFill style={{transform: `translateY(${rise}%)`}}>
      <AbsoluteFill style={{background: COLORS.charcoal}} />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 30%, ${COLORS.charcoal2} 0%, ${COLORS.charcoal} 62%)`,
        }}
      />
      <Sequence from={0}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            paddingTop: L.safeTop,
            paddingBottom: L.safeBottom,
            paddingLeft: L.padLeft,
            paddingRight: L.padRight,
          }}
        >
          {/* Wordmark — set in Cormorant Garamond, since no logo file was supplied */}
          <FrozenRise frame={f} delay={10} duration={24}>
            <div
              style={{
                fontFamily: FONTS.serif,
                fontSize: L.body + 10,
                fontWeight: 600,
                letterSpacing: '0.2em',
                color: COLORS.brassBright,
                textTransform: 'uppercase',
              }}
            >
              Royale Comfort Suites
            </div>
          </FrozenRise>

          <div style={{marginTop: 24, marginBottom: 34}}>
            <FrozenRule frame={f} delay={18} width={150} />
          </div>

          <div
            style={{
              fontFamily: FONTS.serif,
              fontSize: L.headline,
              fontWeight: 700,
              color: COLORS.offwhite,
              maxWidth: L.contentWidth,
              lineHeight: 1.04,
            }}
          >
            <FrozenMask frame={f} delay={16} duration={26}>
              {COPY.ctaHeadline}
            </FrozenMask>
          </div>

          <div style={{height: 46}} />

          {/* Contact block */}
          <FrozenRise frame={f} delay={28} duration={24}>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: L.body - 6,
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: COLORS.brassBright,
                textTransform: 'uppercase',
                marginBottom: 20,
              }}
            >
              {COPY.ctaWhatsappLabel}
            </div>
          </FrozenRise>

          {BRANCHES.map((b, i) => (
            <FrozenRise key={b.name} frame={f} delay={30 + i * 3} duration={22}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'center',
                  gap: 18,
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: L.body - 4,
                    fontWeight: 500,
                    color: '#c4b8a3',
                    minWidth: 180,
                    textAlign: 'right',
                  }}
                >
                  {b.area.replace(', Lagos', '')}
                </span>
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: L.body + 2,
                    fontWeight: 700,
                    color: COLORS.offwhite,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {b.whatsapp}
                </span>
              </div>
            </FrozenRise>
          ))}

          <div style={{height: 34}} />

          <FrozenRise frame={f} delay={34} duration={22}>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: L.body,
                fontWeight: 600,
                color: COLORS.brassBright,
                letterSpacing: '0.02em',
              }}
            >
              {CONTACT.website}
            </div>
          </FrozenRise>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

/* Frozen variants: take an explicit frame so the CTA can stop dead. */
const FrozenRise: React.FC<{
  frame: number;
  delay: number;
  duration: number;
  children: React.ReactNode;
}> = ({frame, delay, duration, children}) => {
  const p = interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE,
  });
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * 22}px)`}}>{children}</div>;
};

const FrozenMask: React.FC<{
  frame: number;
  delay: number;
  duration: number;
  children: React.ReactNode;
}> = ({frame, delay, duration, children}) => {
  const p = interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE,
  });
  return (
    <span style={{display: 'block', overflow: 'hidden', paddingBottom: '0.1em'}}>
      <span style={{display: 'block', transform: `translateY(${(1 - p) * 100}%)`}}>{children}</span>
    </span>
  );
};

const FrozenRule: React.FC<{frame: number; delay: number; width: number}> = ({
  frame,
  delay,
  width,
}) => {
  const p = interpolate(frame - delay, [0, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE,
  });
  return <div style={{width: width * p, height: 3, background: COLORS.brassBright}} />;
};

/* ============================== ROOT ============================== */
export const Ad: React.FC<{format: Format}> = ({format}) => {
  const L = LAYOUTS[format];
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.charcoal}}>
      {/* Music bed, if one has been supplied. Fades out over the CTA hold so
          the ad never ends on a hard cut. */}
      {AUDIO_TRACK ? (
        <Audio
          src={staticFile(AUDIO_TRACK)}
          trimBefore={Math.round(AUDIO_START_SECONDS * FPS)}
          volume={(f) =>
            AUDIO_VOLUME *
            interpolate(
              f,
              [DURATION_FRAMES - AUDIO_FADE_OUT_FRAMES, DURATION_FRAMES - 1],
              [1, 0],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
            )
          }
        />
      ) : null}
      <Sequence from={SCENES.hook.from} durationInFrames={SCENES.hook.duration}>
        <Hook L={L} />
      </Sequence>
      <Sequence from={SCENES.rooms.from} durationInFrames={SCENES.rooms.duration}>
        <Rooms L={L} />
      </Sequence>
      <Sequence from={SCENES.amenities.from} durationInFrames={SCENES.amenities.duration}>
        <Amenities L={L} />
      </Sequence>
      <Sequence from={SCENES.branches.from} durationInFrames={SCENES.branches.duration}>
        <Branches L={L} />
      </Sequence>
      <Sequence from={SCENES.cta.from} durationInFrames={SCENES.cta.duration}>
        <CTA L={L} />
      </Sequence>
    </AbsoluteFill>
  );
};
