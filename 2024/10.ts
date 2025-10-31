import { Base, GridMixin } from "$lib";

export default class extends GridMixin(Base) {
	part1(): number {
		const trails = new Set<string>();
		let sx = 0;
		let sy = 0;

		const walk = (h: number, x: number, y: number) => {
			for (const [v, w] of [
				[x, y - 1],
				[x + 1, y],
				[x, y + 1],
				[x - 1, y],
			] as [number, number][]) {
				const n = Number(this.get(v, w));
				if (h === 8 && n === 9) {
					trails.add(`${sx}-${sy},${v}-${w}`);
				} else if (n === h + 1) {
					walk(n, v, w);
				}
			}
		};

		for (let x = 0; x < this.width; x++) {
			for (let y = 0; y < this.height; y++) {
				if (this.get(x, y) !== "0") continue;
				sx = x;
				sy = y;
				walk(0, x, y);
			}
		}

		return trails.size;
	}

	part2(): number {
		const walk = (h: number, x: number, y: number) => {
			let total = 0;
			for (const [v, w] of [
				[x, y - 1],
				[x + 1, y],
				[x, y + 1],
				[x - 1, y],
			] as [number, number][]) {
				const n = Number(this.get(v, w));
				if (h === 8 && n === 9) {
					total++;
				} else if (n === h + 1) {
					total += walk(n, v, w);
				}
			}
			return total;
		};

		let total = 0;
		for (let x = 0; x < this.width; x++) {
			for (let y = 0; y < this.height; y++) {
				if (this.get(x, y) !== "0") continue;
				total += walk(0, x, y);
			}
		}

		return total;
	}
}
