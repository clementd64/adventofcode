import { test } from "vitest";
import S from "./04";

const sample = `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.`;

test("part 1", () => {
	S.test1(sample, 13);
});

test("part 2", () => {
	S.test2(sample, 43);
});
