import { expect, test } from "vitest";
import run from "./03";

const sample1 =
	"xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))";

test("part1", () => {
	expect(run.part1(sample1)).toBe(161);
});

const sample2 =
	"xmul(2,4)&mul[3,7]!^don't()_mul(5,5)+mul(32,64](mul(11,8)undo()?mul(8,5))";

test("part2", () => {
	expect(run.part2(sample2)).toBe(48);
});
