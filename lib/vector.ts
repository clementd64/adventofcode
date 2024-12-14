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
}

export function vector(x: number, y: number) {
	return new Vector(x, y);
}
