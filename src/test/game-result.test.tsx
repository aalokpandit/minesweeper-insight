import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useGameTimer } from "@/hooks/use-game-timer";
import { cellMark, completeBoard, correctFlagCount, formatElapsedTime, type GameStatus } from "@/lib/game-result";
import type { Cell } from "@/lib/minesweeper";

describe("minutes and seconds", () => {
  it.each([[0, "00:00"], [59, "00:59"], [60, "01:00"], [65, "01:05"], [1000, "16:40"], [6000, "100:00"]] as const)("formats %i seconds as %s", (seconds, expected) => {
    expect(formatElapsedTime(seconds)).toBe(expected);
  });
  afterEach(() => vi.useRealTimers());
  it.each(["won", "lost"] as const)("freezes the final clock time on %s and resets for a new game", (endStatus) => {
    vi.useFakeTimers();
    vi.setSystemTime(10_000);
    const { result, rerender, unmount } = renderHook(({ status }: { status: GameStatus }) => useGameTimer(status), { initialProps: { status: "ready" as GameStatus } });
    expect(result.current).toBe(0);
    rerender({ status: "playing" });
    act(() => vi.advanceTimersByTime(65_000));
    expect(result.current).toBe(65);
    // A clock jump between repaints must still be captured at the end.
    vi.setSystemTime(76_100);
    rerender({ status: endStatus });
    expect(result.current).toBe(66);
    act(() => vi.advanceTimersByTime(20_000));
    expect(result.current).toBe(66);
    rerender({ status: "ready" });
    expect(result.current).toBe(0);
    rerender({ status: "playing" });
    act(() => vi.advanceTimersByTime(1000_000));
    expect(result.current).toBe(1000);
    unmount();
  });
});

describe("end-of-game mine and flag rules", () => {
  const correct: Cell = { mine: true, revealed: false, flag: 1, adj: 0 };
  const unflagged: Cell = { mine: true, revealed: false, flag: 0, adj: 0 };
  const exploded: Cell = { mine: true, revealed: true, flag: 0, adj: 0, exploded: true };
  const wrong: Cell = { mine: false, revealed: false, flag: 1, adj: 1 };
  it("retains correct mine flags after a loss", () => {
    const result = completeBoard([correct, exploded]);
    expect(result.status).toBe("lost");
    expect(result.board[0]?.flag).toBe(1);
    const cell = result.board[0];
    if (!cell) throw new Error("Missing flagged mine");
    expect(cellMark(cell, result.status)).toBe("flag");
  });
  it("reveals all unflagged mines after a loss", () => {
    const result = completeBoard([unflagged, exploded]);
    expect(result.board[0]?.revealed).toBe(true);
    const cell = result.board[0];
    if (!cell) throw new Error("Missing mine");
    expect(cellMark(cell, result.status)).toBe("mine");
  });
  it("distinguishes the exploded mine from correct flags", () => {
    expect(cellMark(exploded, "lost")).toBe("mine");
    expect(completeBoard([correct, exploded]).board[1]?.exploded).toBe(true);
  });
  it("marks incorrect flags separately", () => {
    expect(cellMark(wrong, "lost")).toBe("wrong-flag");
  });
  it("counts only correctly flagged mines", () => {
    expect(correctFlagCount([correct, unflagged, exploded, wrong])).toBe(1);
  });
  it("still flags every mine on completion", () => {
    const result = completeBoard([unflagged, { mine: false, revealed: true, flag: 0, adj: 1 }]);
    expect(result.status).toBe("won");
    expect(result.board[0]?.flag).toBe(1);
    const cell = result.board[0];
    if (!cell) throw new Error("Missing mine");
    expect(cellMark(cell, result.status)).toBe("flag");
  });
});