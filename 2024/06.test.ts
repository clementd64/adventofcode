import { expect, test } from "vitest";
import run from "./06";

const sample = `....#.....
.........#
..........
..#.......
.......#..
..........
.#..^.....
........#.
#.........
......#...`;

test("part1", () => {
	expect(run.part1(sample)).toBe(41);
});

test("part2", () => {
	expect(run.part2(sample)).toBe(6);
});
