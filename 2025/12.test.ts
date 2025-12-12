import { expect, test } from "bun:test";
import Runner from "./12";

const sample = `0:
###
##.
##.

1:
###
##.
.##

2:
.##
###
##.

3:
##.
###
##.

4:
###
#..
###

5:
###
.#.
###

4x4: 0 0 0 0 2 0
12x5: 1 0 1 0 2 2
12x5: 1 0 1 0 3 2`;

test.skip("part 1", () => {
	expect(new Runner(sample).part1()).toBe(2);
});
