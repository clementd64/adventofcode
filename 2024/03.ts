import Base from "../lib/base";

export default class extends Base {
	compute(input: string): number {
		return [...input.matchAll(/mul\((\d+),(\d+)\)/g)]
			.map((v) => Number(v[1]) * Number(v[2]))
			.reduce((a, v) => a + v);
	}

	part1(): number {
		return this.compute(this.input);
	}

	part2(): number {
		const part = this.input.split(/(do(?:n't)?\(\))/g);

		let enabled = true;
		let total = 0;
		for (let i = 0; i < part.length; i += 2) {
			if (enabled) {
				total += this.compute(part[i]!);
			}

			enabled = part[i + 1] === "do()";
		}
		return total;
	}
}
