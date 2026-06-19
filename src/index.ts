import { readFileSync } from "node:fs";
import { buildMoveTimeline } from "./buildMoveTimeline";

const filepath = process.argv[2];
const pgn = readFileSync(filepath, "utf-8");

const timeline = buildMoveTimeline(pgn);

for (const frame of timeline) {
  const moveLabel =
    frame.color === "white" ? `${frame.moveNumber}.` : `${frame.moveNumber}...`;

  const suffix = frame.isCheckmate ? " #" : frame.isCheck ? " +" : "";

  console.log(`${moveLabel} ${frame.san}${suffix}`);
  console.log(`Before: ${frame.fenBefore}`);
  console.log(`After:  ${frame.fenAfter}`);
  console.log("");
}
