function isSafe1(levels: number[], min: number, max: number): boolean {
	for (let i = 1; i < levels.length; i++) {
		const delta = levels[i] - levels[i - 1];
		if (delta < min || delta > max) {
			return false;
		}
	}
	return true;
}

// not working
function isSafe2(levels: number[], min: number, max: number): boolean {
	let last = 0;
	let hasSkip = false;
	for (let i = 1; i < levels.length; i++, last = i - 1) {
		const delta = levels[i] - levels[last];
		if (delta < min || delta > max) {
			if (hasSkip) return false;
			hasSkip = true;

			if (last > 0) {
				const delta = levels[i] - levels[last - 1];
				if (delta >= min && delta <= max) {
					if (i + 2 >= levels.length) {
						// skip previous
						continue;
					}
					const delta = levels[i + 2] - levels[i + 1];
					if (delta >= min && delta <= max) {
						continue;
					}
					return false;
				}
			}

			if (i + 1 < levels.length) {
				// skip current, without increasing last
				i++;
				const delta = levels[i] - levels[last];
				if ((delta < min || delta > max) && last > 0) {
					return false;
				}
			}
		}
	}
	return true;
}

export function run(
	input: string,
	isSafe: (levels: number[], min: number, max: number) => boolean,
): number {
	let safe = 0;

	for (const line of input.split("\n")) {
		const levels = line.split(" ").map(Number);
		if (levels[0] > levels[1] ? isSafe(levels, -3, -1) : isSafe(levels, 1, 3)) {
			safe++;
		}
	}

	return safe;
}

export default {
	part1: (input: string) => run(input, isSafe1),
	part2: (input: string) => run(input, isSafe2),
} satisfies Day;
