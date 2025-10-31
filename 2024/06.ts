import { Base, GridMixin, type Vector, vector } from "$lib";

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
		this.forEach((value, v) => {
			if (value === "^") {
				this.initial = {
					position: v,
					velocity: vector(0, -1),
				};
			}
		});
	}

	*foreach(): Generator<Position> {
		// deep copy
		const p: Position = {
			position: vector(this.initial.position.x, this.initial.position.y),
			velocity: vector(this.initial.velocity.x, this.initial.velocity.y),
		};

		while (this.inGrid(p.position)) {
			const next = p.position.add(p.velocity);

			if (this.get(next) === "#") {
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
			this.set(p.position, "X");
		}
		return this.grid.flat().reduce((a, v) => (v === "X" ? a + 1 : a), 0);
	}

	part2(): number {
		this.getInitialPosition();
		let total = 0;
		const history = new Set<string>();

		for (const p of this.foreach()) {
			const key = `${p.position.x},${p.position.y}`;
			this.set(p.position, "#");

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
			this.set(p.position, "X");
		}

		return total;
	}
}
