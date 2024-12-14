// biome-ignore lint/suspicious/noExplicitAny: required for mixin
type Constructor<T = NonNullable<unknown>> = abstract new (...args: any[]) => T;

type Part = (input: string) => unknown;

interface Day {
	part1: Part;
	part2?: Part;
}

interface BaseInterface {
	input: string;
	part1(): unknown;
	part2?(): unknown;
}

interface BaseConstructor {
	new (input: string): BaseInterface;
}

interface Vector {
	x: number;
	y: number;
}
