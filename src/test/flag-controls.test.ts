import { describe, expect, it } from "vitest";
import { toggleCellFlag, type Cell } from "@/lib/minesweeper";

describe("two-state flag controls", () => {
  const hidden: Cell = { mine: false, revealed: false, flag: 0, adj: 1 };

  it("flags an unopened cell", () => {
    expect(toggleCellFlag(hidden).flag).toBe(1);
    expect(hidden.flag).toBe(0);
  });

  it("unflags on the second toggle without a question mark", () => {
    expect(toggleCellFlag(toggleCellFlag(hidden))).toEqual(hidden);
  });

  it("does not mark revealed cells", () => {
    const revealed = { ...hidden, revealed: true };
    expect(toggleCellFlag(revealed)).toBe(revealed);
  });
});