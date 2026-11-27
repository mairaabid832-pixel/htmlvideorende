import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {data, sec} from './config';
import {settings} from './data/settings';
import {sceneRegistry} from './scenes';
import {TopicScene} from './components/TopicScene';
import {Captions} from './components/Captions';
import {ProgressBar} from './components/ProgressBar';
import {AudioLayer} from './components/AudioLayer';
import {colors, fonts} from './styles/theme';

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.15) % 80;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(1200px 700px at 20% 10%, rgba(139,92,246,0.22), transparent 60%), radial-gradient(1000px 700px at 90% 90%, rgba(34,211,238,0.16), transparent 60%), linear-gradient(160deg, ${colors.bg1}, ${colors.bg0})`,
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage: 'linear-gradient(rgba(125,211,252,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,0.05) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          backgroundPosition: `${drift}px ${drift}px`,
        }}
      />
    </AbsoluteFill>
  );
};

/** Fade plus a short mask-wipe so scene changes feel like one continuous film. */
const SceneShell: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const fade = Math.min(12, Math.floor(durationInFrames / 4));
  const opacity = interpolate(frame, [0, fade, durationInFrames - fade, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wipe = interpolate(frame, [0, fade * 2], [0, 100], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity, clipPath: `inset(0 ${100 - wipe}% 0 0)`}}>{children}</AbsoluteFill>;
};

export const Video: React.FC = () => {
  return (
    <AbsoluteFill style={{fontFamily: fonts.sans, color: colors.text}}>
      <Background />
      <AudioLayer />
      {data.scenes.map((scene) => {
        const from = sec(scene.start);
        const duration = sec(scene.end) - from;
        const topics = data.syllabus.filter((t) => scene.covers.includes(t.id));
        const Scene = sceneRegistry[scene.id];
        const subtitle = topics.map((t) => t.title).join('  ·  ');
        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.title}>
            <SceneShell>
              {Scene ? <Scene title={scene.title} subtitle={subtitle || undefined} /> : <TopicScene title={scene.title} topics={topics} />}
            </SceneShell>
          </Sequence>
        );
      })}
      {settings.showProgress ? <ProgressBar /> : null}
      {settings.showCaptions ? <Captions /> : null}
    </AbsoluteFill>
  );
};
