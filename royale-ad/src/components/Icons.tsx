import React from 'react';
import {interpolate, useCurrentFrame, Easing} from 'remotion';

const EASE = Easing.bezier(0.3, 0, 0.2, 1);

/** Strokes each path on in sequence. No fills, no spin, no particles. */
const Stroked: React.FC<{
  delay: number;
  color: string;
  size: number;
  paths: {d?: string; circle?: [number, number, number]; order: number}[];
}> = ({delay, color, size, paths}) => {
  const frame = useCurrentFrame();
  const total = Math.max(...paths.map((p) => p.order)) + 1;

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <g
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths.map((p, i) => {
          const step = 16;
          const start = delay + p.order * (step / total) * 1.6;
          const prog = interpolate(frame - start, [0, 20], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: EASE,
          });
          const common = {
            pathLength: 1,
            strokeDasharray: 1,
            strokeDashoffset: 1 - prog,
          } as React.SVGProps<SVGPathElement>;
          if (p.circle) {
            const [cx, cy, r] = p.circle;
            return <circle key={i} cx={cx} cy={cy} r={r} {...(common as object)} />;
          }
          return <path key={i} d={p.d} {...common} />;
        })}
      </g>
    </svg>
  );
};

export const Icon: React.FC<{name: string; delay: number; color: string; size?: number}> = ({
  name,
  delay,
  color,
  size = 112,
}) => {
  const sets: Record<string, {d?: string; circle?: [number, number, number]; order: number}[]> = {
    // Wi-Fi: three arcs rising, then the dot
    wifi: [
      {d: 'M6 19.5a26 26 0 0 1 36 0', order: 0},
      {d: 'M13 27a16.5 16.5 0 0 1 22 0', order: 1},
      {d: 'M19.5 34.2a7.5 7.5 0 0 1 9 0', order: 2},
      {circle: [24, 40.5, 1.6], order: 3},
    ],
    // Parking: sign outline, then the P
    parking: [
      {d: 'M11 8h26a3 3 0 0 1 3 3v26a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z', order: 0},
      {d: 'M20 34V15h6.5a5.5 5.5 0 0 1 0 11H20', order: 1},
    ],
    // Breakfast: cup, handle, saucer, steam
    breakfast: [
      {d: 'M11 21h22v7a11 11 0 0 1-22 0v-7z', order: 0},
      {d: 'M33 23h3.5a4.5 4.5 0 0 1 0 9H33', order: 1},
      {d: 'M8 41h28', order: 2},
      {d: 'M18 14c0-2 2-2.6 2-4.6M25 14c0-2 2-2.6 2-4.6', order: 3},
    ],
    // 24-hour reception: clock face and hands
    reception: [
      {circle: [24, 24, 16], order: 0},
      {d: 'M24 14v10.6l7 4', order: 1},
    ],
  };

  return <Stroked delay={delay} color={color} size={size} paths={sets[name] ?? []} />;
};
