import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {data, FPS, TOTAL_FRAMES} from './config';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Course"
    component={Video}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={data.meta.width}
    height={data.meta.height}
  />
);
