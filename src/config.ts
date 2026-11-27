import course from './data/course.json';

export type SyllabusItem = {id: number; part: string; title: string};
export type SceneDef = {id: string; title: string; start: number; end: number; covers: number[]};
export type NarrationSeg = {scene: string; start: number; end: number; text: string};
export type Course = {
  meta: {title: string; fps: number; width: number; height: number; durationSeconds: number};
  syllabus: SyllabusItem[];
  scenes: SceneDef[];
  narration: NarrationSeg[];
};

export const data = course as Course;
export const FPS = data.meta.fps;
export const TOTAL_FRAMES = Math.round(data.meta.durationSeconds * FPS);
export const sec = (s: number) => Math.round(s * FPS);
