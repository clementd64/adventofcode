import { $ } from "bun";

if (Bun.argv.length !== 4) {
	console.error("Usage: init.ts <year> <day>");
	process.exit(1);
}

const pad = (v: string) => v.padStart(2, "0");
const [year, day] = process.argv.slice(2).map(pad) as [string, string];

if (await Bun.file(`${year}/${day}.ts`).exists()) {
	console.error("Already exists");
	process.exit(1);
}

await $`mkdir -p ${year} input/${year}`;
await $`touch input/${year}/${day}.txt`;

const template = `import { Base } from "$lib";

export default class extends Base {
	part1(): number {
		return 0;
	}

	part2(): number {
		return 0;
	}
}
`;
await Bun.write(`${year}/${day}.ts`, template);

const testTemplate = `import { expect, test } from "bun:test";
import Runner from "./${day}";

const sample = \`\`;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(0);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(0);
});

`;
await Bun.write(`${year}/${day}.test.ts`, testTemplate);
