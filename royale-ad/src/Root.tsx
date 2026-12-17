import React from 'react';
import {Composition} from 'remotion';
import {Ad} from './Ad';
import {DURATION_FRAMES, FPS} from './config';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="AdVertical"
      component={Ad}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{format: 'vertical' as const}}
    />
    <Composition
      id="AdSquare"
      component={Ad}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={1080}
      height={1080}
      defaultProps={{format: 'square' as const}}
    />
  </>
);
