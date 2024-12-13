interface Vector {
	x: number;
	y: number;
}

interface Position {
	pos: Vector;
	direction: Vector;
}

function right(vector: Vector): Vector {
	if (vector.x === 0 && vector.y === -1) {
		return { x: 1, y: 0 };
	}

	if (vector.x === 1 && vector.y === 0) {
		return { x: 0, y: 1 };
	}

	if (vector.x === 0 && vector.y === 1) {
		return { x: -1, y: 0 };
	}

	if (vector.x === -1 && vector.y === 0) {
		return { x: 0, y: -1 };
	}
}

function getInitialPosition(grid: string[][]): Position {
	for (let y = 0; y < grid.length; y++) {
		for (let x = 0; x < grid[y].length; x++) {
			if (grid[y][x] === "^") {
				return {
					pos: { x, y },
					direction: { x: 0, y: -1 },
				};
			}
		}
	}
}

function* foreach(grid: string[][], initial: Position): Generator<Position> {
	// deep copy
	const pos: Position = {
		pos: { ...initial.pos },
		direction: { ...initial.direction },
	};

	while (
		pos.pos.y >= 0 &&
		pos.pos.x >= 0 &&
		pos.pos.y < grid.length &&
		pos.pos.x < grid[pos.pos.y].length
	) {
		const next = {
			x: pos.pos.x + pos.direction.x,
			y: pos.pos.y + pos.direction.y,
		};

		if ((grid[next.y] ?? [])[next.x] === "#") {
			pos.direction = right(pos.direction);
		} else {
			yield pos;
			pos.pos = next;
		}
	}
}

function part1(input: string): number {
	const grid = input.split("\n").map((v) => v.split(""));
	const initial = getInitialPosition(grid);
	for (const pos of foreach(grid, initial)) {
		grid[pos.pos.y][pos.pos.x] = "X";
	}
	return grid.flat().reduce((a, v) => (v === "X" ? a + 1 : a), 0);
}

function part2(input: string): number {
	const grid = input.split("\n").map((v) => v.split(""));
	const initial = getInitialPosition(grid);
	let total = 0;

	// {
	// 	pos: {
	// 		x: initial.pos.x + initial.direction.x,
	// 		y: initial.pos.y + initial.direction.y,
	// 	},
	// 	direction: initial.direction,
	// }

	const history = new Set<string>();
	for (const pos of foreach(grid, initial)) {
		grid[pos.pos.y][pos.pos.x] = "#";

		const key = `${pos.pos.x},${pos.pos.y}`;
		if (!history.has(key)) {
			const h = new Set<string>();
			for (const p of foreach(grid, initial)) {
				const key = `${p.pos.x},${p.pos.y},${p.direction.x},${p.direction.y}`;
				if (h.has(key)) {
					total++;
					break;
				}
				h.add(key);
			}
		}

		history.add(key);

		grid[pos.pos.y][pos.pos.x] = "X";
	}

	return total;
}

export default { part1, part2 } satisfies Day;
