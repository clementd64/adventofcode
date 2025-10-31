import {
	Base,
	BOTTOM,
	BOTTOM_LEFT,
	BOTTOM_RIGHT,
	Grid,
	GridMixin,
	LEFT,
	RIGHT,
	TOP,
	TOP_LEFT,
	TOP_RIGHT,
} from "$lib";

interface Region {
	area: number;
	perimeter: number;
}

export default class extends GridMixin(Base) {
	field = Grid.new<symbol>(this.width, this.height);
	regions = new Map<symbol, Region>();

	buildRegions() {
		for (let y = 0; y < this.height; y++) {
			for (let x = 0; x < this.width; x++) {
				// propagate from left
				if (this.get(x, y) === this.get(x - 1, y)) {
					this.field.set(x, y, this.field.get(x - 1, y));
				}

				// propagate from top
				if (y > 0 && this.get(x, y) === this.get(x, y - 1)) {
					if (this.field.get(x, y) === undefined) {
						// not propagated from left
						this.field.set(x, y, this.field.get(x, y - 1));
						continue;
					}

					// forward left propagation to top
					if (this.field.get(x, y) !== this.field.get(x, y - 1)) {
						const toReplace = this.field.get(x, y - 1);
						this.field.forEach((value, vector) => {
							if (value === toReplace) {
								this.field.set(vector, this.field.get(x, y));
							}
						});
					}
				}

				if (this.field.get(x, y) === undefined) {
					this.field.set(x, y, Symbol(this.get(x, y)));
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

		this.field.forEach((value, c) => {
			if (!this.regions.has(value)) {
				this.regions.set(value, { area: 0, perimeter: 0 });
			}
			this.regions.get(value)!.area++;

			const neighbor = {
				top: this.field.get(c.add(TOP)),
				bottom: this.field.get(c.add(BOTTOM)),
				left: this.field.get(c.add(LEFT)),
				right: this.field.get(c.add(RIGHT)),
			};

			if (value !== neighbor.top) {
				this.regions.get(value)!.perimeter++;
			}
			if (value !== neighbor.right) {
				this.regions.get(value)!.perimeter++;
			}
			if (value !== neighbor.bottom) {
				this.regions.get(value)!.perimeter++;
			}
			if (value !== neighbor.left) {
				this.regions.get(value)!.perimeter++;
			}
		});

		return this.regionsPrice();
	}

	part2(): number {
		this.buildRegions();

		this.field.forEach((value, c) => {
			if (!this.regions.has(value)) {
				this.regions.set(value, { area: 0, perimeter: 0 });
			}
			this.regions.get(value)!.area++;

			const neighbor = {
				top: this.field.get(c.add(TOP)),
				bottom: this.field.get(c.add(BOTTOM)),
				left: this.field.get(c.add(LEFT)),
				right: this.field.get(c.add(RIGHT)),
				top_left: this.field.get(c.add(TOP_LEFT)),
				top_right: this.field.get(c.add(TOP_RIGHT)),
				bottom_left: this.field.get(c.add(BOTTOM_LEFT)),
				bottom_right: this.field.get(c.add(BOTTOM_RIGHT)),
			};

			if (
				(value !== neighbor.top && value !== neighbor.left) ||
				(value === neighbor.top &&
					value === neighbor.left &&
					value !== neighbor.top_left)
			) {
				this.regions.get(value)!.perimeter++;
			}
			if (
				(value !== neighbor.top && value !== neighbor.right) ||
				(value === neighbor.top &&
					value === neighbor.right &&
					value !== neighbor.top_right)
			) {
				this.regions.get(value)!.perimeter++;
			}
			if (
				(value !== neighbor.bottom && value !== neighbor.left) ||
				(value === neighbor.bottom &&
					value === neighbor.left &&
					value !== neighbor.bottom_left)
			) {
				this.regions.get(value)!.perimeter++;
			}
			if (
				(value !== neighbor.bottom && value !== neighbor.right) ||
				(value === neighbor.bottom &&
					value === neighbor.right &&
					value !== neighbor.bottom_right)
			) {
				this.regions.get(value)!.perimeter++;
			}
		});

		return this.regionsPrice();
	}
}
