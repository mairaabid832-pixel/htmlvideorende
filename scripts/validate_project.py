#!/usr/bin/env python3
"""Validate a course-video project against its single source of truth, src/data/course.json.

Errors (exit 1): wrong total frames, gaps/overlaps between scenes, uncovered or unknown syllabus
ids, narration outside its scene or overlapping.
Warnings: narration too fast/slow, long silent gaps, TODO text, topic never named in narration,
topics squeezed into too little screen time, scenes with no narration.

Usage: python3 scripts/validate_project.py [project_dir] [--frames N] [--strict] [--wpm 150]
--strict turns warnings into errors (use before the final render).
"""
import argparse, json, re, sys
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument("project", nargs="?", default=".")
ap.add_argument("--frames", type=int, help="required total frames (default: durationSeconds * fps)")
ap.add_argument("--strict", action="store_true")
ap.add_argument("--wpm", type=float, default=150, help="target narration pace in words per minute")
ap.add_argument("--min-topic-seconds", type=float, default=6.0)
args = ap.parse_args()

path = Path(args.project) / "src" / "data" / "course.json"
if not path.exists():
    sys.exit(f"not found: {path}")
c = json.loads(path.read_text(encoding="utf-8"))
meta, syl, scenes, narr = c["meta"], c["syllabus"], c["scenes"], c["narration"]
fps = meta["fps"]
errors, warns = [], []
E, W = errors.append, warns.append

# ---- duration -------------------------------------------------------------
total = round(meta["durationSeconds"] * fps)
if args.frames and total != args.frames:
    E(f"total frames {total} != required {args.frames}")
if (meta["width"], meta["height"], fps) != (1920, 1080, 30):
    W(f"format is {meta['width']}x{meta['height']} @ {fps}fps (the default brief is 1920x1080 @ 30)")

# ---- scenes: ordered, contiguous, fills the whole video --------------------
frames = lambda s: round(s * fps)
prev_end = 0
ids = set()
for s in scenes:
    if s["id"] in ids:
        E(f"duplicate scene id '{s['id']}'")
    ids.add(s["id"])
    if frames(s["start"]) != prev_end:
        kind = "gap" if frames(s["start"]) > prev_end else "overlap"
        E(f"{kind} before scene '{s['id']}': starts at frame {frames(s['start'])}, previous ended at {prev_end}")
    if s["end"] <= s["start"]:
        E(f"scene '{s['id']}' has non-positive length")
    prev_end = frames(s["end"])
if prev_end != total:
    E(f"scenes end at frame {prev_end}, video is {total} frames")

# ---- syllabus coverage -----------------------------------------------------
all_ids = {t["id"] for t in syl}
covered = {}
for s in scenes:
    for i in s["covers"]:
        if i not in all_ids:
            E(f"scene '{s['id']}' covers unknown syllabus id {i}")
        covered.setdefault(i, []).append(s["id"])
for t in syl:
    if t["id"] not in covered:
        E(f"syllabus topic {t['id']} '{t['title']}' is not covered by any scene")

# ---- screen time per topic -------------------------------------------------
for s in scenes:
    n = max(1, len(s["covers"]))
    per = (s["end"] - s["start"]) / n
    if per < args.min_topic_seconds:
        W(f"scene '{s['id']}': {per:.1f}s per topic ({n} topics in {s['end']-s['start']}s) is below {args.min_topic_seconds}s")

# ---- narration -------------------------------------------------------------
by_id = {s["id"]: s for s in scenes}
words = lambda t: len(re.findall(r"\S+", t))
last_end = {}
for k, n in enumerate(narr):
    sc = by_id.get(n["scene"])
    tag = f"narration[{k}] ({n['scene']} {n['start']}-{n['end']}s)"
    if not sc:
        E(f"{tag}: unknown scene"); continue
    if n["start"] < sc["start"] or n["end"] > sc["end"]:
        E(f"{tag}: outside its scene ({sc['start']}-{sc['end']}s)")
    if n["end"] <= n["start"]:
        E(f"{tag}: non-positive length"); continue
    if re.search(r"\bTODO\b|\bTBD\b|lorem", n["text"], re.I):
        W(f"{tag}: placeholder text")
    wps = words(n["text"]) / (n["end"] - n["start"])
    target = args.wpm / 60
    if wps > target * 1.15:
        W(f"{tag}: {wps*60:.0f} wpm is too fast for learners (target ~{args.wpm:.0f})")
    elif wps < target * 0.45:
        W(f"{tag}: {wps*60:.0f} wpm leaves long silence")
    if last_end.get("t") is not None and n["start"] < last_end["t"]:
        E(f"{tag}: overlaps previous segment")
    if last_end.get("t") is not None and n["start"] - last_end["t"] > 8:
        W(f"{tag}: {n['start']-last_end['t']:.0f}s of silence before it")
    last_end["t"] = n["end"]

spoken = {}
for n in narr:
    spoken.setdefault(n["scene"], []).append(n["text"].lower())
for s in scenes:
    if s["id"] not in spoken:
        W(f"scene '{s['id']}' has no narration")
        continue
    blob = " ".join(spoken[s["id"]])
    for i in s["covers"]:
        t = next((x for x in syl if x["id"] == i), None)
        if not t:
            continue
        title = t["title"].lower()
        short = re.sub(r"^(html|css)\s+", "", title)
        short = re.sub(r"\bvs\b\.?", "vs", short)
        if title not in blob and short not in blob and short.replace("&", "and") not in blob:
            W(f"topic {i} '{t['title']}' is never named in the narration of scene '{s['id']}'")

# ---- report ----------------------------------------------------------------
print(f"{len(syl)} topics, {len(scenes)} scenes, {total} frames ({total/fps:.1f}s), {len(narr)} narration segments")
for m in errors: print("ERROR  ", m)
for m in warns:  print("warning", m)
bad = errors or (args.strict and warns)
print("FAIL" if bad else "OK", f"({len(errors)} errors, {len(warns)} warnings)")
sys.exit(1 if bad else 0)
