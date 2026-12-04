import { test } from "vitest";
import S from "./05";

const sample = `3-5
10-14
16-20
12-18

1
5
8
11
17
32`;

test("part 1", () => {
	S.test1(sample, 3);
});

test("part 2", () => {
	S.test2(sample, 14);
});
