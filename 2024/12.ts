interface Region {
	area: number;
	perimeter: number;
}

function buildRegions(input: string): symbol[][] {
	const lines = input.split("\n");
	const field: symbol[][] = [];

	for (let y = 0; y < lines.length; y++) {
		field[y] ??= [];
		for (let x = 0; x < lines[y].length; x++) {
			// propagate from left
			if (lines[y][x] === lines[y][x - 1]) {
				field[y][x] = field[y][x - 1];
			}
			// propagate from top
			if (y > 0 && lines[y][x] === lines[y - 1][x]) {
				if (field[y][x] === undefined) {
					// not propagated from left
					field[y][x] = field[y - 1][x];
					continue;
				}
				// forward left propagation to top
				if (field[y][x] !== field[y - 1][x]) {
					const toReplace = field[y - 1][x];
					for (let i = 0; i < field.length; i++) {
						for (let j = 0; j < field[i].length; j++) {
							if (field[i][j] === toReplace) {
								field[i][j] = field[y][x];
							}
						}
					}
				}
			}

			if (field[y][x] === undefined) {
				field[y][x] = Symbol(lines[y][x]);
			}
		}
	}

	return field;
}

function regionsPrice(regions: Map<symbol, Region>): number {
	return regions
		.values()
		.map((v) => v.area * v.perimeter)
		.reduce((a, v) => a + v, 0);
}

function part1(input: string): number {
	const field = buildRegions(input);

	const regions = new Map<symbol, Region>();
	for (let y = 0; y < field.length; y++) {
		for (let x = 0; x < field[y].length; x++) {
			const current = field[y][x];

			if (!regions.has(current)) {
				regions.set(current, { area: 0, perimeter: 0 });
			}
			regions.get(current).area++;

			const neighbor = {
				top: (field[y - 1] ?? [])[x],
				bottom: (field[y + 1] ?? [])[x],
				left: field[y][x - 1],
				right: field[y][x + 1],
			};

			if (current !== neighbor.top) {
				regions.get(current).perimeter++;
			}
			if (current !== neighbor.right) {
				regions.get(current).perimeter++;
			}
			if (current !== neighbor.bottom) {
				regions.get(current).perimeter++;
			}
			if (current !== neighbor.left) {
				regions.get(current).perimeter++;
			}
		}
	}

	return regionsPrice(regions);
}

function part2(input: string): number {
	const field = buildRegions(input);

	const regions = new Map<symbol, Region>();
	for (let y = 0; y < field.length; y++) {
		for (let x = 0; x < field[y].length; x++) {
			const current = field[y][x];

			if (!regions.has(current)) {
				regions.set(current, { area: 0, perimeter: 0 });
			}
			regions.get(current).area++;

			const neighbor = {
				top: (field[y - 1] ?? [])[x],
				bottom: (field[y + 1] ?? [])[x],
				left: field[y][x - 1],
				right: field[y][x + 1],
				top_left: (field[y - 1] ?? [])[x - 1],
				top_right: (field[y - 1] ?? [])[x + 1],
				bottom_left: (field[y + 1] ?? [])[x - 1],
				bottom_right: (field[y + 1] ?? [])[x + 1],
			};

			if (
				(current !== neighbor.top && current !== neighbor.left) ||
				(current === neighbor.top &&
					current === neighbor.left &&
					current !== neighbor.top_left)
			) {
				regions.get(current).perimeter++;
			}
			if (
				(current !== neighbor.top && current !== neighbor.right) ||
				(current === neighbor.top &&
					current === neighbor.right &&
					current !== neighbor.top_right)
			) {
				regions.get(current).perimeter++;
			}
			if (
				(current !== neighbor.bottom && current !== neighbor.left) ||
				(current === neighbor.bottom &&
					current === neighbor.left &&
					current !== neighbor.bottom_left)
			) {
				regions.get(current).perimeter++;
			}
			if (
				(current !== neighbor.bottom && current !== neighbor.right) ||
				(current === neighbor.bottom &&
					current === neighbor.right &&
					current !== neighbor.bottom_right)
			) {
				regions.get(current).perimeter++;
			}
		}
	}

	return regionsPrice(regions);
}

export default { part1, part2 } satisfies Day;
