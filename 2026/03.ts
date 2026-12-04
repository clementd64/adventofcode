import { Base, GridMixin, RIGHT, vector } from "#lib";

export default class extends GridMixin(Base) {
	part1(): number {
		return this.reduce(
			(a, v, i) =>
				v !== "#"
					? a
					: a +
						this.reduce(
							(a, _, j) =>
								a +
								Number(
									this.get(i.x + (j.x - i.x), i.y) === "#" &&
										this.get(i.x + (j.x - i.x), i.y + (j.x - i.x)) === "#" &&
										this.get(i.x, i.y + (j.x - i.x)) === "#",
								),
							0,
							{
								start: i.add(RIGHT),
								end: vector(this.width, i.y),
							},
						),
			0,
		);
	}

	part2(): number {
		return 0;
	}
}
