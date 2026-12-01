import { Base } from "#lib";

export default class extends Base {
	readonly containers = this.input
		.trim()
		.split("\n")
		.map(Number)
		.reduce((a, v) => {
			a.set(v, (a.get(v) ?? 0) + 1);
			return a;
		}, new Map<number, number>());

	readonly sorted = this.containers
		.keys()
		.toArray()
		.sort((a, b) => this.containers.get(b)! - this.containers.get(a)!);

	part1(): number {
		return this.sorted.slice(0, 3).reduce((a, v) => a * v);
	}

	part2(): number {
		return this.sorted.slice(-3).reduce((a, v) => a * v);
	}
}
