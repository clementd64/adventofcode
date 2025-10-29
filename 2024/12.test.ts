import { expect, test } from "bun:test";
import Runner from "./12";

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
	expect(new Runner(sample1).part1()).toBe(140);
	expect(new Runner(sample2).part1()).toBe(772);
	expect(new Runner(sample3).part1()).toBe(1930);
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
	expect(new Runner(sample1).part2()).toBe(80);
	expect(new Runner(sample2).part2()).toBe(436);
	expect(new Runner(sample4).part2()).toBe(236);
	expect(new Runner(sample5).part2()).toBe(368);
	expect(new Runner(sample3).part2()).toBe(1206);
});
