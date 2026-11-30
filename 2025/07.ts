import { Base, BOTTOM, GridMixin, LEFT, RIGHT, TOP, vector } from "#lib";

function die(msg: string): never {
	throw new Error(msg);
}

export default class extends GridMixin(Base) {
	part1(): number {
		let splitter = 0;
		this.forEach((v, position) => {
			if (v === "." && ["S", "|"].includes(this.get(position.add(TOP))!)) {
				this.set(position, "|");
			}
			if (v === "^" && this.get(position.add(TOP)) === "|") {
				this.set(position.add(RIGHT), "|");
				this.set(position.add(LEFT), "|");
				splitter++;
			}
		});
		return splitter;
	}

	part2(): number {
		const cache = new Map<string, number>();
		for (let y = this.height - 1; y >= 0; y--) {
			for (let x = 0; x < this.width; x++) {
				if (this.get(x, y) === "^") {
					let sum = 0;
					for (let beam of [vector(x, y).add(LEFT), vector(x, y).add(RIGHT)]) {
						while (this.get(beam) === ".") beam = beam.add(BOTTOM);
						sum +=
							beam.y >= this.height
								? 1
								: (cache.get(beam.toString()) ?? die(`No cache for ${beam}`));
					}
					cache.set(vector(x, y).toString(), sum);
				}

				if (this.get(x, y) === "S") {
					let beam = vector(x, y + 1);
					while (this.get(beam) === ".") beam = beam.add(BOTTOM);
					return cache.get(beam.toString()) ?? die(`No cache for ${beam}`);
				}
			}
		}

		throw new Error("no start found");
	}
}
