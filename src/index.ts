import { readFileSync } from "node:fs";
import { buildMoveTimeline } from "./buildMoveTimeline";
import { formatTimeline } from "./formatTimeline";
import { spawnStockfish } from "./spawnStockfish";

function main() {
  const filepath = process.argv[2];

  if (!filepath) {
    console.error("Usage: pnpm dev <path-to-pgn>");
    process.exit(1);
  }

  const pgn = readFileSync(filepath, "utf-8");
  const timeline = buildMoveTimeline(pgn);
  // formatTimeline(timeline);

  spawnStockfish();
}

main();
