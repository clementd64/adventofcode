function part1(input: string): number {
	const grid = input.split("\n");
	let total = 0;

	// horizontal
	for (let y = 0; y < grid.length; y++) {
		for (let x = 0; x < grid[0].length - 3; x++) {
			if (["XMAS", "SAMX"].includes(grid[y].slice(x, x + 4))) {
				total++;
			}
		}
	}

	// vertical
	for (let y = 0; y < grid.length - 3; y++) {
		for (let x = 0; x < grid[0].length; x++) {
			const word =
				grid[y][x] + grid[y + 1][x] + grid[y + 2][x] + grid[y + 3][x];
			if (["XMAS", "SAMX"].includes(word)) {
				total++;
			}
		}
	}

	// diagonal right
	for (let y = 0; y < grid.length - 3; y++) {
		for (let x = 0; x < grid[0].length - 3; x++) {
			const word =
				grid[y + 3][x] +
				grid[y + 2][x + 1] +
				grid[y + 1][x + 2] +
				grid[y][x + 3];
			if (["XMAS", "SAMX"].includes(word)) {
				total++;
			}
		}
	}

	// diagonal left
	for (let y = 0; y < grid.length - 3; y++) {
		for (let x = 0; x < grid[0].length - 3; x++) {
			const word =
				grid[y][x] +
				grid[y + 1][x + 1] +
				grid[y + 2][x + 2] +
				grid[y + 3][x + 3];
			if (["XMAS", "SAMX"].includes(word)) {
				total++;
			}
		}
	}

	return total;
}

function part2(input: string): number {
	const grid = input.split("\n");
	let total = 0;

	for (let y = 1; y < grid.length - 1; y++) {
		for (let x = 1; x < grid[0].length - 1; x++) {
			if (
				grid[y][x] === "A" &&
				((grid[y - 1][x - 1] === "M" && grid[y + 1][x + 1] === "S") ||
					(grid[y - 1][x - 1] === "S" && grid[y + 1][x + 1] === "M")) &&
				((grid[y - 1][x + 1] === "M" && grid[y + 1][x - 1] === "S") ||
					(grid[y - 1][x + 1] === "S" && grid[y + 1][x - 1] === "M"))
			) {
				total++;
			}
		}
	}

	return total;
}

export default { part1, part2 } satisfies Day;
