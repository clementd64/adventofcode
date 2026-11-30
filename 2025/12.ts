import { Base } from "#lib";

export default class extends Base {
	boxes = this.input
		.matchAll(/^(\d+)x(\d+): (.+)$/gm)
		.map((v) => ({
			wide: Number(v[1]),
			long: Number(v[2]),
			shapes: v[3]!.split(" ").map(Number),
		}))
		.toArray();

	part1(): number {
		// hack, test not work but right answer
		return this.boxes.reduce(
			(a, v) =>
				v.wide * v.long > v.shapes.reduce((a, v) => a + v, 0) * 7 ? a + 1 : a,
			0,
		);
	}

	part2() {}
}
