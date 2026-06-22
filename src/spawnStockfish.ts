// resolve key word?
// new Promise structure?

import { spawn } from "child_process";

export async function spawnStockfish() {
  const testFen = "4r1k1/ppp2pp1/7p/8/1q1rBQP1/3P1P1P/K2N4/3R4 w - - 7 28";

  const stockfish = spawn("stockfish");

  function waitFor(token: string): Promise<string> {
    return new Promise((resolve) => {
      const onData = (data: Buffer) => {
        const output = data.toString();

        if (output.includes(token)) {
          stockfish.stdout.off("data", onData);
          resolve(output);
        }
      };

      stockfish.stdout.on("data", onData);
    });
  }

  stockfish.stderr.on("data", (data) => {
    console.error(`stderr: ${data}`);
  });

  const uciReady = waitFor("uciok");
  stockfish.stdin.write("uci\n");
  await uciReady;

  const engineReady = waitFor("readyok");
  stockfish.stdin.write("isready\n");
  await engineReady;

  console.log("engine is ready");

  const bestMoveResult = waitFor("bestmove");
  stockfish.stdin.write(`position fen ${testFen}\n`);
  stockfish.stdin.write("go depth 10\n");

  const output = await bestMoveResult;

  console.log("got best move");
  console.log(output);

  stockfish.stdin.write("quit\n");
}
