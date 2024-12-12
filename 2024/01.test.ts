import { expect, test } from "vitest";
import { run1, run2 } from "./01";

const sample = `3   4
4   3
2   5
1   3
3   9
3   3`;

test("part 1", () => {
	expect(run1(sample)).toBe(11);
});

test("part 2", () => {
	expect(run2(sample)).toBe(31);
});
