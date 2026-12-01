import { Base, GridMixin, Vector, vector } from "#lib";

class Node extends Vector {
	public direction: Vector;
	public cost: number;
	public heuristic: number;
	public previous?: Node;

	constructor(
		x: number,
		y: number,
		direction: Vector,
		cost: number,
		heuristic: number,
		previous?: Node,
	) {
		super(x, y);
		this.direction = direction;
		this.cost = cost;
		this.heuristic = heuristic;
		this.previous = previous;
	}

	static from(v: Vector) {
		return new Node(v.x, v.y, vector(1, 0), 0, 0);
	}

	betterThan(v: Vector, cost: number): boolean {
		return this.eq(v) && this.cost <= cost;
	}

	get id() {
		return `${this.toString()}-${this.direction.toString()}`;
	}
}

export default class extends GridMixin(Base) {
	readonly start: Node = Node.from(
		this.reduce(
			(a, value, vector) => (value === "S" ? vector : a),
			vector(0, 0),
		),
	);
	readonly end = this.reduce(
		(a, value, vector) => (value === "E" ? vector : a),
		vector(0, 0),
	);

	open: Node[] = [this.start];
	closed = new Map<string, number>([[this.start.id, 0]]);
	bestPath: Node[] = [];

	astar() {
		while (this.open.length) {
			const current = this.open.reduce((a, v) =>
				v.heuristic < a.heuristic ? v : a,
			);
			this.open.splice(this.open.indexOf(current), 1);

			if (this.get(current) === "E") {
				if (
					this.bestPath.length === 0 ||
					this.bestPath[0]!.cost === current.cost
				) {
					this.bestPath.push(current);
				}
			}

			for (const dir of [
				current.direction,
				current.direction.right,
				current.direction.left,
			]) {
				const next = current.add(dir);
				const cost = current.cost + 1 + (dir.eq(current.direction) ? 0 : 1000);
				const node = new Node(
					next.x,
					next.y,
					dir,
					cost,
					cost + Math.abs(next.distance(this.end)),
					current,
				);

				if (
					this.get(next) === "#" ||
					(this.closed.has(node.id) &&
						this.closed.get(node.id)! < current.cost) ||
					this.open.some((v) => v.betterThan(next, current.cost))
				) {
					continue;
				}

				this.open.push(node);
			}

			this.closed.set(current.id, current.cost);
		}
	}

	part1(): number {
		this.astar();
		return this.bestPath[0]!.cost;
	}

	part2(): number {
		this.astar();

		const closed = new Set<string>();

		for (const bestPath of this.bestPath) {
			for (
				let node: Node | undefined = bestPath;
				node !== undefined;
				node = node.previous
			) {
				closed.add(node.toString());
			}
		}
		return closed.size;
	}
}
