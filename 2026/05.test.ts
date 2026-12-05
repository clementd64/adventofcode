import { test } from "vitest";
import S from "./05";

const sample = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

test("part 1", () => {
	S.test1(sample, 4268);
});

test("part 2", () => {
	S.test2(sample, 35332647);
});
