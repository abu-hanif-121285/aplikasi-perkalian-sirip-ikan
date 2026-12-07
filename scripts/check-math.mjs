import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = ts.transpileModule(
  fs.readFileSync("src/lib/lattice.ts", "utf8"),
  { compilerOptions: { module: ts.ModuleKind.ESNext } },
).outputText;
const {
  buildLattice,
  randomProblem,
  countCorrectCells,
  answerKey,
  isCorrect,
  isDiagonalTotalCorrect,
  isDiagonalCarryCorrect,
} = await import(
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
);
let comparisons = 0;
const check = (a, b) => {
  const lattice = buildLattice(a, b);
  assert.equal(lattice.result, a * b, `${a} x ${b}`);
  assert.equal(lattice.diagonals.length, String(a).length + String(b).length);
  assert.equal(lattice.diagonals.at(-1).carryOut, 0);
  const weightedCells = lattice.cells.reduce(
    (sum, cell) => sum + cell.product * 10 ** cell.power,
    0,
  );
  assert.equal(weightedCells, a * b);
  for (const diagonal of lattice.diagonals) {
    assert.equal(
      diagonal.total,
      diagonal.values.reduce((sum, digit) => sum + digit, 0) + diagonal.carryIn,
    );
    assert.equal(diagonal.digit + diagonal.carryOut * 10, diagonal.total);
    if (diagonal.power > 0)
      assert.equal(
        diagonal.carryIn,
        lattice.diagonals[diagonal.power - 1].carryOut,
      );
  }
  comparisons++;
};
for (let a = 0; a <= 300; a++) for (let b = 0; b <= 300; b++) check(a, b);
for (let index = 0; index < 10000; index++)
  check(Math.floor(Math.random() * 10000), Math.floor(Math.random() * 10000));
for (const pair of [
  [56, 35],
  [123, 45],
  [234, 156],
  [78, 69],
  [46, 27],
  [9999, 9999],
  [0, 9999],
  [9999, 0],
  [1, 1],
])
  check(...pair);
const example = buildLattice(56, 35);
assert.deepEqual(
  example.cells.map((cell) => [cell.tens, cell.units]),
  [
    [1, 5],
    [1, 8],
    [2, 5],
    [3, 0],
  ],
);
assert.deepEqual(
  example.diagonals.map((diagonal) => diagonal.total),
  [0, 16, 9, 1],
);
const answers = {};
for (const cell of example.cells)
  for (const part of ["tens", "units"])
    answers[answerKey(cell, part)] = String(cell[part]);
assert.equal(countCorrectCells(example, answers), 8);
assert.equal(isCorrect("", 0), false);
assert.equal(isCorrect(" ", 0), false);
assert.equal(isCorrect("0", 0), true);
assert.equal(isCorrect("1.960", 1960), false);
assert.equal(isDiagonalTotalCorrect("6", example.diagonals[1]), true);
assert.equal(isDiagonalTotalCorrect("16", example.diagonals[1]), true);
assert.equal(isDiagonalTotalCorrect("5", example.diagonals[1]), false);
assert.equal(isDiagonalCarryCorrect("1", example.diagonals[1], "6"), true);
assert.equal(isDiagonalCarryCorrect("", example.diagonals[0], "0"), true);
assert.equal(isDiagonalCarryCorrect("", example.diagonals[0], ""), false);
for (const pair of [
  [-1, 2],
  [10000, 1],
  [1.5, 2],
  [NaN, 3],
  [Infinity, 2],
])
  assert.throws(() => buildLattice(...pair));
for (let level = 1; level <= 4; level++) {
  let previous;
  for (let index = 0; index < 300; index++) {
    const pair = randomProblem(level, previous);
    assert.notDeepEqual(pair, previous);
    check(...pair);
    if (level === 2)
      assert.ok(
        buildLattice(...pair).diagonals.some(
          (diagonal) => diagonal.carryOut > 0,
        ),
      );
    previous = pair;
  }
}
console.log(
  `PASS: ${comparisons.toLocaleString()} exact products, place values, carries, validation, and nonrepeating practice questions.`,
);
