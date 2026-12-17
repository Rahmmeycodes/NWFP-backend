import React from 'react';
import {interpolate, useCurrentFrame, Easing} from 'remotion';

const EASE = Easing.bezier(0.22, 1, 0.36, 1);

type Props = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
  lineHeight?: number;
  distance?: number;
};

/** A single line revealed by a mask sliding up from beneath it.
 *  The wrapper clips; the inner element travels. No fade-only reveals. */
export const MaskedLine: React.FC<Props> = ({
  children,
  delay = 0,
  duration = 22,
  style,
  lineHeight = 1.06,
  distance = 100,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE,
  });
  const y = (1 - p) * distance;

  return (
    <span style={{display: 'block', overflow: 'hidden', paddingBottom: '0.12em'}}>
      <span
        style={{
          display: 'block',
          lineHeight,
          transform: `translateY(${y}%)`,
          opacity: interpolate(p, [0, 0.25], [0, 1], {extrapolateRight: 'clamp'}),
          ...style,
        }}
      >
        {children}
      </span>
    </span>
  );
};

/** Fade + small rise, for supporting text that should not compete. */
export const RiseIn: React.FC<Props & {rise?: number}> = ({
  children,
  delay = 0,
  duration = 24,
  rise = 26,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE,
  });
  return (
    <div style={{transform: `translateY(${(1 - p) * rise}px)`, opacity: p, ...style}}>
      {children}
    </div>
  );
};

/** Hairline rule that draws out from the left. */
export const GoldRule: React.FC<{
  delay?: number;
  duration?: number;
  width: number;
  color: string;
  thickness?: number;
}> = ({delay = 0, duration = 26, width, color, thickness = 2}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE,
  });
  return <div style={{width: width * p, height: thickness, background: color, borderRadius: thickness}} />;
};
