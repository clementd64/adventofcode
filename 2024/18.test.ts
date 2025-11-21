import { expect, test } from "bun:test";
import Runner from "./18";

const sample1 = `5,4
4,2
4,5
3,0
2,1
6,3
2,4
1,5
0,6
3,3
2,6
5,1`;

test("part 1", () => {
	expect(new Runner(sample1).part1()).toBe(22);
});

const sample2 = `5,4
4,2
4,5
3,0
2,1
6,3
2,4
1,5
0,6
3,3
2,6
5,1
1,2
5,5
2,5
6,5
1,4
0,4
6,4
1,1
6,1
1,0
0,5
1,6
2,0`;

test("part 2", () => {
	expect(new Runner(sample2).part2()).toBe("6,1");
});
