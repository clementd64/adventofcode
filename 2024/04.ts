import Base from "../lib/base";
import GridMixin from "../lib/grid-mixin";

export default class extends GridMixin(Base) {
	part1(): number {
		let total = 0;

		// horizontal
		for (let y = 0; y < this.height; y++) {
			for (let x = 0; x < this.width - 3; x++) {
				const word =
					this.get(x, y)! +
					this.get(x + 1, y) +
					this.get(x + 2, y) +
					this.get(x + 3, y);
				if (["XMAS", "SAMX"].includes(word)) {
					total++;
				}
			}
		}

		// vertical
		for (let y = 0; y < this.height - 3; y++) {
			for (let x = 0; x < this.width; x++) {
				const word =
					this.get(x, y)! +
					this.get(x, y + 1) +
					this.get(x, y + 2) +
					this.get(x, y + 3);
				if (["XMAS", "SAMX"].includes(word)) {
					total++;
				}
			}
		}

		// diagonal right
		for (let y = 0; y < this.height - 3; y++) {
			for (let x = 0; x < this.width - 3; x++) {
				const word =
					this.get(x, y + 3)! +
					this.get(x + 1, y + 2) +
					this.get(x + 2, y + 1) +
					this.get(x + 3, y);
				if (["XMAS", "SAMX"].includes(word)) {
					total++;
				}
			}
		}

		// diagonal left
		for (let y = 0; y < this.height - 3; y++) {
			for (let x = 0; x < this.width - 3; x++) {
				const word =
					this.get(x, y)! +
					this.get(x + 1, y + 1) +
					this.get(x + 2, y + 2) +
					this.get(x + 3, y + 3);
				if (["XMAS", "SAMX"].includes(word)) {
					total++;
				}
			}
		}

		return total;
	}

	part2(): number {
		let total = 0;

		for (let y = 1; y < this.height - 1; y++) {
			for (let x = 1; x < this.width - 1; x++) {
				if (
					this.get(x, y) === "A" &&
					((this.get(x - 1, y - 1) === "M" && this.get(x + 1, y + 1) === "S") ||
						(this.get(x - 1, y - 1) === "S" &&
							this.get(x + 1, y + 1) === "M")) &&
					((this.get(x + 1, y - 1) === "M" && this.get(x - 1, y + 1) === "S") ||
						(this.get(x + 1, y - 1) === "S" && this.get(x - 1, y + 1) === "M"))
				) {
					total++;
				}
			}
		}

		return total;
	}
}
