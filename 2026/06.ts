import { Base } from "#lib";

export default class extends Base {
	private readonly lights = this.input.split("\n").reduce((a, l) => {
		const [light, wires] = l.split("-");
		const lm = a.getOrInsertComputed(Number(light), () => new Set());
		for (const wire of wires!.split(",")) {
			lm.add(Number(wire));
			a.getOrInsertComputed(Number(wire), () => new Set()).add(Number(light));
		}
		return a;
	}, new Map<number, Set<number>>());

	distances(from: number) {
		const lights = new Map<number, number>([[from, 0]]);
		const queue = [from];

		while (queue.length) {
			const light = queue.shift()!;
			const distance = lights.get(light)! + 1;
			for (const adjacent of this.lights.get(light)!) {
				if (lights.has(adjacent)) continue;
				lights.set(adjacent, distance);
				queue.push(adjacent);
			}
		}

		return lights;
	}

	part1(): number {
		const corners: number[] = [];
		for (const [k, v] of this.lights) {
			if (v.size === 2) {
				corners.push(k);
			}
		}
		const distances = corners.map((v) => this.distances(v));
		const get = (l: number) => distances.map((d) => d.get(l)!);

		let max = [0, distances.map(() => 0)] as [number, number[]];
		const queue = [corners[0]!];
		const history = new Set<number>();

		while (queue.length) {
			const light = queue.shift()!;
			const d = get(light);
			if (
				d[0]! === d[1]! &&
				d[1]! === d[2]! &&
				d[2]! === d[3]! &&
				d[0]! > max[1][0]! &&
				d[1]! > max[1][1]! &&
				d[2]! > max[1][2]! &&
				d[3]! > max[1][3]!
			) {
				max = [light, d];
			}

			for (const adjacent of this.lights.get(light)!) {
				if (history.has(adjacent)) continue;
				history.add(adjacent);
				queue.push(adjacent);
			}
		}

		return max[0];
	}

	part2(): number {
		return 0;
	}
}
