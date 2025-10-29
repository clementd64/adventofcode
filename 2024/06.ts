import Base from "../lib/base";
import GridMixin from "../lib/grid-mixin";
import { type Vector, vector } from "../lib/vector";

interface Position {
	position: Vector;
	velocity: Vector;
}

export default class extends GridMixin(Base) {
	initial: Position = {
		position: vector(0, 0),
		velocity: vector(0, 0),
	};

	right(v: Vector): Vector {
		if (v.x === 0 && v.y === -1) {
			return vector(1, 0);
		}

		if (v.x === 1 && v.y === 0) {
			return vector(0, 1);
		}

		if (v.x === 0 && v.y === 1) {
			return vector(-1, 0);
		}

		if (v.x === -1 && v.y === 0) {
			return vector(0, -1);
		}

		throw new Error("Invalid velocity");
	}

	getInitialPosition() {
		for (let y = 0; y < this.height; y++) {
			for (let x = 0; x < this.width; x++) {
				if (this.get(x, y) === "^") {
					this.initial = {
						position: vector(x, y),
						velocity: vector(0, -1),
					};
				}
			}
		}
	}

	*foreach(): Generator<Position> {
		// deep copy
		const p: Position = {
			position: vector(this.initial.position.x, this.initial.position.y),
			velocity: vector(this.initial.velocity.x, this.initial.velocity.y),
		};

		while (this.inGrid(p.position)) {
			const next = p.position.add(p.velocity);

			if (this.get(next.x, next.y) === "#") {
				p.velocity = this.right(p.velocity);
			} else {
				yield p;
				p.position = next;
			}
		}
	}

	part1(): number {
		this.getInitialPosition();
		for (const p of this.foreach()) {
			this.grid[p.position.y]![p.position.x] = "X";
		}
		return this.grid.flat().reduce((a, v) => (v === "X" ? a + 1 : a), 0);
	}

	part2(): number {
		this.getInitialPosition();
		let total = 0;
		const history = new Set<string>();

		for (const p of this.foreach()) {
			const key = `${p.position.x},${p.position.y}`;
			this.grid[p.position.y]![p.position.x] = "#";

			if (!history.has(key)) {
				const h = new Set<string>();

				for (const p of this.foreach()) {
					const key = `${p.position.x},${p.position.y},${p.velocity.x},${p.velocity.y}`;
					if (h.has(key)) {
						total++;
						break;
					}
					h.add(key);
				}
			}

			history.add(key);
			this.grid[p.position.y]![p.position.x] = "X";
		}

		return total;
	}
}
