function* compute1(values: number[]): Generator<number> {
	const [a, b] = values;

	for (const op of [a + b, a * b]) {
		if (values.length === 2) {
			yield op;
		} else {
			yield* compute1([op, ...values.slice(2)]);
		}
	}

	return 0;
}

function* compute2(values: number[]): Generator<number> {
	const [a, b] = values;

	for (const op of [
		a + b,
		a * b,
		a * 10 ** Math.floor(Math.log10(b) + 1) + b,
	]) {
		if (values.length === 2) {
			yield op;
		} else {
			yield* compute2([op, ...values.slice(2)]);
		}
	}
}

function run(
	compute: (values: number[]) => Generator<number>,
	input: string,
): number {
	let total = 0;

	for (const line of input.split("\n")) {
		const [expectedOut, rawValues] = line.split(": ");
		const expected = Number(expectedOut);
		const values = rawValues.split(" ").map(Number);

		for (const v of compute(values)) {
			if (expected === v) {
				total += expected;
				break;
			}
		}
	}

	return total;
}

export default {
	part1: run.bind(null, compute1),
	part2: run.bind(null, compute2),
} satisfies Day;
