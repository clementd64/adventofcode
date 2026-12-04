import { test } from "vitest";
import S from "./09";

const sample = `2333133121414131402`;

test("part 1", () => {
	S.test1(sample, 1928);
});

test("part 2", () => {
	S.test2(sample, 2858);
});
