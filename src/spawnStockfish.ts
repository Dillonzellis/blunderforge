import { spawn } from "child_process";

export function spawnStockfish() {
  const testFen = "4r1k1/ppp2pp1/7p/8/1q1rBQP1/3P1P1P/K2N4/3R4 w - - 7 28";

  const stockfish = spawn("stockfish");

  stockfish.stdout.on("data", (data) => {
    const output = data.toString();
    if (output.includes("uciok")) {
      stockfish.stdin.write("isready\n");
    }

    if (output.includes("readyok")) {
      console.log("engine is ready");

      stockfish.stdin.write(`position fen ${testFen}\n`);
      stockfish.stdin.write("go depth 10\n");
    }

    if (output.includes("bestmove")) {
      console.log("got best move");
      console.log(output);
      stockfish.stdin.write("quit\n");
    }
  });

  stockfish.stderr.on("data", (data) => {
    console.error(`stderr: ${data}`);
  });

  stockfish.stdin.write("uci\n");
}
