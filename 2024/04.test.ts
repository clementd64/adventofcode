import { expect, test } from "bun:test";
import Runner from "./04";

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
	expect(new Runner(sample).part1()).toBe(18);
});

test("part2", () => {
	expect(new Runner(sample).part2()).toBe(9);
});
