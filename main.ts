/// <reference types="vite/client" />

import { existsSync, readFileSync } from "node:fs";
const puzzles = import.meta.glob<Day | BaseConstructor>(
	["/2024/*.ts", "!/*/*.test.ts"],
	{
		import: "default",
		eager: true,
	},
);

if (process.argv.length !== 5) {
	console.error("Usage: main.ts <year> <day> <part>");
	process.exit(1);
}

const pad = (v: string) => v.padStart(2, "0");
const [year, day, part] = process.argv.slice(2);

const file = `/${year}/${pad(day)}.ts`;
if (file in puzzles && (part === "1" || part === "2")) {
	const input = existsSync(`input/${year}/${pad(day)}-${part}.txt`)
		? readFileSync(`input/${year}/${pad(day)}-${part}.txt`).toString()
		: readFileSync(`input/${year}/${pad(day)}.txt`).toString();

	let run: () => unknown;

	if (typeof puzzles[file] === "function") {
		const c = new puzzles[file](input);
		run = part === "2" ? c.part2.bind(c) : c.part1.bind(c);
	} else {
		run =
			part === "2" && puzzles[file].part2 !== undefined
				? puzzles[file].part2.bind(undefined, input)
				: puzzles[file].part1.bind(undefined, input);
	}

	const t0 = performance.now();
	console.log(run());
	const t1 = performance.now();
	console.error(`took ${t1 - t0}ms`);
}
