interface Vector {
	x: number;
	y: number;
}

function part1(input: string): number {
	const grid = input.split("\n");
	const height = grid.length;
	const width = grid[0].length;
	const frequencies: Record<string, Vector[]> = {};

	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			if (grid[y][x] !== ".") {
				frequencies[grid[y][x]] ??= [];
				frequencies[grid[y][x]].push({ x, y });
			}
		}
	}

	const antinodes = new Set<string>();
	for (const antennas of Object.values(frequencies)) {
		for (let i = 0; i < antennas.length - 1; i++) {
			for (let j = i + 1; j < antennas.length; j++) {
				const a = antennas[i];
				const b = antennas[j];
				const delta = { x: b.x - a.x, y: b.y - a.y };
				const c = { x: a.x - delta.x, y: a.y - delta.y };
				const d = { x: b.x + delta.x, y: b.y + delta.y };

				if (c.x >= 0 && c.y >= 0 && c.x < width && c.y < height) {
					antinodes.add(`${c.x},${c.y}`);
				}
				if (d.x >= 0 && d.y >= 0 && d.x < width && d.y < height) {
					antinodes.add(`${d.x},${d.y}`);
				}
			}
		}
	}

	return antinodes.size;
}

function part2(input: string): number {
	const grid = input.split("\n");
	const height = grid.length;
	const width = grid[0].length;
	const frequencies: Record<string, Vector[]> = {};

	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			if (grid[y][x] !== ".") {
				frequencies[grid[y][x]] ??= [];
				frequencies[grid[y][x]].push({ x, y });
			}
		}
	}

	const antinodes = new Set<string>();
	for (const antennas of Object.values(frequencies)) {
		for (let i = 0; i < antennas.length - 1; i++) {
			for (let j = i + 1; j < antennas.length; j++) {
				const a = antennas[i];
				const b = antennas[j];
				const delta = { x: b.x - a.x, y: b.y - a.y };

				antinodes.add(`${a.x},${a.y}`);
				antinodes.add(`${b.x},${b.y}`);

				for (
					let n = { x: a.x - delta.x, y: a.y - delta.y };
					n.x >= 0 && n.y >= 0 && n.x < width && n.y < height;
					n = { x: n.x - delta.x, y: n.y - delta.y }
				) {
					antinodes.add(`${n.x},${n.y}`);
				}

				for (
					let n = { x: b.x + delta.x, y: b.y + delta.y };
					n.x >= 0 && n.y >= 0 && n.x < width && n.y < height;
					n = { x: n.x + delta.x, y: n.y + delta.y }
				) {
					antinodes.add(`${n.x},${n.y}`);
				}
			}
		}
	}

	return antinodes.size;
}

export default { part1, part2 } satisfies Day;
