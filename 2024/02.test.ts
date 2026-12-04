import { test } from "vitest";
import S from "./02";

const sample = `7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`;

test("part1", () => {
	S.test1(sample, 2);
});

test("part2", () => {
	S.test2(sample, 4);
});
