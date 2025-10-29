import Base from "../lib/base";

export default class extends Base {
	isSafe(levels: number[], min: number, max: number): boolean {
		for (let i = 1; i < levels.length; i++) {
			const delta = levels[i]! - levels[i - 1]!;
			if (delta < min || delta > max) {
				return false;
			}
		}
		return true;
	}

	part1(): number {
		let safe = 0;

		for (const line of this.input.split("\n")) {
			const levels = line.split(" ").map(Number);
			if (
				levels[0]! > levels[1]!
					? this.isSafe(levels, -3, -1)
					: this.isSafe(levels, 1, 3)
			) {
				safe++;
			}
		}

		return safe;
	}

	part2(): number {
		let safe = 0;

		for (const line of this.input.split("\n")) {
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
						const a = this.isSafe(
							v,
							...((v[0]! > v[1]! ? [-3, -1] : [1, 3]) as [number, number]),
						);
						return a;
					})
			) {
				safe++;
			}
		}

		return safe;
	}
}
