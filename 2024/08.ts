import Base from "../lib/base";
import GridMixin from "../lib/grid-mixin";
import { type Vector, vector } from "../lib/vector";

export default class extends GridMixin(Base) {
	readonly frequencies: Record<string, Vector[]> = {};
	readonly antinodes = new Set<string>();

	add(vector: Vector) {
		this.antinodes.add(`${vector.x},${vector.y}`);
	}

	parseFrequencies() {
		for (let y = 0; y < this.height; y++) {
			for (let x = 0; x < this.width; x++) {
				const antenna = this.get(x, y)!;
				if (antenna !== ".") {
					this.frequencies[antenna] ??= [];
					this.frequencies[antenna]!.push(vector(x, y));
				}
			}
		}
	}

	part1(): number {
		this.parseFrequencies();

		for (const antennas of Object.values(this.frequencies)) {
			for (let i = 0; i < antennas.length - 1; i++) {
				for (let j = i + 1; j < antennas.length; j++) {
					const a = antennas[i]!;
					const b = antennas[j]!;
					const delta = b.sub(a);
					const c = a.sub(delta);
					const d = b.add(delta);

					if (this.inGrid(c)) {
						this.add(c);
					}

					if (this.inGrid(d)) {
						this.add(d);
					}
				}
			}
		}

		return this.antinodes.size;
	}

	part2(): number {
		this.parseFrequencies();

		for (const antennas of Object.values(this.frequencies)) {
			for (let i = 0; i < antennas.length - 1; i++) {
				for (let j = i + 1; j < antennas.length; j++) {
					const a = antennas[i]!;
					const b = antennas[j]!;
					const delta = b.sub(a);

					this.add(a);
					this.add(b);

					for (let n = a.sub(delta); this.inGrid(n); n = n.sub(delta)) {
						this.add(n);
					}

					for (let n = b.add(delta); this.inGrid(n); n = n.add(delta)) {
						this.add(n);
					}
				}
			}
		}

		return this.antinodes.size;
	}
}
