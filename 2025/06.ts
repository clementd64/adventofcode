import { Base } from "#lib";

export default class extends Base {
	lines = this.input.split("\n");
	operands = this.lines.slice(0, -1);
	operator = this.lines.slice(-1)[0]!;

	readNumber(line: string, from: number): number {
		let current = from;
		while (line[current] === " ") current++;
		const start = current;
		while (line[current]! >= "0" && line[current]! <= "9") current++;
		console.log(start, current);
		return Number(line.slice(start, current));
	}

	part1(): number {
		let total = 0;

		let current = 0;
		while (current < this.operator.length) {
			const operands = this.operands.map((v) => this.readNumber(v, current));
			total += operands.reduce(
				this.operator[current] === "*" ? (a, v) => a * v : (a, v) => a + v,
			);
			current++;
			while (current < this.operator.length && this.operator[current] === " ")
				current++;
		}

		return total;
	}

	part2(): number {
		let total = 0;

		let current = 0;
		while (current < this.operator.length) {
			const start = current;
			current++;
			while (current < this.operator.length && this.operator[current] === " ")
				current++;

			const operands = [];
			for (let i = start; i < current; i++) {
				const operand = this.operands
					.map((v) => v[i])
					.filter((v) => v !== " ")
					.join("");

				if (operand === "") continue;
				operands.push(Number(operand));
			}

			total += operands.reduce(
				this.operator[start] === "*" ? (a, v) => a * v : (a, v) => a + v,
			);
		}

		return total;
	}
}
