export function run(line: string, iteration: number): number {
	let stones = new Map<number, number>();
	const add = (key: number, count: number) =>
		stones.set(key, (stones.get(key) ?? 0) + count);

	for (const stone of line.split(/\s+/g)) {
		add(Number(stone), 1);
	}

	for (let i = 0; i < iteration; i++) {
		const prev = stones;
		stones = new Map<number, number>();
		for (const [stone, count] of prev) {
			if (stone === 0) {
				add(1, count);
				continue;
			}

			if (((Math.log10(stone) + 1) & 1) === 0) {
				const size = Math.floor(Math.log10(stone) + 1) / 2;
				add(Number(stone.toString().slice(0, size)), count);
				add(Number(stone.toString().slice(size)), count);
				continue;
			}

			add(stone * 2024, count);
		}
	}

	return [...stones.values()].reduce((a, v) => a + v);
}

export default {
	part1: (input: string) => run(input, 25),
	part2: (input: string) => run(input, 75),
} satisfies Day;
