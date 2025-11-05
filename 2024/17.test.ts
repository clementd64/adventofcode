import { expect, test } from "bun:test";
import Runner from "./17";

const sample1 = `Register A: 729
Register B: 0
Register C: 0

Program: 0,1,5,4,3,0`;

test("part 1", () => {
	expect(new Runner(sample1).part1()).toBe("4,6,3,5,6,3,5,2,1,0");
});

const sample2 = `Register A: 2024
Register B: 0
Register C: 0

Program: 0,3,5,4,3,0`;

test("part 2", () => {
	expect(new Runner(sample2).part2()).toBe(117440);
});
