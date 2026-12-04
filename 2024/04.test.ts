import { test } from "vitest";
import S from "./04";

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
	S.test1(sample, 18);
});

test("part2", () => {
	S.test2(sample, 9);
});
