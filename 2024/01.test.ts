import { expect, test } from "bun:test";
import Runner from "./01";

const sample = `3   4
4   3
2   5
1   3
3   9
3   3`;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(11);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(31);
});
