import { Base, GridMixin, RIGHT, vector } from "#lib";

export default class extends GridMixin(Base) {
	part1(): number {
		return this.reduce(
			(a, _, i) =>
				a +
				this.reduce(
					(a, _, j) =>
						a +
						Number(
							this.get(j.x, i.y + (j.x - i.x)) === "#" &&
								this.get(i.x, i.y + (j.x - i.x)) === "#",
						),
					0,
					{
						start: i.add(RIGHT),
						end: vector(this.width, i.y),
						filter: (v) => v === "#",
					},
				),
			0,
			{
				filter: (v) => v === "#",
			},
		);
	}

	part2(): number {
		return 0;
	}
}
