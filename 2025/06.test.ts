import { expect, test } from "bun:test";
import Runner from "./06";

const sample = `123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  `;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(4277556);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(3263827);
});
