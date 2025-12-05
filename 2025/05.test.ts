import { expect, test } from "bun:test";
import Runner from "./05";

const sample = `3-5
10-14
16-20
12-18

1
5
8
11
17
32`;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(3);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(14);
});
