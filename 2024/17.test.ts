import { test } from "vitest";
import S from "./17";

const sample1 = `Register A: 729
Register B: 0
Register C: 0

Program: 0,1,5,4,3,0`;

test("part 1", () => {
	S.test1(sample1, "4,6,3,5,6,3,5,2,1,0");
});

const sample2 = `Register A: 2024
Register B: 0
Register C: 0

Program: 0,3,5,4,3,0`;

test("part 2", () => {
	S.test2(sample2, 117440);
});
