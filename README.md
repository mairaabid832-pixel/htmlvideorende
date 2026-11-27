# HTML Masterclass: 15-minute animated course (Remotion)

1920x1080, 30 fps, exactly 27,000 frames (15:00). All 48 syllabus headings, 44 scenes, 83 narration segments.
No generated audio: record your own voiceover and drop it in.

## Run
```
npm install
npm run dev          # Remotion Studio: scrub the whole film
npm run typecheck    # TypeScript check
npm run validate     # coverage, frame count, timings, narration pace (strict check: add -- --strict --frames 27000)
npm run render       # out/course.mp4  (H.264, CRF 16)
```
Estimated render time: roughly 1 to 1.5 hours on one CPU core, much less on a modern multi-core machine.
Emoji scene needs an emoji font (macOS/Windows have one; on Linux install fonts-noto-color-emoji).

## Voiceover
1. `python3 scripts/voiceover_kit.py .` writes `voiceover-kit/` (script with timestamps and pace, `cue-sheet.csv`, `captions.srt`, `captions.vtt`).
2. Record your voice (one file per scene, or a single take). Export MP3/WAV.
3. Put it in `public/audio/` and set `voiceover: 'audio/voiceover.mp3'` in `src/data/settings.ts`.
4. Background music: `music: 'audio/music.mp3'` (default null = off). Captions: `showCaptions`. Top timeline: `showProgress`.

## Edit timing or wording
Everything lives in `src/data/course.json` (syllabus, scenes with start/end seconds, narration). Change a number there,
run `npm run validate`, done. Scenes must stay contiguous and end at 900 s.

## Edit lessons
- Live code lessons: `src/data/demos.ts` (the typed code is also what the browser renders; `states` add clicks and JavaScript results).
- Other scene types (trees, anatomy, compare, tab, responsive, URL encode): `src/scenes/index.tsx`.
- Colors and fonts: `src/styles/theme.ts`.

Notes: Projects I-VII are illustrative demos (the syllabus gives only the headings). Outlines in the semantic page are preview annotations only.

## Cloud render (no powerful PC required)
1. Create a GitHub repository and upload the **contents inside `html-course`** to the repository root (including the hidden `.github` folder).
2. Open the repository's **Actions** tab.
3. Select **Render HTML Masterclass** and click **Run workflow**.
4. Wait for the job to finish, open the completed run, and download the `html-masterclass-video` artifact.

The workflow renders on a GitHub-hosted Ubuntu runner. GitHub account usage limits and runner availability apply. The artifact is retained for 7 days.
