import { Base } from "$lib";

export default class extends Base {
	rotations = this.input.split("\n").map((v) => ({
		direction: v[0] === "R" ? 1 : -1,
		distance: Number(v.slice(1)),
	}));

	mod(v: number) {
		return ((v % 100) + 100) % 100;
	}

	part1(): number {
		let password = 0;
		let dial = 50;

		for (const rotation of this.rotations) {
			dial = this.mod(dial + rotation.distance * rotation.direction);

			if (dial === 0) {
				password++;
			}
		}

		return password;
	}

	part2(): number {
		let password = 0;
		let dial = 50;

		for (const rotation of this.rotations) {
			for (let i = 0; i < rotation.distance; i++) {
				dial = this.mod(dial + rotation.direction);

				if (dial === 0) {
					password++;
				}
			}
		}

		return password;
	}
}
