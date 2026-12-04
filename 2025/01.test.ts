import { test } from "vitest";
import S from "./01";

const sample = `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`;

test("part 1", () => {
	S.test1(sample, 3);
});

test("part 2", () => {
	S.test2(sample, 6);
});
