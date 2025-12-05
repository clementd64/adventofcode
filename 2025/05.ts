import { Base } from "$lib";

export default class extends Base {
	fresh = this.input
		.split("\n\n")[0]!
		.split("\n")
		.map((v) => ({
			start: Number(v.split("-")[0]),
			end: Number(v.split("-")[1]),
		}))
		.sort((a, b) => a.start - b.start);

	ingredients = this.input.split("\n\n")[1]!.split("\n").map(Number);

	part1(): number {
		return this.ingredients.reduce(
			(a, v) =>
				this.fresh.some(({ start, end }) => v >= start && v <= end) ? a + 1 : a,
			0,
		);
	}

	part2(): number {
		const merged = [this.fresh[0]!];
		for (const current of this.fresh) {
			const previous = merged.slice(-1)[0]!;
			if (current.start <= previous.end + 1) {
				previous.end = Math.max(previous.end, current.end);
			} else {
				merged.push(current);
			}
		}
		return merged.reduce((a, v) => a + v.end - v.start + 1, 0);
	}
}
