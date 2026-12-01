import {
	Base,
	BOTTOM,
	Grid,
	GridMixin,
	LEFT,
	RIGHT,
	TOP,
	Vector,
	vector,
} from "#lib";

class Node extends Vector {
	public cost: number;
	public heuristic: number;
	public previous?: Node;

	constructor(
		x: number,
		y: number,
		cost: number,
		heuristic: number,
		previous?: Node,
	) {
		super(x, y);
		this.cost = cost;
		this.heuristic = heuristic;
		this.previous = previous;
	}

	betterThan(v: Vector, cost: number): boolean {
		return this.eq(v) && this.cost <= cost;
	}

	get id() {
		return `${this.toString()}`;
	}
}

export default class extends GridMixin(Base) {
	corrupted: Vector[] = this.input
		.split("\n")
		.map((v) => vector(...(v.split(",").map(Number) as [number, number])));

	override gridFromInput(): string[][] {
		const size =
			Math.max(
				...this.input
					.split("\n")
					.flatMap((v) => v.split(","))
					.map(Number),
			) + 1;
		return Grid.generate(size, size);
	}

	open: Node[] = [new Node(0, 0, 0, 0)];
	closed = new Map<string, number>();

	astar(): number | undefined {
		const end = vector(this.width - 1, this.height - 1);

		while (this.open.length) {
			const current = this.open.reduce((a, v) =>
				v.heuristic < a.heuristic ? v : a,
			);
			this.open.splice(this.open.indexOf(current), 1);

			if (current.eq(end)) {
				return current.cost;
			}

			for (const dir of [TOP, BOTTOM, LEFT, RIGHT]) {
				const next = current.add(dir);
				const node = new Node(
					next.x,
					next.y,
					current.cost + 1,
					current.cost + 1 + Math.abs(next.distance(end)),
					current,
				);

				if (
					!this.inGrid(next) ||
					this.get(next) === "#" ||
					(this.closed.has(node.id) &&
						this.closed.get(node.id)! < current.cost) ||
					this.open.some((v) => v.betterThan(next, node.cost))
				) {
					continue;
				}

				this.open.push(node);
			}

			this.closed.set(current.id, current.cost);
		}
	}

	part1(): number {
		for (let i = 0; i < 1024; i++) {
			this.set(this.corrupted[i]!, "#");
		}

		return this.astar()!;
	}

	part2(): string {
		for (const vector of this.corrupted) {
			this.set(vector, "#");

			this.open = [new Node(0, 0, 0, 0)];
			this.closed = new Map();

			if (this.astar() === undefined) {
				return `${vector.x},${vector.y}`;
			}
		}
		throw new Error("All memory corrupted without path blocked");
	}
}
