import { describe, it, expect } from "vitest";
import { overallBand, countWords } from "@/data/mock";

describe("overallBand", () => {
  it("rounds average to nearest half band, .25 and .75 up", () => {
    expect(overallBand([7.5, 7, 6, 6.5])).toBe(7); // 6.75 -> 7
    expect(overallBand([6.5, 6.5, 5, 7])).toBe(6.5); // 6.25 -> 6.5
    expect(overallBand([6, 6, 6, 6.5])).toBe(6); // 6.125 -> 6
  });
});
describe("countWords", () => {
  it("counts whitespace-separated words", () => {
    expect(countWords("  Hello   world\nagain ")).toBe(3);
    expect(countWords("")).toBe(0);
  });
});
