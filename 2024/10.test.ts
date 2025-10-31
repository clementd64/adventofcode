import { expect, test } from "bun:test";
import Runner from "./10";

const sample = `89010123
78121874
87430965
96549874
45678903
32019012
01329801
10456732`;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(36);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(81);
});
