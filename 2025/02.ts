import { Base } from "$lib";

export default class extends Base {
	ranges = this.input.split(",").map((v) => ({
		start: Number(v.split("-")[0]),
		end: Number(v.split("-")[1]),
	}));

	match(regex: RegExp) {
		let sum = 0;
		for (const range of this.ranges) {
			for (let i = range.start; i <= range.end; i++) {
				if (i.toString().match(regex)) {
					sum += i;
				}
			}
		}
		return sum;
	}

	part1(): number {
		return this.match(/^(\d+)\1$/);
	}

	part2(): number {
		return this.match(/^(\d+)\1+$/);
	}
}
