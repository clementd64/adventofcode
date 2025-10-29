import Base from "../lib/base";

export default class extends Base {
	private *op1(a: number, b: number): Generator<number> {
		yield a + b;
		yield a * b;
	}

	private *op2(a: number, b: number): Generator<number> {
		yield a + b;
		yield a * b;
		yield a * 10 ** Math.floor(Math.log10(b) + 1) + b;
	}

	private *compute(
		op: (a: number, b: number) => Generator<number>,
		values: number[],
	): Generator<number> {
		const [a, b] = values;

		for (const v of op(a!, b!)) {
			if (values.length === 2) {
				yield v;
			} else {
				yield* this.compute(op, [v, ...values.slice(2)]);
			}
		}

		return 0;
	}

	private run(op: (a: number, b: number) => Generator<number>): number {
		let total = 0;

		for (const line of this.input.split("\n")) {
			const [expectedOut, rawValues] = line.split(": ") as [string, string];
			const expected = Number(expectedOut);
			const values = rawValues.split(" ").map(Number);

			for (const v of this.compute(op, values)) {
				if (expected === v) {
					total += expected;
					break;
				}
			}
		}

		return total;
	}

	part1 = this.run.bind(this, this.op1);
	part2 = this.run.bind(this, this.op2);
}
