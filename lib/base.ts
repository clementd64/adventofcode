export default abstract class implements BaseInterface {
	constructor(
		public input: string,
		public part?: 1 | 2,
	) {}

	abstract part1(): unknown;
	abstract part2(): unknown;
}
