import React from 'react';
import {AbsoluteFill, Img, staticFile, interpolate, useCurrentFrame} from 'remotion';
import {GRADE} from '../config';

type Props = {
  src: string;
  duration: number;
  scaleFrom?: number;
  scaleTo?: number;
  panX?: [number, number];
  panY?: [number, number];
  objectPosition?: string;
  style?: React.CSSProperties;
};

/** Full-bleed photo with a slow, constant push-in and optional parallax drift.
 *  Linear motion on purpose: eased drift reads as a wobble at this speed. */
export const Photo: React.FC<Props> = ({
  src,
  duration,
  scaleFrom = 1.08,
  scaleTo = 1.16,
  panX = [0, 0],
  panY = [0, 0],
  objectPosition = 'center 42%',
  style,
}) => {
  const frame = useCurrentFrame();
  const r: [number, number] = [0, Math.max(1, duration)];
  const scale = interpolate(frame, r, [scaleFrom, scaleTo], {extrapolateRight: 'clamp'});
  const x = interpolate(frame, r, panX, {extrapolateRight: 'clamp'});
  const y = interpolate(frame, r, panY, {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{overflow: 'hidden', ...style}}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          filter: GRADE,
          transform: `scale(${scale}) translate(${x}px, ${y}px)`,
        }}
      />
    </AbsoluteFill>
  );
};

/** Darkens the lower third so body text keeps contrast over any photo. */
export const Scrim: React.FC<{height?: string; opacity?: number; from?: 'bottom' | 'top'}> = ({
  height = '62%',
  opacity = 0.82,
  from = 'bottom',
}) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(to ${from === 'bottom' ? 'top' : 'bottom'}, rgba(10,9,8,${opacity}) 0%, rgba(10,9,8,${opacity * 0.55}) 38%, rgba(10,9,8,0) 100%)`,
      height,
      top: from === 'bottom' ? 'auto' : 0,
      bottom: from === 'bottom' ? 0 : 'auto',
    }}
  />
);

/** Subtle edge vignette — keeps the eye centred, hides phone-camera corner falloff. */
export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.38) 100%)',
    }}
  />
);
