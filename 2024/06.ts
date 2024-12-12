function part1(input: string): number {
	const grid = input.split("\n").map((v) => v.split(""));

	let x: number;
	let y: number;
	let direction: [number, number] = [-1, 0];

	initialPosition: for (let i = 0; i < grid.length; i++) {
		for (let j = 0; j < grid[i].length; j++) {
			if (grid[i][j] === "^") {
				x = j;
				y = i;
				break initialPosition;
			}
		}
	}

	while (y >= 0 && x >= 0 && y < grid.length && x < grid[y].length) {
		const ny = y + direction[0];
		const nx = x + direction[1];

		if ((grid[ny] ?? [])[nx] === "#") {
			if (direction[0] === -1 && direction[1] === 0) {
				direction = [0, 1];
			} else if (direction[0] === 0 && direction[1] === 1) {
				direction = [1, 0];
			} else if (direction[0] === 1 && direction[1] === 0) {
				direction = [0, -1];
			} else if (direction[0] === 0 && direction[1] === -1) {
				direction = [-1, 0];
			}
		} else {
			grid[y][x] = "X";
			y = ny;
			x = nx;
		}
	}

	console.log(grid.map((v) => v.join("")).join("\n"), "\n");
	return grid.flat().reduce((a, v) => (v === "X" ? a + 1 : a), 0);
}

export default { part1 } satisfies Day;
