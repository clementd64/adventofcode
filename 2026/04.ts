import { Base } from "#lib";

export default class extends Base {
	solve(barcode: string) {
		count: for (let count = 1; ; count++) {
			const shards: string[] = [];
			for (let i = 0; i < barcode.length; i++) {
				if (barcode[i] === "?") continue;
				shards[i % count] ??= barcode[i]!;
				if (shards[i % count] !== barcode[i]) {
					continue count;
				}
			}
			return count;
		}
	}

	part1(): number {
		return this.input
			.split("\n")
			.reduce((a, barcode) => a + this.solve(barcode), 0);
	}

	part2(): number {
		return this.solve(this.input.replaceAll("\n", ""));
	}
}
