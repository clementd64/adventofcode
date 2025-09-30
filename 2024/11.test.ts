import { expect, test } from "bun:test";
import Runner from "./11";

test("run", () => {
	expect(new Runner("125 17").compute(6)).toBe(22);
	expect(new Runner("125 17").compute(25)).toBe(55312);
});
