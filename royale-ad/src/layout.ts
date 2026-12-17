import {SAFE} from './config';

export type Format = 'vertical' | 'square';

export type Layout = {
  width: number;
  height: number;
  padLeft: number;
  padRight: number;
  safeTop: number;
  safeBottom: number;
  contentWidth: number;
  align: 'left' | 'center';
  headline: number;
  subhead: number;
  body: number;
  eyebrow: number;
  caption: number;
  /** Branch name size — the square's columns are narrow, so it differs. */
  branchName: number;
  iconSize: number;
  /** Branch split: 'rows' stacks top/bottom, 'cols' sits side by side. */
  split: 'rows' | 'cols';
};

export const LAYOUTS: Record<Format, Layout> = {
  vertical: {
    width: 1080,
    height: 1920,
    padLeft: SAFE.left,
    padRight: SAFE.right,
    safeTop: SAFE.top,
    safeBottom: SAFE.bottom,
    contentWidth: 1080 - SAFE.left - SAFE.right, // 840
    align: 'left',
    headline: 104,
    subhead: 72,
    body: 52,
    eyebrow: 48,
    caption: 60,
    branchName: 82,
    iconSize: 172,
    split: 'rows',
  },
  square: {
    width: 1080,
    height: 1080,
    padLeft: 80,
    padRight: 80,
    safeTop: 90,
    safeBottom: 110,
    contentWidth: 920,
    align: 'center',
    headline: 100,
    subhead: 64,
    body: 50,
    eyebrow: 46,
    caption: 56,
    branchName: 56,
    iconSize: 150,
    split: 'cols',
  },
};
