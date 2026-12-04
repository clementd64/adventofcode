import { Base, type Vector, vector } from "#lib";

interface Robot {
	position: Vector;
	velocity: Vector;
}

export default class extends Base {
	private width: number;
	private height: number;

	constructor(
		input: string,
		part?: 1 | 2,
		{ width = 101, height = 103 }: { width?: number; height?: number } = {},
	) {
		super(input, part);
		this.width = width;
		this.height = height;
	}

	robots: Robot[] = [];

	parse() {
		for (const p of this.input.matchAll(/p=(\d+),(\d+) v=(-?\d+),(-?\d+)/g)) {
			this.robots.push({
				position: vector(Number(p[1]), Number(p[2])),
				velocity: vector(Number(p[3]), Number(p[4])),
			});
		}
	}

	getQuadrant(
		position: Vector,
		mw: number,
		mh: number,
	): 0 | 1 | 2 | 3 | undefined {
		if (position.x < mw && position.y < mh) {
			return 0;
		}
		if (position.x > mw && position.y < mh) {
			return 1;
		}
		if (position.x < mw && position.y > mh) {
			return 2;
		}
		if (position.x > mw && position.y > mh) {
			return 3;
		}
	}

	part1(): number {
		this.parse();

		const mw = Math.floor(this.width / 2);
		const mh = Math.floor(this.height / 2);
		const quadrants: Record<0 | 1 | 2 | 3, number> = {
			0: 0,
			1: 0,
			2: 0,
			3: 0,
		};

		for (const robot of this.robots) {
			const position = vector(
				(((robot.position.x + 100 * robot.velocity.x) % this.width) +
					this.width) %
					this.width,
				(((robot.position.y + 100 * robot.velocity.y) % this.height) +
					this.height) %
					this.height,
			);

			const quadrant = this.getQuadrant(position, mw, mh);
			if (quadrant !== undefined) {
				quadrants[quadrant] += 1;
			}
		}

		return Object.values(quadrants).reduce((a, v) => a * v, 1);
	}

	// Detect if any robot collide with any other
	// It works but not sure if it's the real way
	part2() {
		this.parse();

		for (let i = 0; ; i++) {
			const grid = Array.from({ length: this.height }, () =>
				new Array(this.width).fill(" "),
			);
			const pos = new Set<string>();

			for (const robot of this.robots) {
				const position = vector(
					(((robot.position.x + i * robot.velocity.x) % this.width) +
						this.width) %
						this.width,
					(((robot.position.y + i * robot.velocity.y) % this.height) +
						this.height) %
						this.height,
				);

				pos.add(`${position.x},${position.y}`);
				grid[position.y]![position.x] = "#";
			}

			if (pos.size === this.robots.length) {
				console.log(i, "\n", grid.map((v) => v.join("")).join("\n"), "\n\n");
				return i;
			}
		}
	}
}
