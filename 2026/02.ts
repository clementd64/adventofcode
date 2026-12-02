import { Base } from "#lib";

// end with r for step 2 sort. does not impact step 1 since the order is still the same
const WAYPOINTS: Record<string, number> = {
	o: 0,
	y: 1,
	g: 2,
	b: 3,
	v: 4,
	r: 5,
};

export default class extends Base {
	distance(from: string, to: string) {
		return from === to
			? 6 // To next
			: WAYPOINTS[from]! > WAYPOINTS[to]!
				? 6 - WAYPOINTS[from]! + WAYPOINTS[to]!
				: WAYPOINTS[to]! - WAYPOINTS[from]!;
	}

	solve(input: string[]) {
		return input.reduce(
			(a, v, i, arr) => a + this.distance(arr[i - 1] ?? "r", v),
			0,
		);
	}

	part1(): number {
		return this.solve([...this.input]);
	}

	part2(): number {
		return this.solve(
			[...this.input].sort((a, b) => WAYPOINTS[b]! - WAYPOINTS[a]!),
		);
	}
}
