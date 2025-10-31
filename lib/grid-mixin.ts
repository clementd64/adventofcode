import { Vector, vector } from "$lib";

export class Grid {
	constructor(public readonly grid: string[][]) {}

	get width(): number {
		return this.grid[0]?.length ?? 0;
	}

	get height(): number {
		return this.grid.length;
	}

	get(x: number, y: number): string | undefined;
	get(vector: Vector): string | undefined;
	get(x: number | Vector, y?: number): string | undefined {
		if (x instanceof Vector) {
			return (this.grid[x.y] ?? [])[x.x];
		}

		return (this.grid[y!] ?? [])[x];
	}

	set(x: number, y: number, value: string): void;
	set(vector: Vector, value: string): void;
	set(a: number | Vector, b?: number | string, c?: string): void {
		if (a instanceof Vector && this.grid[a.y]) {
			this.grid[a.y]![a.x] = b as string;
		}

		if (this.grid[b as number]) {
			this.grid[b as number]![a as number] = c as string;
		}
	}

	inGrid(vector: Vector): boolean {
		return (
			vector.x >= 0 &&
			vector.x < this.width &&
			vector.y >= 0 &&
			vector.y < this.height
		);
	}

	forEach(callback: (value: string, vector: Vector) => void): void {
		for (let y = 0; y < this.height; y++) {
			for (let x = 0; x < this.width; x++) {
				callback(this.grid[y]![x]!, vector(x, y));
			}
		}
	}

	reduce<T>(
		callback: (previous: T, value: string, vector: Vector) => T,
		initial: T,
	): T {
		let current = initial;
		for (let y = 0; y < this.height; y++) {
			for (let x = 0; x < this.width; x++) {
				current = callback(current, this.grid[y]![x]!, vector(x, y));
			}
		}
		return current;
	}
}

export default <T extends Constructor<BaseInterface>>(Base: T) => {
	abstract class Mixin extends Base {
		readonly #grid = new Grid(this.input.split("\n").map((v) => v.split("")));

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
		protected inGrid = this.#grid.inGrid;
		protected forEach = this.#grid.forEach;
		protected reduce = this.#grid.reduce;
	}
	return Mixin;
};
