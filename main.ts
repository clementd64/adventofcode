if (process.argv.length !== 5) {
	console.error("Usage: main.ts <year> <day> <part>");
	process.exit(1);
}

const pad = (v: string) => v.padStart(2, "0");
const [year, day, part] = process.argv.slice(2) as [string, string, "1" | "2"];

const { default: Class }: { default: BaseConstructor } = await import(
	`./${year}/${pad(day)}.ts`
);

const input = (await Bun.file(`input/${year}/${pad(day)}-${part}.txt`).exists())
	? await Bun.file(`input/${year}/${pad(day)}-${part}.txt`).text()
	: await Bun.file(`input/${year}/${pad(day)}.txt`).text();

const t0 = performance.now();
console.log(
	part === "2" ? new Class(input, 2).part2() : new Class(input, 1).part1(),
);
const t1 = performance.now();
console.error(`took ${t1 - t0}ms`);
