function isSafe(levels: number[], min: number, max: number): boolean {
	for (let i = 1; i < levels.length; i++) {
		const delta = levels[i] - levels[i - 1];
		if (delta < min || delta > max) {
			return false;
		}
	}
	return true;
}

export function part1(input: string): number {
	let safe = 0;

	for (const line of input.split("\n")) {
		const levels = line.split(" ").map(Number);
		if (levels[0] > levels[1] ? isSafe(levels, -3, -1) : isSafe(levels, 1, 3)) {
			safe++;
		}
	}

	return safe;
}

export function part2(input: string): number {
	let safe = 0;

	for (const line of input.split("\n")) {
		const levels = line.split(" ").map(Number);
		if (
			[
				[levels],
				levels.map((_, i) => {
					const l = [...levels];
					l.splice(i, 1);
					return l;
				}),
			]
				.flat()
				.some((v) => {
					const a = isSafe(
						v,
						...((v[0] > v[1] ? [-3, -1] : [1, 3]) as [number, number]),
					);
					console.log(a);
					return a;
				})
		) {
			safe++;
		}
	}

	return safe;
}

export default {
	part1,
	part2,
} satisfies Day;
