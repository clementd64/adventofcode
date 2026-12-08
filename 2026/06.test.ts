import { test } from "vitest";
import S from "./06";

test("part 1", () => {
	S.test1(
		`7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`,
		6,
	);
});

test("part 2", () => {
	S.test2(``, 0);
});
