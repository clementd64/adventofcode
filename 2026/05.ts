import { Base } from "#lib";

const ops = {
	app: (a: number) => (s: number) => s * 10 + a,
	mul: (a: number) => (s: number) => s * a,
	div: (a: number) => (s: number) => Math.floor(s / a),
	rep: (a: number, b: number) => (s: number) =>
		Number(s.toString().replaceAll(a.toString(), b.toString())),
	oct: (s: number) => Number(s.toString(8)),
	bksp: (s: number) => (s < 10 ? 0 : Math.floor(s / 10)),
};

export default class extends Base {
	*lexer() {
		let i = 0;
		const consume = (char: string) => {
			if (this.input.slice(i, i + char.length) !== char) {
				throw new Error(`Expected '[', got '${this.input[i]}'`);
			}
			i += char.length;
		};

		const number = () => {
			const start = i;
			while (this.input[i]! >= "0" && this.input[i]! <= "9") i++;
			if (start === i)
				throw new Error(`Expected digit, got '${this.input[i]}'`);
			return Number(this.input.slice(start, i));
		};

		while (i < this.input.length) {
			if (this.input[i] === " ") {
				i++;
				continue;
			}

			consume("[");

			switch (this.input[i++]) {
				case "*":
					yield ops.mul(number());
					break;
				case "/":
					yield ops.div(number());
					break;
				case "o":
					consume("ct");
					yield ops.oct;
					break;
				case "b":
					consume("ksp");
					yield ops.bksp;
					break;
				default: {
					i--;
					const a = number();
					if (this.input[i] === "-") {
						i++;
						consume(">");
						yield ops.rep(a, number());
					} else {
						yield ops.app(a);
					}
				}
			}

			consume("]");
		}
	}

	private readonly ops = [...this.lexer()];
	private readonly queue = [0];
	private readonly numbers = new Set<number>(this.queue);

	part1() {
		const stage = (s: number, deep: number) => {
			for (const op of this.ops) {
				const r = op(s);
				this.numbers.add(r);
				if (deep < 3 && r > 0) {
					stage(r, deep + 1);
				}
			}
		};
		stage(0, 1);
		return [...this.numbers].reduce((a, v) => a + v);
	}

	part2() {
		while (this.queue.length > 0) {
			const s = this.queue.pop()!;
			for (const op of this.ops) {
				const r = op(s);
				if (r <= 0 || r > 9999) continue;
				if (!this.numbers.has(r)) this.queue.push(r);
				this.numbers.add(r);
			}
		}
		return [...this.numbers].reduce((a, v) => a + v);
	}
}
