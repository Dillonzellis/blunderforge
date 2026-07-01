import { MoveFrame } from "./buildMoveTimeline";

// {
//   moveNumber: 1,
//   color: "white",
//   san: "e4",
//   fenBefore: "...",
//   fenAfter: "...",
//   isCheck: false,
//   isCheckmate: false,
//   engine: {
//     bestMove: "e2e4",
//     ponder: "e7e5"
//   }
// }

// loop over MoveFrame[]
// analyze frame.fenBefore
// return new object with ...frame and engine result

interface EngineResult {}

export type AnalyzedMove = MoveFrame & {
  engine: EngineResult;
};
