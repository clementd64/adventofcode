import {
	Base,
	BOTTOM,
	GridMixin,
	LEFT,
	RIGHT,
	TOP,
	type Vector,
	vector,
} from "$lib";

const ROBOT = "@";
const WALL = "#";
const BOX = "O";
const LBOX = "[";
const RBOX = "]";
const EMPTY = ".";

class WallInPath extends Error {}

export default class extends GridMixin(Base) {
	moves = this.input.split("\n\n")[1]!;
	robot: Vector = this.reduce(
		(a, value, vector) => (value === "@" ? vector : a),
		vector(0, 0),
	);

	override gridFromInput(): string[][] {
		const mapping: Record<string, string[]> = {
			[WALL]: [WALL, WALL],
			[BOX]: [LBOX, RBOX],
			[ROBOT]: [ROBOT, EMPTY],
			[EMPTY]: [EMPTY, EMPTY],
		};

		return this.input
			.split("\n\n")[0]!
			.split("\n")
			.map((v) =>
				v
					.split("")
					.flatMap((v) => (this.part === 2 ? (mapping[v] as string[]) : [v])),
			);
	}

	*directions(): Generator<Vector> {
		for (const move of this.moves) {
			switch (move) {
				case "^":
					yield TOP;
					break;
				case ">":
					yield RIGHT;
					break;
				case "v":
					yield BOTTOM;
					break;
				case "<":
					yield LEFT;
					break;
			}
		}
	}

	part1(): number {
		for (const dir of this.directions()) {
			switch (this.get(this.robot.add(dir))) {
				case WALL:
					break;
				case EMPTY:
					this.swap(this.robot, this.robot.add(dir));
					this.robot = this.robot.add(dir);
					break;
				case BOX: {
					// Search last box
					let pos = this.robot.add(dir).add(dir);
					while (this.get(pos) === BOX) pos = pos.add(dir);

					if (this.get(pos) === WALL) break;
					if (this.get(pos) === EMPTY) {
						this.swap(pos, this.robot.add(dir));
						this.swap(this.robot, this.robot.add(dir));
						this.robot = this.robot.add(dir);
						break;
					}
					throw new Error(`Unexpected position ${this.robot} ${dir}`);
				}
				default:
					throw new Error(`Unexpected position ${this.robot} ${dir}`);
			}
		}

		return this.reduce(
			(a, value, vector) => (value === BOX ? a + vector.x + vector.y * 100 : a),
			0,
		);
	}

	part2(): number {
		for (const dir of this.directions()) {
			switch (this.get(this.robot.add(dir))) {
				case WALL:
					break;
				case EMPTY:
					this.swap(this.robot, this.robot.add(dir));
					this.robot = this.robot.add(dir);
					break;
				case RBOX:
				case LBOX: {
					// horizontal move. same as before
					if (dir.y === 0) {
						// Search last box
						let pos = this.robot.add(dir).add(dir);
						while ([RBOX, LBOX].includes(this.get(pos)!)) pos = pos.add(dir);

						if (this.get(pos) === WALL) break;
						if (this.get(pos) === EMPTY) {
							const d = vector(-dir.x, 0);
							while (pos.x !== this.robot.x) {
								this.swap(pos, pos.add(d));
								pos = pos.add(d);
							}
							this.robot = this.robot.add(dir);
							break;
						}
						throw new Error(`Unexpected position ${this.robot} ${dir}`);
					}

					// vertical
					const searchWall = (pos: Vector, searchOtherPart = true) => {
						const next = pos.add(dir);
						if (this.get(next) === WALL) {
							throw new WallInPath();
						}
						if (this.get(next) !== EMPTY) {
							searchWall(next);
						}
						if (searchOtherPart) {
							searchWall(pos.add(this.get(pos) === RBOX ? LEFT : RIGHT), false);
						}
					};
					try {
						searchWall(this.robot.add(dir));
					} catch (e) {
						if (e instanceof WallInPath) {
							break;
						}
						throw e;
					}

					const move = (pos: Vector, moveOtherPart = true) => {
						const next = pos.add(dir);
						if (this.get(next) === WALL) {
							throw new Error(`Wall not detected ${next}`);
						}
						if (this.get(next) !== EMPTY) {
							move(next);
						}
						if (moveOtherPart) {
							move(pos.add(this.get(pos) === RBOX ? LEFT : RIGHT), false);
						}
						this.swap(pos, next);
					};
					move(this.robot.add(dir));
					this.swap(this.robot, this.robot.add(dir));
					this.robot = this.robot.add(dir);
					break;
				}
				default:
					throw new Error(`Unexpected position ${this.robot} ${dir}`);
			}
		}

		return this.reduce(
			(a, value, vector) =>
				value === LBOX ? a + vector.x + vector.y * 100 : a,
			0,
		);
	}
}
