function part1(input: string): number {
	let total = 0;

	for (const [xa, ya, xb, yb, x, y] of input
		.matchAll(
			/Button A: X\+(\d+), Y\+(\d+)\nButton B: X\+(\d+), Y\+(\d+)\nPrize: X=(\d+), Y=(\d+)/g,
		)
		.map((v) => v.slice(1).map(Number))) {
		const r = xa * yb - xb * ya;
		const a = (yb * x - xb * y) / r;
		const b = (-ya * x + xa * y) / r;

		if (Math.floor(a) !== a || Math.floor(b) !== b) {
			continue;
		}

		total += a * 3 + b;
	}

	return total;
}

function part2(input: string): number {
	let total = 0;

	for (const [xa, ya, xb, yb, x, y] of input
		.matchAll(
			/Button A: X\+(\d+), Y\+(\d+)\nButton B: X\+(\d+), Y\+(\d+)\nPrize: X=(\d+), Y=(\d+)/g,
		)
		.map((v) => v.slice(1).map(Number))) {
		const r = xa * yb - xb * ya;
		const a = (yb * (x + 10000000000000) - xb * (y + 10000000000000)) / r;
		const b = (-ya * (x + 10000000000000) + xa * (y + 10000000000000)) / r;

		if (Math.floor(a) !== a || Math.floor(b) !== b) {
			continue;
		}

		total += a * 3 + b;
	}

	return total;
}

export default { part1, part2 } satisfies Day;
