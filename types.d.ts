type Part = (input: string) => unknown;

interface Day {
	part1: Part;
	part2?: Part;
}
