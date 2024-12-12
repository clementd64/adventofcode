interface Region {
	area: number;
	perimeter: number;
}

function part1(input: string): number {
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
				console.log(
					y,
					x,
					field[y][x] !== field[y - 1][x],
					field[y][x],
					field[y - 1][x],
				);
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

	const regions = new Map<symbol, Region>();
	for (let y = 0; y < field.length; y++) {
		for (let x = 0; x < field[y].length; x++) {
			const f = field[y][x];
			if (!regions.has(f)) {
				regions.set(f, { area: 0, perimeter: 0 });
			}
			regions.get(f).area++;

			if ((field[y - 1] ?? [])[x] !== f) {
				regions.get(f).perimeter++;
			}
			if ((field[y + 1] ?? [])[x] !== f) {
				regions.get(f).perimeter++;
			}
			if (field[y][x - 1] !== f) {
				regions.get(f).perimeter++;
			}
			if (field[y][x + 1] !== f) {
				regions.get(f).perimeter++;
			}
		}
	}

	const keys = [...regions.keys()];
	console.log(
		field
			.map((l) =>
				l.map((v) => String.fromCodePoint(97 + keys.indexOf(v))).join(""),
			)
			.join("\n"),
		"\n",
	);

	return regions
		.values()
		.map((v) => v.area * v.perimeter)
		.reduce((a, v) => a + v, 0);
}

export default { part1 } satisfies Day;
