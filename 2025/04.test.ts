import { expect, test } from "bun:test";
import Runner from "./04";

const sample = `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.`;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(13);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(43);
});
