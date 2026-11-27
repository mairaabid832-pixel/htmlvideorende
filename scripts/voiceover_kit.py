#!/usr/bin/env python3
"""Build the voiceover kit from src/data/course.json.

Writes to <out> (default ./voiceover-kit):
  narration-script.md   timestamped script by scene, with word counts and pace, to read while recording
  cue-sheet.csv         one row per segment (start, end, scene, words, wpm, text) for editing in a spreadsheet
  captions.srt / .vtt   caption files (long segments are split into short, readable cues)

Usage: python3 scripts/voiceover_kit.py [project_dir] [--out DIR] [--max-words 11]
Edit narration in course.json and re-run; the video's built-in captions read the same file.
"""
import argparse, csv, json, re
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument("project", nargs="?", default=".")
ap.add_argument("--out", default="voiceover-kit")
ap.add_argument("--max-words", type=int, default=11)
args = ap.parse_args()

c = json.loads((Path(args.project) / "src/data/course.json").read_text(encoding="utf-8"))
scenes = {s["id"]: s for s in c["scenes"]}
syl = {t["id"]: t["title"] for t in c["syllabus"]}
out = Path(args.out); out.mkdir(parents=True, exist_ok=True)

mmss = lambda t: f"{int(t//60):02d}:{int(t%60):02d}"
def stamp(t, sep):
    ms = round(t * 1000)
    return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d}{sep}{ms%1000:03d}"
words = lambda t: len(re.findall(r"\S+", t))

# ---- script ----------------------------------------------------------------
lines = [f"# {c['meta']['title']} - narration script", "",
         f"Total length {mmss(c['meta']['durationSeconds'])}. Aim for a calm, steady pace (about 130-150 words per minute).",
         "Pause briefly at each timestamp; the picture changes there.", ""]
total_words = 0
for s in c["scenes"]:
    lines += [f"## {mmss(s['start'])}-{mmss(s['end'])}  {s['title']}",
              "Topics: " + ", ".join(syl.get(i, str(i)) for i in s["covers"]), ""]
    segs = [n for n in c["narration"] if n["scene"] == s["id"]]
    if not segs:
        lines += ["_(no narration written yet)_", ""]
    for n in segs:
        w = words(n["text"]); total_words += w
        wpm = w / (n["end"] - n["start"]) * 60
        lines += [f"**[{mmss(n['start'])}]** ({n['end']-n['start']:.0f}s, {w} words, {wpm:.0f} wpm)", n["text"], ""]
lines += ["---", f"Total words: {total_words}"]
(out / "narration-script.md").write_text("\n".join(lines), encoding="utf-8")

# ---- cue sheet ---------------------------------------------------------------
with open(out / "cue-sheet.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["start_s", "end_s", "scene", "words", "wpm", "text"])
    for n in c["narration"]:
        k = words(n["text"])
        w.writerow([n["start"], n["end"], n["scene"], k, round(k / (n["end"] - n["start"]) * 60), n["text"]])

# ---- captions ----------------------------------------------------------------
def chunks(text, limit):
    toks = text.split()
    parts, cur = [], []
    for t in toks:
        cur.append(t)
        if len(cur) >= limit or (t[-1] in ".,;:?!" and len(cur) >= max(4, limit // 2)):
            parts.append(" ".join(cur)); cur = []
    if cur:
        if parts and len(cur) < 3:
            parts[-1] += " " + " ".join(cur)
        else:
            parts.append(" ".join(cur))
    return parts

cues = []
for n in c["narration"]:
    parts = chunks(n["text"], args.max_words)
    weights = [max(1, len(p)) for p in parts]
    span, t = n["end"] - n["start"], n["start"]
    for p, wgt in zip(parts, weights):
        d = span * wgt / sum(weights)
        cues.append((t, t + d, p)); t += d

srt = []
for i, (a, b, p) in enumerate(cues, 1):
    srt += [str(i), f"{stamp(a, ',')} --> {stamp(b, ',')}", p, ""]
(out / "captions.srt").write_text("\n".join(srt), encoding="utf-8")
vtt = ["WEBVTT", ""]
for a, b, p in cues:
    vtt += [f"{stamp(a, '.')} --> {stamp(b, '.')}", p, ""]
(out / "captions.vtt").write_text("\n".join(vtt), encoding="utf-8")

print(f"wrote {out}/ : narration-script.md, cue-sheet.csv, captions.srt, captions.vtt ({len(cues)} cues, {total_words} words)")
