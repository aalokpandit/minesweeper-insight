import type { Cell } from "@/lib/minesweeper";

export type GameStatus = "ready" | "playing" | "won" | "lost";

export function formatElapsedTime(seconds: number): string {
  const elapsed = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;
}

export function elapsedSeconds(startedAt: number, now: number): number {
  return Math.max(0, Math.floor((now - startedAt) / 1000));
}

export function completeBoard(board: Cell[]): { board: Cell[]; status: GameStatus } {
  if (board.some((cell) => cell.revealed && cell.mine)) {
    return { status: "lost", board: board.map((cell) => cell.mine ? { ...cell, revealed: true } : cell) };
  }
  if (board.every((cell) => cell.mine || cell.revealed)) {
    return { status: "won", board: board.map((cell) => cell.mine ? { ...cell, flag: 1 } : cell) };
  }
  return { status: "playing", board };
}

export function correctFlagCount(board: Cell[]): number {
  return board.filter((cell) => cell.mine && cell.flag === 1).length;
}

export function cellMark(cell: Cell, status: GameStatus): "mine" | "flag" | "wrong-flag" | "question" | null {
  if (cell.exploded) return "mine";
  if (status === "lost" && cell.flag === 1) return cell.mine ? "flag" : "wrong-flag";
  if (cell.revealed) return cell.mine ? "mine" : null;
  if (cell.flag === 1) return "flag";
  return cell.flag === 2 ? "question" : null;
}