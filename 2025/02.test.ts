import { expect, test } from "bun:test";
import Runner from "./02";

const sample = `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,
1698522-1698528,446443-446449,38593856-38593862,565653-565659,
824824821-824824827,2121212118-2121212124`.replaceAll("\n", "");

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(1227775554);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(4174379265);
});
