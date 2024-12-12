import { expect, test } from "vitest";
import run from "./12";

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
	expect(run.part1(sample1)).toBe(140);
	expect(run.part1(sample2)).toBe(772);
	expect(run.part1(sample3)).toBe(1930);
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
	expect(run.part2(sample1)).toBe(80);
	expect(run.part2(sample2)).toBe(436);
	expect(run.part2(sample4)).toBe(236);
	expect(run.part2(sample5)).toBe(368);
	expect(run.part2(sample3)).toBe(1206);
});
