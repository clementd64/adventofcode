import { expect, test } from "vitest";
import run from "./04";

const sample = `MMMSXXMASM
MSAMXMSMSA
AMXSXMAAMM
MSAMASMSMX
XMASAMXAMM
XXAMMXXAMA
SMSMSASXSS
SAXAMASAAA
MAMMMXMMMM
MXMXAXMASX`;

test("part1", () => {
	expect(run.part1(sample)).toBe(18);
});

test("part2", () => {
	expect(run.part2(sample)).toBe(9);
});
