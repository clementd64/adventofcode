import { Base } from "$lib";

export default class extends Base {
	banks = this.input.split("\n");

	part1(): number {
		let total = 0;
		for (const bank of this.banks) {
			let upper = 0;
			for (let i = upper + 1; i < bank.length - 1; i++) {
				if (bank[i]! > bank[upper]!) {
					upper = i;
				}
			}

			let lower = upper + 1;
			for (let i = lower + 1; i < bank.length; i++) {
				if (bank[i]! > bank[lower]!) {
					lower = i;
				}
			}

			total += Number(bank[upper]! + bank[lower]!);
		}
		return total;
	}

	part2(): number {
		let total = 0;
		for (const bank of this.banks) {
			let last = -1;
			const numbers: string[] = [];

			for (let digit = 11; digit >= 0; digit--) {
				let d = last + 1;
				for (let i = d + 1; i < bank.length - digit; i++) {
					if (bank[i]! > bank[d]!) {
						d = i;
					}
				}
				last = d;
				numbers.push(bank[d]!);
			}

			total += Number(numbers.join(""));
		}
		return total;
	}
}
