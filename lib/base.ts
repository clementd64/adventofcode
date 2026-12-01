export default abstract class implements BaseInterface {
	public input: string;
	public part?: 1 | 2;

	constructor(input: string, part?: 1 | 2) {
		this.input = input;
		this.part = part;
	}

	abstract part1(): unknown;
	abstract part2(): unknown;
}
