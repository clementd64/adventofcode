import { test } from "vitest";
import S from "./06";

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
	S.test1(sample, 41);
});

test("part2", () => {
	S.test2(sample, 6);
});
