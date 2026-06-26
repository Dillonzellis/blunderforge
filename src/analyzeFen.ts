import { spawn } from "child_process";

type PendingWait = {
  predicate: (line: string) => boolean;
  resolve: (line: string) => void;
};

type EngineResult = {
  bestMove: string;
  ponder?: string;
};

export async function analyzeFen(fen: string): Promise<EngineResult> {
  const stockfish = spawn("stockfish");

  let buffer = "";
  const pendingWaits: PendingWait[] = [];

  function handleLine(line: string) {
    const index = pendingWaits.findIndex((wait) => wait.predicate(line));

    if (index === -1) {
      return;
    }

    const [wait] = pendingWaits.splice(index, 1);
    wait.resolve(line);
  }

  function waitForLine(predicate: (line: string) => boolean): Promise<string> {
    return new Promise((resolve) => {
      pendingWaits.push({ predicate, resolve });
    });
  }

  function parseBestMove(line: string): EngineResult {
    const parts = line.trim().split(/\s+/);

    if (parts[0] !== "bestmove") {
      throw new Error(`Expected bestmove line, got: ${line}`);
    }

    const bestMove = parts[1];

    if (!bestMove) {
      throw new Error(`Could not find best move for line: ${line}`);
    }

    const ponderIndex = parts.indexOf("ponder");

    let ponder: string | undefined;

    if (ponderIndex !== -1) {
      ponder = parts[ponderIndex + 1];

      if (!ponder) {
        throw new Error(`Found ponder token but no ponder move: ${line}`);
      }
    }

    return {
      bestMove,
      ponder,
    };
  }

  stockfish.stdout.on("data", (chunk: Buffer) => {
    buffer += chunk.toString();

    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      const cleanLine = line.trim();

      if (cleanLine.length > 0) {
        handleLine(cleanLine);
      }
    }
  });

  stockfish.stderr.on("data", (data) => {
    console.error(`stderr: ${data}`);
  });

  const uciReady = waitForLine((line) => line === "uciok");
  stockfish.stdin.write("uci\n");
  await uciReady;

  const engineReady = waitForLine((line) => line === "readyok");
  stockfish.stdin.write("isready\n");
  await engineReady;

  console.log("engine is ready");

  const bestMoveReady = waitForLine((line) => line.startsWith("bestmove"));

  stockfish.stdin.write(`position fen ${fen}\n`);
  stockfish.stdin.write("go depth 10\n");

  try {
    const bestMoveLine = await bestMoveReady;
    const result = parseBestMove(bestMoveLine);
    return result;
  } finally {
    stockfish.stdin.write("quit\n");
  }
}
