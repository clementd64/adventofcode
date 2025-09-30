import { expect, test } from "bun:test";
import Runner from "./02";

const sample = `7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`;

test("part1", () => {
	expect(new Runner(sample).part1()).toBe(2);
});

test("part2", () => {
	expect(new Runner(sample).part2()).toBe(4);
});
