import { expect } from "vitest";

export default abstract class Base implements BaseInterface {
	public input: string;
	public part?: 1 | 2;

	constructor(input: string, part?: 1 | 2) {
		this.input = input;
		this.part = part;
	}

	abstract part1(): unknown;
	abstract part2(): unknown;

	static test1<T extends Base>(
		this: new (
			...args: ConstructorParameters<typeof Base>
		) => T,
		input: string,
		expected: unknown,
	): void {
		expect(new this(input, 1).part1()).toBe(expected);
	}

	static test2<T extends Base>(
		this: new (
			...args: ConstructorParameters<typeof Base>
		) => T,
		input: string,
		expected: unknown,
	): void {
		expect(new this(input, 2).part2()).toBe(expected);
	}
}
