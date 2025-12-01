import { expect, test } from "bun:test";
import Runner from "./01";

const sample = `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(3);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(6);
});
