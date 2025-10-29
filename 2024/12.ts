import Base from "../lib/base";
import GridMixin from "../lib/grid-mixin";

interface Region {
	area: number;
	perimeter: number;
}

export default class extends GridMixin(Base) {
	field: symbol[][] = [];
	regions = new Map<symbol, Region>();

	buildRegions() {
		for (let y = 0; y < this.height; y++) {
			this.field[y] ??= [];
			for (let x = 0; x < this.width; x++) {
				// propagate from left
				if (this.get(x, y) === this.get(x - 1, y)) {
					this.field[y]![x] = this.field[y]![x - 1]!;
				}

				// propagate from top
				if (y > 0 && this.get(x, y) === this.get(x, y - 1)) {
					if (this.field[y]![x] === undefined) {
						// not propagated from left
						this.field[y]![x] = this.field[y - 1]![x]!;
						continue;
					}

					// forward left propagation to top
					if (this.field[y]![x] !== this.field[y - 1]![x]) {
						const toReplace = this.field[y - 1]![x];
						for (let i = 0; i < this.field.length; i++) {
							for (let j = 0; j < this.field[i]!.length; j++) {
								if (this.field[i]![j] === toReplace) {
									this.field[i]![j] = this.field[y]![x]!;
								}
							}
						}
					}
				}

				if (this.field[y]![x] === undefined) {
					this.field[y]![x] = Symbol(this.get(x, y));
				}
			}
		}
	}

	regionsPrice(): number {
		return this.regions
			.values()
			.map((v) => v.area * v.perimeter)
			.reduce((a, v) => a + v, 0);
	}

	part1(): number {
		this.buildRegions();

		for (let y = 0; y < this.field.length; y++) {
			for (let x = 0; x < this.field[y]!.length; x++) {
				const current = this.field[y]![x]!;

				if (!this.regions.has(current)) {
					this.regions.set(current, { area: 0, perimeter: 0 });
				}
				this.regions.get(current)!.area++;

				const neighbor = {
					top: (this.field[y - 1] ?? [])[x],
					bottom: (this.field[y + 1] ?? [])[x],
					left: this.field[y]![x - 1],
					right: this.field[y]![x + 1],
				};

				if (current !== neighbor.top) {
					this.regions.get(current)!.perimeter++;
				}
				if (current !== neighbor.right) {
					this.regions.get(current)!.perimeter++;
				}
				if (current !== neighbor.bottom) {
					this.regions.get(current)!.perimeter++;
				}
				if (current !== neighbor.left) {
					this.regions.get(current)!.perimeter++;
				}
			}
		}

		return this.regionsPrice();
	}

	part2(): number {
		this.buildRegions();

		for (let y = 0; y < this.field.length; y++) {
			for (let x = 0; x < this.field[y]!.length; x++) {
				const current = this.field[y]![x]!;

				if (!this.regions.has(current)) {
					this.regions.set(current, { area: 0, perimeter: 0 });
				}
				this.regions.get(current)!.area++;

				const neighbor = {
					top: (this.field[y - 1] ?? [])[x],
					bottom: (this.field[y + 1] ?? [])[x],
					left: this.field[y]![x - 1],
					right: this.field[y]![x + 1],
					top_left: (this.field[y - 1] ?? [])[x - 1],
					top_right: (this.field[y - 1] ?? [])[x + 1],
					bottom_left: (this.field[y + 1] ?? [])[x - 1],
					bottom_right: (this.field[y + 1] ?? [])[x + 1],
				};

				if (
					(current !== neighbor.top && current !== neighbor.left) ||
					(current === neighbor.top &&
						current === neighbor.left &&
						current !== neighbor.top_left)
				) {
					this.regions.get(current)!.perimeter++;
				}
				if (
					(current !== neighbor.top && current !== neighbor.right) ||
					(current === neighbor.top &&
						current === neighbor.right &&
						current !== neighbor.top_right)
				) {
					this.regions.get(current)!.perimeter++;
				}
				if (
					(current !== neighbor.bottom && current !== neighbor.left) ||
					(current === neighbor.bottom &&
						current === neighbor.left &&
						current !== neighbor.bottom_left)
				) {
					this.regions.get(current)!.perimeter++;
				}
				if (
					(current !== neighbor.bottom && current !== neighbor.right) ||
					(current === neighbor.bottom &&
						current === neighbor.right &&
						current !== neighbor.bottom_right)
				) {
					this.regions.get(current)!.perimeter++;
				}
			}
		}

		return this.regionsPrice();
	}
}
