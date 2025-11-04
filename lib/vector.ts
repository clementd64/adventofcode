export class Vector {
	constructor(
		public readonly x: number,
		public readonly y: number,
	) {}

	add(vector: Vector): Vector {
		return new Vector(this.x + vector.x, this.y + vector.y);
	}

	sub(vector: Vector): Vector {
		return new Vector(this.x - vector.x, this.y - vector.y);
	}

	eq(vector: Vector): boolean {
		return this.x === vector.x && this.y === vector.y;
	}

	distance(vector: Vector): number {
		return Math.sqrt((this.x - vector.x) ** 2 + (this.y - vector.y) ** 2);
	}

	get right() {
		return vector(-this.y, this.x);
	}

	get left() {
		return vector(this.y, -this.x);
	}

	toString(): string {
		return `vector(${this.x}, ${this.y})`;
	}
}

export function vector(x: number, y: number) {
	return new Vector(x, y);
}

export const TOP = vector(0, -1);
export const BOTTOM = vector(0, 1);
export const LEFT = vector(-1, 0);
export const RIGHT = vector(1, 0);
export const TOP_LEFT = vector(-1, -1);
export const TOP_RIGHT = vector(1, -1);
export const BOTTOM_LEFT = vector(-1, 1);
export const BOTTOM_RIGHT = vector(1, 1);
