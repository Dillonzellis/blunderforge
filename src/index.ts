import { readFileSync } from "node:fs";
import { buildMoveTimeline } from "./buildMoveTimeline";
import { formatTimeline } from "./formatTimeline";
import { analyzeFen } from "./analyzeFen";

async function main() {
  const filepath = process.argv[2];

  if (!filepath) {
    console.error("Usage: pnpm dev <path-to-pgn>");
    process.exit(1);
  }

  const pgn = readFileSync(filepath, "utf-8");
  const timeline = buildMoveTimeline(pgn);

  const movesToAnalyze = timeline.slice(0, 3);

  for (const frame of movesToAnalyze) {
    const result = await analyzeFen(frame.fenBefore);

    console.log(
      `${frame.moveNumber}${frame.color === "white" ? "." : "..."} ${frame.san}`,
    );
    console.log("Best move:", result.bestMove);
    console.log("");
  }
}

// function main() {
//   const filepath = process.argv[2];
//
//   if (!filepath) {
//     console.error("Usage: pnpm dev <path-to-pgn>");
//     process.exit(1);
//   }
//
//   const pgn = readFileSync(filepath, "utf-8");
//   const timeline = buildMoveTimeline(pgn);
//   formatTimeline(timeline);
//
//   const testFen = "4r1k1/ppp2pp1/7p/8/1q1rBQP1/3P1P1P/K2N4/3R4 w - - 7 28";
//   analyzeFen(testFen);
// }
//
// async function main() {
//   const testFen = "4r1k1/ppp2pp1/7p/8/1q1rBQP1/3P1P1P/K2N4/3R4 w - - 7 28";
//
//   const result = await analyzeFen(testFen);
//
//   console.log("Analysis result:", result);
// }

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
