import { expect, test } from "vitest";
import Runner from "./03";

test("part 1", () => {
	expect(
		new Runner(`#...#
.....
.....
.....
#...#`).part1(),
	).toBe(1);
	expect(
		new Runner(`.#..#
.....
.....
.#..#
.....`).part1(),
	).toBe(1);
	expect(
		new Runner(`.....
.....
.##..
.##..
.....`).part1(),
	).toBe(1);
	expect(
		new Runner(`#.###
.##.#
##.##
.#.#.
.##.#`).part1(),
	).toBe(1);
	expect(
		new Runner(`#..#
.##.
.##.
#..#`).part1(),
	).toBe(2);
	expect(
		new Runner(`#...#
.....
..#.#
.....
#.#.#`).part1(),
	).toBe(2);
	expect(
		new Runner(`#...#..
.......
..#...#
.......
#...#..
.......
..#...#`).part1(),
	).toBe(2);
	expect(
		new Runner(`.##..
.##.#
.....
#.##.
..##.`).part1(),
	).toBe(2);
	expect(
		new Runner(`#.#.#
.....
#.#.#
.....
#.#.#`).part1(),
	).toBe(5);
	expect(
		new Runner(`#####
#####
#####
#####
#####`).part1(),
	).toBe(30);
});

test.todo("part 2", () => {
	expect(
		new Runner(`#...#
.....
.....
.....
#...#`).part1(),
	).toBe(1);
	expect(
		new Runner(`.#...
....#
.....
#....
...#.`).part1(),
	).toBe(1);
	expect(
		new Runner(`..#..
.....
#...#
.....
..#..`).part1(),
	).toBe(1);
	expect(
		new Runner(`....#..
.......
#......
.......
......#
.......
..#....`).part1(),
	).toBe(1);
	expect(
		new Runner(`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`).part1(),
	).toBe(6);
	expect(
		new Runner(`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`).part1(),
	).toBe(6);
	expect(
		new Runner(`#.###
.##.#
##.##
.#.#.
.##.#`).part1(),
	).toBe(5);
	expect(
		new Runner(`#######
#######
#######
#######
#######
#######
#######`).part1(),
	).toBe(196);
});
