import { test } from "vitest";
import S from "./11";

test("run", () => {
	S.test1("125 17", 22, { iteration: 6 });
	S.test1("125 17", 55312);
});
