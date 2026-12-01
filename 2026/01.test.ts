import { expect, test } from "vitest";
import Runner from "./01";

const sample = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(186276);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(193050);
});
