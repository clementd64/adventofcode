import Base from "../lib/base";

export default class extends Base {
	private list1: number[] = [];
	private list2: number[] = [];

	private buildList() {
		for (const line of this.input.split("\n")) {
			const [a, b] = line.split(/ +/);
			this.list1.push(Number(a));
			this.list2.push(Number(b));
		}
	}

	part1(): number {
		this.buildList();
		this.list1 = this.list1.sort((a, b) => a - b);
		this.list2 = this.list2.sort((a, b) => a - b);

		let distance = 0;
		for (let i = 0; i < this.list1.length; i++) {
			distance += Math.abs(this.list1[i]! - this.list2[i]!);
		}
		return distance;
	}

	part2(): number {
		this.buildList();

		let similarity = 0;
		for (let i = 0; i < this.list1.length; i++) {
			similarity +=
				this.list1[i]! * this.list2.filter((v) => v === this.list1[i]).length;
		}
		return similarity;
	}
}
