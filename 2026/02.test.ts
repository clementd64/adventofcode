import { test } from "vitest";
import S from "./02";

test("part 1", () => {
	S.test1("obbvb", 16);
	S.test1("roygbv", 11);
	S.test1("vbgyor", 30);
	S.test1("vvvvvv", 35);
});

test("part 2", () => {
	S.test2("rybryb", 32);
	S.test2("vrvbvg", 33);
	S.test2("groovyyoyo", 55);
	S.test2("roygbvroygbvroygbv", 103);
});
