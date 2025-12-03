import { expect, test } from "bun:test";
import Runner from "./03";

const sample = `987654321111111
811111111111119
234234234234278
818181911112111`;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(357);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(3121910778619);
});
