import { expect, test } from "vitest";
import Runner from "./04";

test("part 1", () => {
	expect(new Runner("rgbrgbrgbr").part1()).toBe(3);
	expect(new Runner("?rv").part1()).toBe(2);
	expect(new Runner("o??v???y").part1()).toBe(5);
	expect(new Runner("??bg?v??").part1()).toBe(4);
	expect(new Runner("??b?????").part1()).toBe(1);
	expect(new Runner("???").part1()).toBe(1);
	expect(
		new Runner(`rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`).part1(),
	).toBe(16);
});

test("part 2", () => {
	expect(new Runner("").part2()).toBe(0);
});
