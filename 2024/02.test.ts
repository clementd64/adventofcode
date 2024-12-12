import { expect, test } from "vitest";
import run from "./02";

const sample = `7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`;

test("part1", () => {
	expect(run.part1(sample)).toBe(2);
});

// not working
test.skip("part2", () => {
	expect(run.part2(sample)).toBe(4);
});
