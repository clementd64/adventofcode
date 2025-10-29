import { expect, test } from "bun:test";
import Runner from "./03";

const sample1 =
	"xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))";

test("part1", () => {
	expect(new Runner(sample1).part1()).toBe(161);
});

const sample2 =
	"xmul(2,4)&mul[3,7]!^don't()_mul(5,5)+mul(32,64](mul(11,8)undo()?mul(8,5))";

test("part2", () => {
	expect(new Runner(sample2).part2()).toBe(48);
});
