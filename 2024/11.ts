import Base from "../lib/base";

export default class extends Base {
	stones = new Map<number, number>();

	add(key: number, count: number) {
		this.stones.set(key, (this.stones.get(key) ?? 0) + count);
	}

	compute(iteration: number): number {
		for (const stone of this.input.split(/\s+/g)) {
			this.add(Number(stone), 1);
		}

		for (let i = 0; i < iteration; i++) {
			const prev = this.stones;
			this.stones = new Map<number, number>();

			for (const [stone, count] of prev) {
				if (stone === 0) {
					this.add(1, count);
					continue;
				}

				const length = Math.floor(Math.log10(stone) + 1);
				if ((length & 1) === 0) {
					const half = length / 2;
					this.add(Number(stone.toString().slice(0, half)), count);
					this.add(Number(stone.toString().slice(half)), count);
					continue;
				}

				this.add(stone * 2024, count);
			}
		}

		return [...this.stones.values()].reduce((a, v) => a + v);
	}

	part1 = this.compute.bind(this, 25);
	part2 = this.compute.bind(this, 75);
}
