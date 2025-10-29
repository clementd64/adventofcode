import type { Vector } from "./vector";

export default <T extends Constructor<BaseInterface>>(Base: T) => {
	abstract class Mixin extends Base {
		protected readonly grid: string[][] = this.input
			.split("\n")
			.map((v) => v.split(""));

		protected get width(): number {
			return this.grid[0]?.length ?? 0;
		}

		protected get height(): number {
			return this.grid.length;
		}

		protected get(x: number, y: number): string | undefined {
			return (this.grid[y] ?? [])[x];
		}

		protected inGrid(vector: Vector): boolean {
			return (
				vector.x >= 0 &&
				vector.x < this.width &&
				vector.y >= 0 &&
				vector.y < this.height
			);
		}
	}
	return Mixin;
};
