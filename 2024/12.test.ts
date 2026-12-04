import { test } from "vitest";
import S from "./12";

const sample1 = `AAAA
BBCD
BBCC
EEEC`;

const sample2 = `OOOOO
OXOXO
OOOOO
OXOXO
OOOOO`;

const sample3 = `RRRRIICCFF
RRRRIICCCF
VVRRRCCFFF
VVRCCCJFFF
VVVVCJJCFE
VVIVCCJJEE
VVIIICJJEE
MIIIIIJJEE
MIIISIJEEE
MMMISSJEEE`;

test("part1", () => {
	S.test1(sample1, 140);
	S.test1(sample2, 772);
	S.test1(sample3, 1930);
});

const sample4 = `EEEEE
EXXXX
EEEEE
EXXXX
EEEEE`;

const sample5 = `AAAAAA
AAABBA
AAABBA
ABBAAA
ABBAAA
AAAAAA`;

test("part2", () => {
	S.test2(sample1, 80);
	S.test2(sample2, 436);
	S.test2(sample4, 236);
	S.test2(sample5, 368);
	S.test2(sample3, 1206);
});
