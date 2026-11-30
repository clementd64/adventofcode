import { existsSync } from "node:fs";
import { mkdir, open, writeFile } from "node:fs/promises";

if (process.argv.length !== 4) {
	console.error("Usage: init.ts <year> <day>");
	process.exit(1);
}

const pad = (v: string) => v.padStart(2, "0");
const [year, day] = process.argv.slice(2).map(pad) as [string, string];

if (existsSync(`${year}/${day}.ts`)) {
	console.error("Already exists");
	process.exit(1);
}

await mkdir(year, { recursive: true });
await mkdir(`input/${year}`, { recursive: true });
await (await open(`input/${year}/${day}.txt`, "a")).close();

const template = `import { Base } from "#lib";

export default class extends Base {
	part1(): number {
		return 0;
	}

	part2(): number {
		return 0;
	}
}
`;
await writeFile(`${year}/${day}.ts`, template);

const testTemplate = `import { expect, test } from "vitest";
import Runner from "./${day}";

const sample = \`\`;

test("part 1", () => {
	expect(new Runner(sample).part1()).toBe(0);
});

test("part 2", () => {
	expect(new Runner(sample).part2()).toBe(0);
});

`;
await writeFile(`${year}/${day}.test.ts`, testTemplate);
