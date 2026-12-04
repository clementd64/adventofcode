import { test } from "vitest";
import S from "./03";

const sample1 =
	"xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))";

test("part1", () => {
	S.test1(sample1, 161);
});

const sample2 =
	"xmul(2,4)&mul[3,7]!^don't()_mul(5,5)+mul(32,64](mul(11,8)undo()?mul(8,5))";

test("part2", () => {
	S.test2(sample2, 48);
});
