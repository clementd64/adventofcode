/// <reference types="vite/client" />

import { existsSync, readFileSync } from "node:fs";
const puzzles = import.meta.glob<Day>(["/2024/*.ts", "!/*/*.test.ts"], {
	import: "default",
	eager: true,
});

if (process.argv.length !== 5) {
	console.error("Usage: main.ts <year> <day> <part>");
	process.exit(1);
}

const pad = (v: string) => v.padStart(2, "0");
const [year, day, part] = process.argv.slice(2);

function run(exec: Part) {
	const input = existsSync(`input/${year}/${pad(day)}-${part}.txt`)
		? readFileSync(`input/${year}/${pad(day)}-${part}.txt`).toString()
		: readFileSync(`input/${year}/${pad(day)}.txt`).toString();

	const t0 = performance.now();
	console.log(exec(input));
	const t1 = performance.now();
	console.error(`took ${t1 - t0}ms`);
}

const file = `/${year}/${pad(day)}.ts`;
if (file in puzzles) {
	if (part === "2" && puzzles[file].part2 !== undefined) {
		run(puzzles[file].part2);
	} else if (part === "1") {
		run(puzzles[file].part1);
	}
}
