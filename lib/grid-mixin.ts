import { Vector, vector } from "#lib";

export class Grid<T> {
	public readonly grid: (T | undefined)[][];

	constructor(grid: (T | undefined)[][]) {
		this.grid = grid;
	}

	static new<T>(x: number, y: number): Grid<T> {
		return new Grid(Grid.generate(x, y));
	}

	static generate<T>(x: number, y: number) {
		return Array.from({ length: y }, () => Array.from<T>({ length: x }));
	}

	get width(): number {
		return this.grid[0]?.length ?? 0;
	}

	get height(): number {
		return this.grid.length;
	}

	get(x: number, y: number): T | undefined;
	get(vector: Vector): T | undefined;
	get(x: number | Vector, y?: number): T | undefined {
		if (x instanceof Vector) {
			return (this.grid[x.y] ?? [])[x.x];
		}

		return (this.grid[y!] ?? [])[x];
	}

	set(x: number, y: number, value: T | undefined): void;
	set(vector: Vector, value: T | undefined): void;
	set(a: number | Vector, b?: number | T, c?: T | undefined): void {
		if (a instanceof Vector && this.grid[a.y]) {
			this.grid[a.y]![a.x] = b as T;
		}

		if (this.grid[b as number]) {
			this.grid[b as number]![a as number] = c as T;
		}
	}

	swap(a: Vector, b: Vector): void {
		const c = this.get(a);
		this.set(a, this.get(b));
		this.set(b, c);
	}

	inGrid(vector: Vector): boolean {
		return (
			vector.x >= 0 &&
			vector.x < this.width &&
			vector.y >= 0 &&
			vector.y < this.height
		);
	}

	forEach(callback: (value: T, vector: Vector) => void): void {
		for (let y = 0; y < this.height; y++) {
			for (let x = 0; x < this.width; x++) {
				callback(this.grid[y]![x]!, vector(x, y));
			}
		}
	}

	reduce<U>(
		callback: (previous: U, value: T, vector: Vector) => U,
		initial: U,
		{
			start = vector(0, 0),
			end = vector(this.width - 1, this.height - 1),
			filter,
		}: {
			start?: Vector;
			end?: Vector;
			filter?: (value: T, vector: Vector) => boolean;
		} = {},
	): U {
		let current = initial;
		for (let y = start.y; y <= end.y; y++) {
			for (let x = start.x; x <= end.x; x++) {
				if (!filter || filter(this.grid[y]![x]!, vector(x, y))) {
					current = callback(current, this.grid[y]![x]!, vector(x, y));
				}
			}
		}
		return current;
	}

	print(): void {
		console.log(this.grid.map((v) => v.join("")).join("\n"));
	}
}

export default <T extends Constructor<BaseInterface>>(Base: T) => {
	abstract class Mixin extends Base {
		readonly #grid = new Grid(this.gridFromInput());

		protected gridFromInput(): string[][] {
			return this.input.split("\n").map((v) => v.split(""));
		}

		protected get grid() {
			return this.#grid.grid;
		}

		protected get width() {
			return this.#grid.width;
		}

		protected get height() {
			return this.#grid.height;
		}

		protected get = this.#grid.get;
		protected set = this.#grid.set;
		protected swap = this.#grid.swap;
		protected inGrid = this.#grid.inGrid;
		protected forEach = this.#grid.forEach;
		protected reduce = this.#grid.reduce;
		protected printGrid = this.#grid.print;
	}
	return Mixin;
};
