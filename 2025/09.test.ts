import { expect, test } from "bun:test";
import Runner from "./09";

const sample = `7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3`;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(50);
});

test.todo("part 2", () => {
	expect(new Runner(sample).part2()).toBe(24);
});
