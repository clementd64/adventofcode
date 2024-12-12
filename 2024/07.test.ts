import { expect, test } from "vitest";
import run from "./07";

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
	expect(run.part1(sample)).toBe(3749);
});

test("part2", () => {
	expect(run.part2(sample)).toBe(11387);
});
