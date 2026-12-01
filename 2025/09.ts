import { Base, type Vector, vector } from "#lib";

class Rect {
	readonly area: number;

	public readonly from: Vector;
	public readonly to: Vector;

	constructor(from: Vector, to: Vector) {
		this.from = from;
		this.to = to;
		this.area =
			(Math.abs(this.from.x - this.to.x) + 1) *
			(Math.abs(this.from.y - this.to.y) + 1);
	}

	has(v: Vector) {
		return this.from.eq(v) || this.to.eq(v);
	}

	get vectors(): [string, string] {
		return [this.from.toString(), this.to.toString()];
	}
}

export default class extends Base {
	tiles = this.input
		.split("\n")
		.map((v) => vector(...(v.split(",").map(Number) as [number, number])));

	distances = this.tiles
		.flatMap((v, i) => this.tiles.slice(i + 1).map((j) => new Rect(v, j)))
		.sort((a, b) => b.area - a.area);

	part1(): number {
		return this.distances[0]!.area;
	}

	part2(): number {
		return 0;
	}
}
