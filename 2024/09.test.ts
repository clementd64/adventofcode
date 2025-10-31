import { expect, test } from "bun:test";
import Runner from "./09";

const sample = `2333133121414131402`;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(1928);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(2858);
});
