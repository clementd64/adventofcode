export function run1(file: string) {
	let list1: number[] = [];
	let list2: number[] = [];

	for (const line of file.split("\n")) {
		const [a, b] = line.split(/ +/);
		list1.push(Number(a));
		list2.push(Number(b));
	}

	list1 = list1.sort((a, b) => a - b);
	list2 = list2.sort((a, b) => a - b);

	let distance = 0;
	for (let i = 0; i < list1.length; i++) {
		distance += Math.abs(list1[i] - list2[i]);
	}

	return distance;
}

export function run2(file: string) {
	const list1: number[] = [];
	const list2: number[] = [];

	for (const line of file.split("\n")) {
		const [a, b] = line.split(/ +/);
		list1.push(Number(a));
		list2.push(Number(b));
	}

	let similarity = 0;
	for (let i = 0; i < list1.length; i++) {
		similarity += list1[i] * list2.filter((v) => v === list1[i]).length;
	}

	return similarity;
}

export default {
	part1: run1,
	part2: run2,
} satisfies Day;
