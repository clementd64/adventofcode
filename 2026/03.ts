import { Base, GridMixin, RIGHT, vector } from "#lib";

export default class extends GridMixin(Base) {
	solve(rotation: boolean) {
		return this.reduce(
			(a, _, i) =>
				a +
				this.reduce(
					(a, _, j) =>
						this.get(j.x - (j.y - i.y), j.y + (j.x - i.x)) === "#" &&
						this.get(vector(i.x - (j.y - i.y), i.y + (j.x - i.x))) === "#"
							? a + 1
							: a,
					0,
					{
						start: i.add(RIGHT),
						end: !rotation ? vector(this.width - 1, i.y) : undefined,
						filter: (v) => v === "#",
					},
				),
			0,
			{
				filter: (v) => v === "#",
			},
		);
	}

	part1(): number {
		return this.solve(false);
	}

	part2(): number {
		return this.solve(true);
	}
}
