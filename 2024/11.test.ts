import { expect, test } from "vitest";
import S from "./11";

test("run", () => {
	expect(new S("125 17").compute(6)).toBe(22);
	expect(new S("125 17").compute(25)).toBe(55312);
});
