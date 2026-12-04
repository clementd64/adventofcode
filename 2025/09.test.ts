import { test } from "vitest";
import S from "./09";

const sample = `7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3`;

test("part 1", () => {
	S.test1(sample, 50);
});

test.todo("part 2", () => {
	S.test2(sample, 24);
});
