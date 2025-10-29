import Base from "../lib/base";

export default class extends Base {
	compute(offset: number): number {
		let total = 0;

		for (const [xa, ya, xb, yb, x, y] of this.input
			.matchAll(
				/Button A: X\+(\d+), Y\+(\d+)\nButton B: X\+(\d+), Y\+(\d+)\nPrize: X=(\d+), Y=(\d+)/g,
			)
			.map((v) => v.slice(1).map(Number)) as Iterable<
			[number, number, number, number, number, number]
		>) {
			const r = xa * yb - xb * ya;
			const a = (yb * (x + offset) - xb * (y + offset)) / r;
			const b = (-ya * (x + offset) + xa * (y + offset)) / r;

			if (Math.floor(a) !== a || Math.floor(b) !== b) {
				continue;
			}

			total += a * 3 + b;
		}

		return total;
	}

	part1 = this.compute.bind(this, 0);
	part2 = this.compute.bind(this, 10000000000000);
}
