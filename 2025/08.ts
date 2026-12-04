import { Base, type Vector3, vector3 } from "#lib";

class Link {
	readonly distance: number;

	public readonly from: Vector3;
	public readonly to: Vector3;

	constructor(from: Vector3, to: Vector3) {
		this.from = from;
		this.to = to;
		this.distance = this.from.distance(this.to);
	}

	has(v: Vector3) {
		return this.from.eq(v) || this.to.eq(v);
	}

	get vectors(): [string, string] {
		return [this.from.toString(), this.to.toString()];
	}
}

export default class extends Base {
	private count: number;

	constructor(
		input: string,
		part?: 1 | 2,
		{ count = 1000 }: { count?: number } = {},
	) {
		super(input, part);
		this.count = count;
	}

	boxes = this.input
		.split("\n")
		.map((v) =>
			vector3(...(v.split(",").map(Number) as [number, number, number])),
		);

	distances = this.boxes
		.flatMap((v, i) => this.boxes.slice(i + 1).map((j) => new Link(v, j)))
		.sort((a, b) => a.distance - b.distance);

	part1(): number {
		const clusters: Set<string>[] = [];

		for (let i = 0; i < this.count; i++) {
			const [c0, c1] = [this.distances[i]!.from, this.distances[i]!.to].map(
				(v) => clusters.find((w) => w.has(v.toString())),
			);

			switch (true) {
				case c0 === undefined && c1 === undefined:
					clusters.push(new Set(this.distances[i]!.vectors));
					break;
				case c0 === c1:
					break;
				case c0 !== undefined && c1 !== undefined:
					c1.forEach((v) => void c0.add(v));
					clusters.splice(clusters.indexOf(c1), 1);
					this.distances[i]!.vectors.forEach((v) => void c0.add(v));
					break;
				case c0 !== undefined:
					this.distances[i]!.vectors.forEach((v) => void c0.add(v));
					break;
				case c1 !== undefined:
					this.distances[i]!.vectors.forEach((v) => void c1.add(v));
					break;
				default:
					new Error("Unhandled condition");
			}
		}

		return clusters
			.sort((a, b) => b.size - a.size)
			.slice(0, 3)
			.reduce((a, v) => a * v.size, 1);
	}

	part2(): number {
		const clusters: Set<string>[] = [];

		for (let i = 0; i < this.distances.length; i++) {
			const [c0, c1] = [this.distances[i]!.from, this.distances[i]!.to].map(
				(v) => clusters.find((w) => w.has(v.toString())),
			);

			switch (true) {
				case c0 === undefined && c1 === undefined:
					clusters.push(new Set(this.distances[i]!.vectors));
					break;
				case c0 === c1:
					break;
				case c0 !== undefined && c1 !== undefined:
					c1.forEach((v) => void c0.add(v));
					clusters.splice(clusters.indexOf(c1), 1);
					this.distances[i]!.vectors.forEach((v) => void c0.add(v));
					break;
				case c0 !== undefined:
					this.distances[i]!.vectors.forEach((v) => void c0.add(v));
					break;
				case c1 !== undefined:
					this.distances[i]!.vectors.forEach((v) => void c1.add(v));
					break;
				default:
					new Error("Unhandled condition");
			}

			if (clusters.length === 1 && clusters[0]!.size === this.boxes.length) {
				return this.distances[i]!.from.x * this.distances[i]!.to.x;
			}
		}

		throw new Error("Unterminated");
	}
}
