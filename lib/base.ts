import { expect, vi } from "vitest";

export default abstract class Base implements BaseInterface {
	public input: string;
	public part?: 1 | 2;

	constructor(input: string, part?: 1 | 2, _options?: unknown) {
		this.input = input;
		this.part = part;
	}

	abstract part1(): unknown;
	abstract part2(): unknown;

	static test1 = vi.defineHelper(function <Options>(
		this: new (
			input: string,
			part: 1 | 2,
			options?: Options,
		) => Base,
		input: string,
		expected: unknown,
		options?: Options,
	): void {
		expect(new this(input, 1, options).part1()).toBe(expected);
	});

	static test2 = vi.defineHelper(function <Options>(
		this: new (
			input: string,
			part: 1 | 2,
			options?: Options,
		) => Base,
		input: string,
		expected: unknown,
		options?: Options,
	): void {
		expect(new this(input, 2, options).part2()).toBe(expected);
	});
}
