import { mkdirSync, writeFileSync } from "fs";

const targetDir = process.env.OUTPUT_DIR || "/output";

const plan = `SEVEN-DAY DESK-BREAK PLAN — 5 min/day, no equipment. Do each day's routine mid-morning or right after lunch. Rule: move gently, never bounce or force; stop if anything hurts sharply.
Day 1 — Neck & shoulders: chin tucks 10x (5 sec hold), shoulder rolls 10x each way, ear-to-shoulder stretch 20 sec/side.
Day 2 — Eyes: 20-20-20 — every 20 min look 20 ft away 20 sec; slow blinks 10x, then look far, near, far 5x.
Day 3 — Spine: seated twist 20 sec/side, cat-cow in chair 8x, stand, reach arms up, fold forward 20 sec.
Day 4 — Hips: seated march 20x, ankle circles 10x/foot, stand, hip circles 10x each way, calf raises 10x.
Day 5 — Hands & wrists: prayer stretch 20 sec, reverse prayer 20 sec, fist-open 10x, finger spreads 10x.
Day 6 — Posture reset: wall angels 8x, chest opener in doorway 20 sec, chin tucks 10x, stand tall 30 sec.
Day 7 — Breathing reset: box breathing 4-4-4-4 x4 rounds, shoulder rolls 10x, full-body stretch 30 sec.`;

const planLines = plan.split("\n");

if (planLines.length !== 8 || !planLines[7].startsWith("Day 7")) {
  throw new Error("plan must cover 7 days");
}

mkdirSync(targetDir, { recursive: true });
writeFileSync(`${targetDir}/entry.txt`, plan, "utf8");
