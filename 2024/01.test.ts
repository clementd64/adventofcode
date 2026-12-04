import { test } from "vitest";
import S from "./01";

const sample = `3   4
4   3
2   5
1   3
3   9
3   3`;

test("part 1", () => {
	S.test1(sample, 11);
});

test("part 2", () => {
	S.test2(sample, 31);
});
