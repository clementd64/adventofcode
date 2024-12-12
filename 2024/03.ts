function part1(input: string): number {
	return [...input.matchAll(/mul\((\d+),(\d+)\)/g)]
		.map((v) => Number(v[1]) * Number(v[2]))
		.reduce((a, v) => a + v);
}

function part2(input: string): number {
	const part = input.split(/(do(?:n't)?\(\))/g);

	let enabled = true;
	let total = 0;
	for (let i = 0; i < part.length; i += 2) {
		if (enabled) {
			total += part1(part[i]);
		}

		enabled = part[i + 1] === "do()";
	}
	return total;
}

export default { part1, part2 } satisfies Day;
