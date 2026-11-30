import { Base } from "#lib";

export default class extends Base {
	infos: {
		"Register A": string;
		"Register B": string;
		"Register C": string;
		Program: string;
	} = Object.fromEntries(
		this.input
			.split("\n")
			.filter((v) => v)
			.map((v) => v.split(": ")),
	);

	readonly program = this.infos.Program.split(",").map(Number);
	A = Number(this.infos["Register A"]);
	B = Number(this.infos["Register B"]);
	C = Number(this.infos["Register C"]);
	ip = 0;
	outputs: number[] = [];

	reset() {
		this.A = Number(this.infos["Register A"]);
		this.B = Number(this.infos["Register B"]);
		this.C = Number(this.infos["Register C"]);
		this.ip = 0;
		this.outputs = [];
	}

	get opcode() {
		return this.program[this.ip]!;
	}

	get operand() {
		return this.program[this.ip + 1]!;
	}

	get combo() {
		switch (this.operand) {
			case 0:
			case 1:
			case 2:
			case 3:
				return this.operand;
			case 4:
				return this.A;
			case 5:
				return this.B;
			case 6:
				return this.C;
			default:
				throw new Error(`Unknown combo operand ${this.operand} at ${this.ip}`);
		}
	}

	get division(): number {
		return Math.trunc(this.A / 2 ** this.combo);
	}

	run(): string {
		loop: while (this.ip < this.program.length) {
			switch (this.opcode) {
				case 0: // adv
					this.A = this.division;
					break;
				case 1: // bxl
					this.B = Number(BigInt(this.B) ^ BigInt(this.operand));
					break;
				case 2: // bst
					this.B = this.combo % 8;
					break;
				case 3: // jnz
					if (this.A !== 0) {
						this.ip = this.operand;
						continue loop;
					}
					break;
				case 4: // bxc
					this.B = Number(BigInt(this.B) ^ BigInt(this.C));
					break;
				case 5: // out
					this.outputs.push(this.combo % 8);
					break;
				case 6: // bdv
					this.B = this.division;
					break;
				case 7: // cdv
					this.C = this.division;
					break;
				default:
					throw new Error(`Unknown opcode ${this.opcode} at ${this.ip}`);
			}

			this.ip += 2;
		}

		return this.outputs.join(",");
	}

	part1() {
		return this.run();
	}

	part2(): number {
		let candidates = [0];
		for (let i = 1; i < this.program.length + 1; i++) {
			const out: number[] = [];
			for (const candidate of candidates) {
				for (let offset = 0; offset < 8; offset++) {
					const A = 8 * candidate + offset;
					this.reset();
					this.A = A;

					if (this.run() === this.program.slice(-i).join(",")) {
						out.push(A);
					}
				}
			}
			candidates = out;
		}

		return Math.min(...candidates);
	}
}
