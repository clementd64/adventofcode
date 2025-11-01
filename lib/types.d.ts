// biome-ignore lint/suspicious/noExplicitAny: required for mixin
type Constructor<T = NonNullable<unknown>> = abstract new (...args: any[]) => T;

interface BaseInterface {
	input: string;
	part1(): unknown;
	part2(): unknown;
}

interface BaseConstructor {
	new (input: string, part?: 1 | 2): BaseInterface;
}
