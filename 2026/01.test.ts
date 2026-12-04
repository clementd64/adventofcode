import { test } from "vitest";
import S from "./01";

const sample = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

test("part 1", () => {
	S.test1(sample, 186276);
});

test("part 2", () => {
	S.test2(sample, 193050);
});
