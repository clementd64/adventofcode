import { test } from "vitest";
import S from "./06";

const sample = `123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  `;

test("part 1", () => {
	S.test1(sample, 4277556);
});

test("part 2", () => {
	S.test2(sample, 3263827);
});
