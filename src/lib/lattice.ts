export type LatticeCell = {
  row: number;
  col: number;
  top: number;
  side: number;
  product: number;
  tens: number;
  units: number;
  power: number;
};

export type Diagonal = {
  power: number;
  values: number[];
  sum: number;
  carryIn: number;
  total: number;
  digit: number;
  carryOut: number;
};

export const placeNames = [
  "Satuan",
  "Puluhan",
  "Ratusan",
  "Ribuan",
  "Puluh ribuan",
  "Ratus ribuan",
  "Jutaan",
  "Puluh jutaan",
];

export function buildLattice(a: number, b: number) {
  if (
    ![a, b].every(
      (value) => Number.isInteger(value) && value >= 0 && value <= 9999,
    )
  ) {
    throw new Error("Gunakan bilangan bulat dari 0 sampai 9.999.");
  }
  const top = String(a).split("").map(Number);
  const side = String(b).split("").map(Number);
  const cells: LatticeCell[] = [];
  const buckets: number[][] = Array.from(
    { length: top.length + side.length },
    () => [],
  );
  side.forEach((sideDigit, row) => {
    top.forEach((topDigit, col) => {
      const product = topDigit * sideDigit;
      const tens = Math.floor(product / 10);
      const units = product % 10;
      // Each triangle contributes to the place value of its diagonal.
      const power = top.length - 1 - col + side.length - 1 - row;
      cells.push({
        row,
        col,
        top: topDigit,
        side: sideDigit,
        product,
        tens,
        units,
        power,
      });
      buckets[power].push(units);
      buckets[power + 1].push(tens);
    });
  });
  let carry = 0;
  const diagonals: Diagonal[] = buckets.map((values, power) => {
    const sum = values.reduce((total, value) => total + value, 0);
    const carryIn = carry;
    const total = sum + carryIn;
    carry = Math.floor(total / 10);
    return {
      power,
      values,
      sum,
      carryIn,
      total,
      digit: total % 10,
      carryOut: carry,
    };
  });
  const result = Number(
    diagonals
      .map((diagonal) => diagonal.digit)
      .reverse()
      .join(""),
  );
  return {
    a,
    b,
    top,
    side,
    cells,
    diagonals,
    result,
    cols: top.length,
    rows: side.length,
  };
}

export type LatticeData = ReturnType<typeof buildLattice>;
export type CellAnswers = Record<string, string>;
export const answerKey = (cell: LatticeCell, part: "tens" | "units") =>
  `${cell.row}-${cell.col}-${part}`;
export const formatNumber = (value: number) =>
  new Intl.NumberFormat("id-ID").format(value);
export const isCorrect = (answer: string | undefined, expected: number) =>
  !!answer?.trim() &&
  /^\d+$/.test(answer.trim()) &&
  Number(answer) === expected;

export const isDiagonalTotalCorrect = (
  answer: string | undefined,
  diagonal: Diagonal,
) => isCorrect(answer, diagonal.digit) || isCorrect(answer, diagonal.total);

export const isDiagonalCarryCorrect = (
  carryAnswer: string | undefined,
  diagonal: Diagonal,
  totalAnswer?: string,
) =>
  isCorrect(carryAnswer, diagonal.carryOut) ||
  (diagonal.carryOut === 0 &&
    !carryAnswer?.trim() &&
    isDiagonalTotalCorrect(totalAnswer, diagonal));

export function countCorrectCells(data: LatticeData, answers: CellAnswers) {
  return data.cells.reduce(
    (count, cell) =>
      count +
      Number(isCorrect(answers[answerKey(cell, "tens")], cell.tens)) +
      Number(isCorrect(answers[answerKey(cell, "units")], cell.units)),
    0,
  );
}

export function randomProblem(
  level: number,
  previous?: [number, number],
): [number, number] {
  const random = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;
  for (let attempt = 0; attempt < 100; attempt += 1) {
    let pair: [number, number];
    if (level === 1) pair = [random(12, 49), random(2, 9)];
    else if (level === 2) pair = [random(35, 99), random(25, 99)];
    else if (level === 3)
      pair = [
        random(102, 999),
        Math.random() > 0.5 ? random(12, 99) : random(102, 999),
      ];
    else pair = [random(1002, 9999), random(102, 999)];
    if (previous && pair[0] === previous[0] && pair[1] === previous[1])
      continue;
    if (
      level === 2 &&
      !buildLattice(...pair).diagonals.some((diagonal) => diagonal.carryOut > 0)
    )
      continue;
    return pair;
  }
  return level === 1
    ? [12, previous?.[1] === 3 ? 4 : 3]
    : [98, previous?.[1] === 76 ? 77 : 76];
}
