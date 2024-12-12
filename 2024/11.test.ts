import { expect, test } from "vitest";
import { run } from "./11";

test("run", () => {
	expect(run("125 17", 6)).toBe(22);
	expect(run("125 17", 25)).toBe(55312);
});
