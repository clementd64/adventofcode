import { Base } from "$lib";

export default class extends Base {
	rules: Map<number, Set<number>> = new Map();
	updates: number[][] = [];

	constructor(input: string) {
		super(input);

		const [rules, updates] = this.input.split("\n\n") as [string, string];

		for (const line of rules.split("\n")) {
			const [before, after] = line.split("|").map(Number) as [number, number];
			if (!this.rules.has(after)) {
				this.rules.set(after, new Set());
			}
			this.rules.get(after)!.add(before);
		}

		this.updates = updates.split("\n").map((v) => v.split(",").map(Number));
	}

	isCorrect(update: number[]): boolean {
		for (let i = 0; i < update.length; i++) {
			for (let j = i + 1; j < update.length; j++) {
				if (this.rules.get(update[i]!)?.has(update[j]!)) {
					return false;
				}
			}
		}

		return true;
	}

	part1(): number {
		return this.updates.reduce(
			(a, v) => a + (this.isCorrect(v) ? v[Math.floor(v.length / 2)]! : 0),
			0,
		);
	}

	part2() {
		return this.updates.reduce((a, update) => {
			if (this.isCorrect(update)) {
				return a;
			}

			const sorted = update.sort((a, b) =>
				this.rules.get(a)?.has(b) ? -1 : 0,
			);

			return a + sorted[Math.floor(sorted.length / 2)]!;
		}, 0);
	}
}
