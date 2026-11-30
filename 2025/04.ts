import {
	Base,
	BOTTOM,
	BOTTOM_LEFT,
	BOTTOM_RIGHT,
	GridMixin,
	LEFT,
	RIGHT,
	TOP,
	TOP_LEFT,
	TOP_RIGHT,
	type Vector,
} from "#lib";

const adjacent = [
	TOP,
	TOP_RIGHT,
	RIGHT,
	BOTTOM_RIGHT,
	BOTTOM,
	BOTTOM_LEFT,
	LEFT,
	TOP_LEFT,
];

export default class extends GridMixin(Base) {
	getAdjacentCount(position: Vector): number {
		return adjacent.reduce(
			(a, v) => (this.get(position.add(v)) === "@" ? a + 1 : a),
			0,
		);
	}

	part1(): number {
		return this.reduce((a, current, position) => {
			if (current !== "@") {
				return a;
			}

			return this.getAdjacentCount(position) < 4 ? a + 1 : a;
		}, 0);
	}

	part2(): number {
		let total = 0;
		let last = 1;

		while (last > 0) {
			last = this.reduce((a, current, position) => {
				if (current !== "@") {
					return a;
				}

				if (this.getAdjacentCount(position) < 4) {
					this.set(position, ".");
					return a + 1;
				}
				return a;
			}, 0);

			total += last;
		}

		return total;
	}
}
