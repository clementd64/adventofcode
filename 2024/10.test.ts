import { test } from "vitest";
import S from "./10";

const sample = `89010123
78121874
87430965
96549874
45678903
32019012
01329801
10456732`;

test("part 1", () => {
	S.test1(sample, 36);
});

test("part 2", () => {
	S.test2(sample, 81);
});
