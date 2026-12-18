// chess-puzzle.mjs — checking the daily chess puzzle with chess.js (docs/daily-games-plan.md, step 3).
// Plain JavaScript; chess.js's Chess class is passed in (makeChess(Chess)), so the same file works in the
// Edge Function (npm:chess.js), in Node (tests, tools/check-chess-puzzles.mjs) and in the browser.
//
// Two kinds of puzzle (puzzles.payload.goal):
//   "mate2"  mate in 2, checked by the computer: any first move that forces mate next move counts (or mates
//            at once), and any mating second move counts. The defender's reply is chosen by the computer:
//            the stored main line if the student played its key, otherwise the reply that leaves the fewest mates.
//   "tactic", "win", "draw" (studies: "… to play and win / draw"): a stored line (puzzle_answers.answer.line, UCI moves: student, reply, student, …, student).
//            The student must play the stored moves, except that when the line ends in mate, any mating
//            final move counts too. Any length, so longer mates work the same way.
// Moves are UCI strings: "e2e4", "e7e8q" (promotion letter q r b n).

const UCI = /^[a-h][1-8][a-h][1-8][qrbn]?$/;
const LINE_GOALS = ["tactic", "win", "draw"];     // the student plays the stored line

export function makeChess(Chess) {
  const toMove = uci => ({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  const uciOf = m => m.from + m.to + (m.promotion || "");

  // play a UCI move; null if it is not legal (chess.js throws on illegal moves)
  function play(game, uci) {
    if (typeof uci !== "string" || !UCI.test(uci)) return null;
    try { return game.move(toMove(uci)); } catch (e) { return null; }
  }

  function matingMoves(game) {
    const out = [];
    for (const m of game.moves({ verbose: true })) {
      game.move(m);
      if (game.isCheckmate()) out.push(uciOf(m));
      game.undo();
    }
    return out;
  }

  // after the attacker's move: does every defence allow a mate next move? (false on stalemate)
  function everyReplyMated(game) {
    const replies = game.moves({ verbose: true });
    if (!replies.length) return false;
    for (const r of replies) {
      game.move(r);
      const ok = matingMoves(game).length > 0;
      game.undo();
      if (!ok) return false;
    }
    return true;
  }

  // the defender's answer after a correct key move
  function chooseReply(game, preferred) {
    if (preferred) {
      const m = play(game, preferred);
      if (m) {
        const ok = matingMoves(game).length > 0;
        game.undo();
        if (ok) return preferred;
      }
    }
    let best = null, fewest = Infinity;
    const replies = game.moves({ verbose: true }).map(uciOf).sort();
    for (const r of replies) {
      play(game, r);
      const n = matingMoves(game).length;
      game.undo();
      if (n < fewest) { fewest = n; best = r; }
    }
    return best;
  }

  /** All first moves that solve a mate in 2 (mate at once, or force mate next move). */
  function mateInTwoKeys(fen) {
    const game = new Chess(fen);
    const keys = [];
    for (const m of game.moves({ verbose: true })) {
      game.move(m);
      if (game.isCheckmate() || everyReplyMated(game)) keys.push(uciOf(m));
      game.undo();
    }
    return keys;
  }

  /**
   * Check the student's moves so far (only their own moves; the replies are worked out again here).
   * puzzle: { fen, goal: "mate2" | "tactic" | "win" | "draw", line?: [uci…] }   moves: [uci…], the last one is the new move
   * @returns {{ kind: "invalid" } | { kind: "wrong" } | { kind: "good", reply: string } | { kind: "solved" }}
   *   invalid = an illegal move or a broken puzzle (no try used; legality is no secret).
   *   Anything else that is not a correct line so far counts as wrong (a try), even when the wrong move is an
   *   earlier one, so sending made-up move lists can't be used to test moves for free.
   */
  function checkMoves(puzzle, moves) {
    if (!Array.isArray(moves) || !moves.length || moves.length > 20) return { kind: "invalid" };
    let game;
    try { game = new Chess(puzzle.fen); } catch (e) { return { kind: "invalid" }; }
    const line = Array.isArray(puzzle.line) ? puzzle.line : null;
    const mateEnd = line ? lineEndsInMate(puzzle.fen, line) : false;

    for (let i = 0; i < moves.length; i++) {
      const last = i === moves.length - 1;
      const m = play(game, moves[i]);
      if (!m) return { kind: "invalid" };
      const mate = game.isCheckmate();
      let correct, done;

      if (puzzle.goal === "mate2") {
        if (i === 0) { correct = mate || everyReplyMated(game); done = mate; }
        else if (i === 1) { correct = mate; done = mate; }
        else return { kind: "wrong" };
      } else if (LINE_GOALS.includes(puzzle.goal) && line && line.length % 2 === 1) {
        const finalIdx = (line.length - 1) / 2;
        if (i > finalIdx) return { kind: "wrong" };
        correct = i === finalIdx && mateEnd ? mate : sameMove(moves[i], line[2 * i]);
        done = i === finalIdx;
      } else {
        return { kind: "invalid" };                       // unknown goal or a broken line
      }

      if (!correct) return { kind: "wrong" };
      if (done) return last ? { kind: "solved" } : { kind: "wrong" };

      // the defender answers
      const reply = puzzle.goal === "mate2" ? chooseReply(game, line && sameMove(moves[0], line[0]) ? line[1] : null) : line[2 * i + 1];
      if (!reply || !play(game, reply)) return { kind: "invalid" };
      if (last) return { kind: "good", reply };
    }
    return { kind: "invalid" };
  }

  function sameMove(a, b) {
    return typeof a === "string" && a === b;
  }

  function lineEndsInMate(fen, line) {
    const game = new Chess(fen);
    for (const u of line) if (!play(game, u)) return false;
    return game.isCheckmate();
  }

  /**
   * Check a puzzle before it goes into the database (tools/check-chess-puzzles.mjs).
   * line may be given in UCI or SAN ("Qh5+"); it comes back as UCI.
   * @returns {{ ok: boolean, errors: string[], warnings: string[], toMove: "w"|"b", line: string[]|null, san: string[]|null, keys?: string[] }}
   */
  function validate({ fen, goal, line }) {
    const errors = [], warnings = [];
    let game;
    try { game = new Chess(fen); } catch (e) { return { ok: false, errors: ["FEN არასწორია: " + e.message], warnings, toMove: null, line: null, san: null }; }
    if (game.isGameOver()) errors.push("პოზიციაში თამაში უკვე დასრულებულია");
    const toMoveSide = game.turn();

    // line: UCI or SAN → UCI, and SAN for showing
    let uciLine = null, san = null;
    if (line && line.length) {
      uciLine = []; san = [];
      const g = new Chess(fen);
      for (const x of line) {
        let m = null;
        if (UCI.test(x)) m = play(g, x);
        else { try { m = g.move(x); } catch (e) { m = null; } }
        if (!m) { errors.push(`სვლა „${x}“ ამ პოზიციაში არ შეიძლება`); uciLine = null; san = null; break; }
        uciLine.push(uciOf(m)); san.push(m.san);
      }
    }

    let keys;
    if (goal === "mate2") {
      keys = mateInTwoKeys(fen);
      if (!keys.length) errors.push("ეს არ არის შამათი 2 სვლაში: არცერთი პირველი სვლა არ აიძულებს შამათს");
      if (matingMoves(new Chess(fen)).length) warnings.push("აქ შამათი 1 სვლაშიც არის (ძალიან მარტივია)");
      if (keys.length > 1) warnings.push(`რამდენიმე სწორი პირველი სვლაა: ${keys.join(", ")} (ყველა ჩაითვლება)`);
      if (uciLine && !keys.includes(uciLine[0])) errors.push(`შენახული ხაზის პირველი სვლა (${uciLine[0]}) შამათს არ აიძულებს`);
    } else if (LINE_GOALS.includes(goal)) {
      if (!uciLine) errors.push("ამ ამოცანას სჭირდება ამოხსნის ხაზი (line:)");
      else if (uciLine.length % 2 === 0) errors.push("ხაზი მოსწავლის სვლით უნდა მთავრდებოდეს (კენტი რაოდენობის სვლა)");
    } else {
      errors.push(`goal უნდა იყოს "mate2", "win", "draw" ან "tactic"`);
    }
    return { ok: !errors.length, errors, warnings, toMove: toMoveSide, line: uciLine, san, keys };
  }

  return { checkMoves, mateInTwoKeys, validate, matingMoves, play };
}
