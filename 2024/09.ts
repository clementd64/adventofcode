import { Base } from "$lib";

export default class extends Base {
	blocks: (number | undefined)[] = [];

	parseDiskMap() {
		let id = 0;
		for (let i = 0; i < this.input.length; i++) {
			const value = i % 2 === 0 ? id++ : undefined;
			this.blocks.push(
				...Array.from({ length: Number(this.input[i]) }, () => value),
			);
		}
	}

	checksum() {
		return this.blocks.reduce(
			(a, v, i) => (v === undefined ? a : (a as number) + v * i),
			0,
		) as number;
	}

	printBlocks() {
		console.log(this.blocks.map((v) => (v === undefined ? "." : v)).join(""));
	}

	part1(): number {
		this.parseDiskMap();

		let last = this.blocks.length;
		const advance = () => {
			while (this.blocks[last] === undefined) last--;
		};
		advance();

		for (let i = 0; i < this.blocks.length && i < last; i++) {
			if (this.blocks[i] === undefined) {
				this.blocks[i] = this.blocks[last];
				this.blocks[last] = undefined;
				advance();
			}
		}

		return this.checksum();
	}

	part2(): number {
		this.parseDiskMap();

		for (let start = this.blocks.length - 1; start > 0; start--) {
			if (this.blocks[start] === undefined) continue;

			const end = start;
			while (this.blocks[start - 1] === this.blocks[end]) start--;
			const length = end - start + 1;

			for (let e = 0; e < start; e++) {
				if (this.blocks[e] !== undefined) continue;
				const s = e;
				while (e - s + 1 < length && this.blocks[e + 1] === undefined) e++;

				if (e - s + 1 === length) {
					for (let i = 0; i < length; i++) {
						this.blocks[s + i] = this.blocks[start + i];
						this.blocks[start + i] = undefined;
					}
					break;
				}
			}
		}

		return this.checksum();
	}
}
