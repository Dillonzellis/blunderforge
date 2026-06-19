import { Chess } from "chess.js";

export type MoveFrame = {
  moveNumber: number;
  color: "white" | "black";
  san: string;
  fenBefore: string;
  fenAfter: string;
  isCheck: boolean;
  isCheckmate: boolean;
};

export function buildMoveTimeline(pgn: string): MoveFrame[] {
  const loadedGame = new Chess();

  loadedGame.loadPgn(pgn);

  const moves = loadedGame.history();
  const replayGame = new Chess();

  return moves.map((san, idx) => {
    const fenBefore = replayGame.fen();
    const move = replayGame.move(san);

    if (!move) {
      throw new Error(`Invalid move at index ${idx}: ${san}`);
    }

    const fenAfter = replayGame.fen();

    return {
      moveNumber: Math.floor(idx / 2) + 1,
      color: idx % 2 === 0 ? "white" : "black",
      san,
      fenBefore,
      fenAfter,
      isCheck: replayGame.isCheck(),
      isCheckmate: replayGame.isCheckmate(),
    };
  });
}
