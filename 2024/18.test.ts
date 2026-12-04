import { test } from "vitest";
import S from "./18";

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
	S.test1(sample1, 22);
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
	S.test2(sample2, "6,1");
});
