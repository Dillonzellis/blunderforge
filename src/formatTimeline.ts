import { MoveFrame } from "./buildMoveTimeline";

export function formatTimeline(timeline: MoveFrame[]) {
  for (const frame of timeline) {
    const moveLabel =
      frame.color === "white"
        ? `${frame.moveNumber}.`
        : `${frame.moveNumber}...`;

    const suffix = frame.isCheckmate ? " #" : frame.isCheck ? " +" : "";

    console.log(`${moveLabel} ${frame.san}${suffix}`);
    console.log(`Before: ${frame.fenBefore}`);
    console.log(`After:  ${frame.fenAfter}`);
    console.log("");
  }
}
