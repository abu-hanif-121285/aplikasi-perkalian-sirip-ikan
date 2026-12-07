import { useId } from "react";
import {
  answerKey,
  buildLattice,
  isCorrect,
  type CellAnswers,
} from "../lib/lattice";

type LatticeProps = {
  a: number;
  b: number;
  revealed?: number;
  showResult?: boolean;
  resultCount?: number;
  activeCell?: number;
  activeDiagonal?: number;
  interactive?: boolean;
  answers?: CellAnswers;
  onAnswer?: (key: string, value: string) => void;
  userTotals?: Record<number, string>;
  userCarries?: Record<number, string>;
  checked?: boolean;
  compact?: boolean;
};

export default function Lattice({
  a,
  b,
  revealed = Infinity,
  showResult = true,
  resultCount = Infinity,
  activeCell = -1,
  activeDiagonal = -1,
  interactive = false,
  answers = {},
  onAnswer,
  userTotals,
  userCarries,
  checked = false,
  compact = false,
}: LatticeProps) {
  const data = buildLattice(a, b);
  const id = useId().replace(/:/g, "");
  const size = 80;
  const x0 = 53;
  const y0 = 44;
  const width = data.cols * size + 108;
  const height = data.rows * size + 100;
  return (
    <svg
      className={`lattice-svg ${compact ? "lattice-compact" : ""}`}
      viewBox={`0 0 ${width} ${height}`}
      role={interactive ? "group" : "img"}
      aria-label={`Kisi diagonal ${a} dikali ${b}${showResult && resultCount >= data.diagonals.length ? `, hasil ${data.result}` : ""}`}
    >
      <defs>
        <linearGradient id={`cell-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f5fcff" />
          <stop offset="1" stopColor="#e8f7fd" />
        </linearGradient>
      </defs>
      {data.top.map((digit, index) => (
        <text
          key={`top-${index}`}
          className="lattice-factor"
          x={x0 + index * size + size / 2}
          y={24}
          textAnchor="middle"
        >
          {digit}
        </text>
      ))}
      {data.side.map((digit, index) => (
        <text
          key={`side-${index}`}
          className="lattice-factor lattice-side"
          x={x0 + data.cols * size + 27}
          y={y0 + index * size + size / 2 + 9}
          textAnchor="middle"
        >
          {digit}
        </text>
      ))}
      {data.cells.map((cell, index) => {
        const x = x0 + cell.col * size;
        const y = y0 + cell.row * size;
        return (
          <g key={`${cell.row}-${cell.col}`}>
            <rect
              x={x}
              y={y}
              width={size}
              height={size}
              fill={activeCell === index ? "#fff1ca" : `url(#cell-${id})`}
              stroke="#98c6dd"
              strokeWidth="1.5"
            />
            {activeDiagonal === cell.power + 1 && (
              <path
                className="diagonal-highlight"
                d={`M${x},${y}h${size}l-${size},${size}Z`}
                fill="#ffdc77"
              />
            )}
            {activeDiagonal === cell.power && (
              <path
                className="diagonal-highlight"
                d={`M${x + size},${y}v${size}h-${size}Z`}
                fill="#ffdc77"
              />
            )}
            <path
              d={`M${x},${y + size}L${x + size},${y}`}
              stroke={activeCell === index ? "#edaa2b" : "#3b82a5"}
              strokeWidth="1.7"
            />
            {(["tens", "units"] as const).map((part) => {
              const key = answerKey(cell, part);
              const cx = x + (part === "tens" ? 22 : 58);
              const cy = y + (part === "tens" ? 23 : 60);
              if (interactive)
                return (
                  <foreignObject
                    key={part}
                    x={cx - 15}
                    y={cy - 16}
                    width="30"
                    height="34"
                  >
                    <input
                      className={`cell-input cell-${part} ${checked ? (isCorrect(answers[key], cell[part]) ? "correct" : "incorrect") : ""}`}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={answers[key] || ""}
                      onChange={(event) =>
                        onAnswer?.(
                          key,
                          event.target.value.replace(/\D/g, "").slice(-1),
                        )
                      }
                      aria-label={`${part === "tens" ? "Puluhan" : "Satuan"} dari ${cell.top} kali ${cell.side}, baris ${cell.row + 1} kolom ${cell.col + 1}`}
                      autoComplete="off"
                    />
                  </foreignObject>
                );
              return (
                <text
                  key={part}
                  className={`lattice-digit lattice-${part} ${index < revealed ? "" : "lattice-placeholder"}`}
                  x={cx}
                  y={cy + 8}
                  textAnchor="middle"
                >
                  {index < revealed ? cell[part] : "\u00b7"}
                </text>
              );
            })}
          </g>
        );
      })}
      <rect
        x={x0}
        y={y0}
        width={data.cols * size}
        height={data.rows * size}
        fill="none"
        stroke="#27678e"
        strokeWidth="2.5"
        rx="1"
      />
      {data.diagonals.map((diagonal) => {
        if (diagonal.power === 0) return null;
        const rawUserCarry = userCarries?.[diagonal.power - 1]?.trim();
        const carryVal = interactive
          ? rawUserCarry && /^\d+$/.test(rawUserCarry)
            ? Number(rawUserCarry)
            : 0
          : showResult && diagonal.power - 1 < resultCount
            ? diagonal.carryIn
            : 0;
        if (carryVal <= 0) return null;
        const startRow = Math.max(0, data.rows - diagonal.power);
        const startCol =
          diagonal.power >= data.rows
            ? data.cols + data.rows - 1 - diagonal.power
            : data.cols - 1;
        const cx = x0 + startCol * size + 50;
        const cy = y0 + startRow * size + 13;
        return (
          <g key={`carry-cell-${diagonal.power}`} className="lattice-carry-group">
            <rect
              x={cx - 11}
              y={cy - 9}
              width="22"
              height="14"
              rx="7"
              fill="#fff3cd"
              stroke="#efb23c"
              strokeWidth="1"
            />
            <text
              className="lattice-carry-digit"
              x={cx}
              y={cy + 2}
              textAnchor="middle"
            >
              +{carryVal}
            </text>
          </g>
        );
      })}
      {(showResult || Boolean(userTotals)) &&
        data.diagonals.map((diagonal) => {
          const atBottom = diagonal.power < data.cols;
          const x = atBottom
            ? x0 + (data.cols - 1 - diagonal.power) * size + size / 2
            : 24;
          const y = atBottom
            ? y0 + data.rows * size + 35
            : y0 +
              (data.rows + data.cols - 1 - diagonal.power) * size +
              size / 2 +
              9;
          const rawTotal = userTotals?.[diagonal.power]?.trim();
          const hasUserTotal = Boolean(rawTotal && /^\d+$/.test(rawTotal));
          const shownDigit = interactive
            ? hasUserTotal
              ? Number(rawTotal) % 10
              : "\u00b7"
            : diagonal.power < resultCount
              ? diagonal.digit
              : "\u00b7";
          const isPlaceholder = interactive
            ? !hasUserTotal
            : diagonal.power >= resultCount;
          return (
            <g key={`result-${diagonal.power}`}>
              {diagonal.power === activeDiagonal && (
                <circle cx={x} cy={y - 9} r="19" fill="#ffde80" />
              )}
              <text
                className={`lattice-result ${isPlaceholder ? "lattice-placeholder" : ""}`}
                x={x}
                y={y}
                textAnchor="middle"
              >
                {shownDigit}
              </text>
            </g>
          );
        })}
      {!compact && (
        <text
          x={width / 2}
          y={height - 2}
          textAnchor="middle"
          className="lattice-caption"
        >
          {interactive
            ? "Isi puluhan di kiri atas, satuan di kanan bawah"
            : "Jumlahkan diagonal dari kanan bawah ke kiri atas"}
        </text>
      )}
    </svg>
  );
}
