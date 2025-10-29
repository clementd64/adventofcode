import { expect, test } from "bun:test";
import Runner from "./06";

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
	expect(new Runner(sample).part1()).toBe(41);
});

test("part2", () => {
	expect(new Runner(sample).part2()).toBe(6);
});
