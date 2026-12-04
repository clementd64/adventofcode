import { Base } from "#lib";

export default class extends Base {
	part1(): number {
		return this.input.split("\n").reduce((a, input) => {
			for (let count = 1; ; count++) {
				const shards: string[] = [];
				let valid = true;
				for (let i = 0; i < input.length; i++) {
					if (input[i] === "?") continue;
					if (!shards[i % count]) {
						shards[i % count] = input[i]!;
					}
					if (shards[i % count] !== input[i]) {
						valid = false;
						break;
					}
				}
				if (valid) {
					return a + count;
				}
			}
		}, 0);
	}

	part2(): number {
		return 0;
	}
}
