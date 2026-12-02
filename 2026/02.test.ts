import { expect, test } from "vitest";
import Runner from "./02";

test("part 1", () => {
	expect(new Runner("obbvb").part1()).toBe(16);
	expect(new Runner("roygbv").part1()).toBe(11);
	expect(new Runner("vbgyor").part1()).toBe(30);
	expect(new Runner("vvvvvv").part1()).toBe(35);
});

test("part 2", () => {
	expect(new Runner("rybryb").part2()).toBe(32);
	expect(new Runner("vrvbvg").part2()).toBe(33);
	expect(new Runner("groovyyoyo").part2()).toBe(55);
	expect(new Runner("roygbvroygbvroygbv").part2()).toBe(103);
});
