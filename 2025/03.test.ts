import { test } from "vitest";
import S from "./03";

const sample = `987654321111111
811111111111119
234234234234278
818181911112111`;

test("part 1", () => {
	S.test1(sample, 357);
});

test("part 2", () => {
	S.test2(sample, 3121910778619);
});
