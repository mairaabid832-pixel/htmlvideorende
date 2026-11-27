// Switches for the optional layers. Paths are relative to /public.
// Put your recording at public/audio/voiceover.mp3 and set voiceover below.
export const settings = {
  voiceover: null as string | null, // e.g. 'audio/voiceover.mp3'
  music: null as string | null, // e.g. 'audio/music.mp3'  (null = music off)
  musicVolume: 0.1,
  showCaptions: true,
  showProgress: true,
};
