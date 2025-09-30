import { expect, test } from "bun:test";
import Runner from "./07";

const sample = `190: 10 19
3267: 81 40 27
83: 17 5
156: 15 6
7290: 6 8 6 15
161011: 16 10 13
192: 17 8 14
21037: 9 7 18 13
292: 11 6 16 20`;

test("part1", () => {
	expect(new Runner(sample).part1()).toBe(3749);
});

test("part2", () => {
	expect(new Runner(sample).part2()).toBe(11387);
});
