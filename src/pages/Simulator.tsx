import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Grid2X2,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";
import Lattice from "../components/Lattice";
import {
  buildLattice,
  countCorrectCells,
  formatNumber,
  isCorrect,
  isDiagonalCarryCorrect,
  isDiagonalTotalCorrect,
  placeNames,
  type CellAnswers,
} from "../lib/lattice";
import {
  Celebration,
  DiagonalTable,
  PageHeading,
  type Navigate,
} from "../components/Shared";

export default function Simulator({
  navigate,
  speak,
  onComplete,
}: {
  navigate: Navigate;
  speak: (text: string) => void;
  onComplete: () => void;
}) {
  const [aInput, setAInput] = useState("56");
  const [bInput, setBInput] = useState("35");
  const [pair, setPair] = useState<[number, number]>([56, 35]);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"guided" | "explore">("guided");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<CellAnswers>({});
  const [totals, setTotals] = useState<Record<number, string>>({});
  const [carries, setCarries] = useState<Record<number, string>>({});
  const [finalAnswer, setFinalAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const [won, setWon] = useState(false);
  const data = buildLattice(...pair);
  const cellCount = data.cells.length;
  const maxStep = cellCount + data.diagonals.length + 1;
  const activeDiagonal =
    step > cellCount && step < maxStep ? step - cellCount - 1 : -1;
  const resultCount = Math.max(0, step - cellCount);
  const complete = mode === "guided" ? step === maxStep : won;
  useEffect(() => {
    if (complete) onComplete();
  }, [complete, onComplete]);

  const reset = () => {
    setStep(0);
    setAnswers({});
    setTotals({});
    setCarries({});
    setFinalAnswer("");
    setChecked(false);
    setWon(false);
    setHint(false);
  };
  const applyPair = (next: [number, number]) => {
    setPair(next);
    setAInput(String(next[0]));
    setBInput(String(next[1]));
    setError("");
    reset();
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (![aInput, bInput].every((value) => /^\d{1,4}$/.test(value))) {
      setError(
        "Masukkan bilangan bulat 0 sampai 9.999, tanpa titik atau koma.",
      );
      return;
    }
    applyPair([Number(aInput), Number(bInput)]);
  };
  let title = `Siapkan kisi ${data.cols} kolom dan ${data.rows} baris`;
  let explanation = `Angka ${data.top.join(", ")} ada di atas, dan ${data.side.join(", ")} di sisi kanan. Setiap kotak dibagi diagonal. Tekan Mulai untuk mengisi kotak pertama.`;
  if (step > 0 && step <= cellCount) {
    const cell = data.cells[step - 1];
    title = `Kotak ${step}: ${cell.top} x ${cell.side} = ${String(cell.product).padStart(2, "0")}`;
    explanation = `Pada baris ${cell.row + 1}, kolom ${cell.col + 1}, kalikan ${cell.top} dengan ${cell.side}. Tulis ${cell.tens} di segitiga kiri atas (puluhan), lalu ${cell.units} di segitiga kanan bawah (satuan).`;
  } else if (activeDiagonal >= 0) {
    const diagonal = data.diagonals[activeDiagonal];
    title = `Diagonal ${activeDiagonal + 1}: ${placeNames[activeDiagonal].toLowerCase()}`;
    explanation = `${diagonal.values.join(" + ")}${diagonal.carryIn ? ` + ${diagonal.carryIn} (simpanan masuk)` : ""} = ${diagonal.total}. Tulis ${diagonal.digit} pada hasil ${placeNames[activeDiagonal].toLowerCase()}.${diagonal.carryOut ? ` Simpan ${diagonal.carryOut} untuk diagonal berikutnya.` : " Tidak ada simpanan ke diagonal berikutnya."}`;
  } else if (step === maxStep) {
    title = `Hebat! Hasilnya ${formatNumber(data.result)}`;
    explanation = `Baca angka di sisi kiri dari atas ke bawah, kemudian di bagian bawah dari kiri ke kanan. Abaikan nol di depan. Jadi, ${pair[0]} dikali ${pair[1]} sama dengan ${formatNumber(data.result)}.`;
  }
  const correctFields =
    countCorrectCells(data, answers) +
    data.diagonals.reduce(
      (count, diagonal) =>
        count +
        Number(isDiagonalTotalCorrect(totals[diagonal.power], diagonal)) +
        Number(
          isDiagonalCarryCorrect(
            carries[diagonal.power],
            diagonal,
            totals[diagonal.power],
          ),
        ),
      0,
    ) +
    Number(isCorrect(finalAnswer, data.result));
  const allFields = cellCount * 2 + data.diagonals.length * 2 + 1;
  const changeAnswer = (key: string, value: string) => {
    setAnswers((previous) => ({ ...previous, [key]: value }));
    setChecked(false);
    setWon(false);
  };

  return (
    <main className="container page-content">
      <Celebration show={won} />
      <PageHeading
        navigate={navigate}
        eyebrow="LABORATORIUM ANGKA"
        title="Lihat polanya. Pahami perkaliannya."
        description="Satu kotak, satu langkah. Yuk, jelajahi keajaiban metode sirip ikan!"
        onSpeak={() =>
          speak(
            mode === "guided"
              ? `${title}. ${explanation}`
              : "Isi puluhan dan satuan pada setiap kotak. Hitung total setiap diagonal beserta simpanan, lalu tulis hasil akhirnya.",
          )
        }
      />
      <div className="simulator-toolbar">
        <form className="number-form" onSubmit={submit}>
          <label>
            Bilangan pertama
            <input
              type="text"
              inputMode="numeric"
              value={aInput}
              onChange={(event) => setAInput(event.target.value)}
              maxLength={8}
              aria-describedby={error ? "number-error" : undefined}
            />
          </label>
          <span className="multiply-sign">&times;</span>
          <label>
            Bilangan kedua
            <input
              type="text"
              inputMode="numeric"
              value={bInput}
              onChange={(event) => setBInput(event.target.value)}
              maxLength={8}
            />
          </label>
          <button className="button button-primary" type="submit">
            <Grid2X2 size={18} /> Buat Kisi
          </button>
        </form>
        <div className="example-presets">
          <span>Coba contoh</span>
          {(
            [
              [56, 35],
              [123, 45],
              [234, 156],
            ] as [number, number][]
          ).map((example) => (
            <button
              key={example.join("-")}
              className={
                pair[0] === example[0] && pair[1] === example[1] ? "active" : ""
              }
              onClick={() => applyPair(example)}
            >
              {example[0]} &times; {example[1]}
            </button>
          ))}
        </div>
        {error && (
          <p className="form-error" id="number-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="mode-switch" role="tablist" aria-label="Mode simulasi">
        <button
          role="tab"
          aria-selected={mode === "guided"}
          className={mode === "guided" ? "active" : ""}
          onClick={() => {
            setMode("guided");
            reset();
          }}
        >
          <Play size={17} /> Langkah demi Langkah
        </button>
        <button
          role="tab"
          aria-selected={mode === "explore"}
          className={mode === "explore" ? "active" : ""}
          onClick={() => {
            setMode("explore");
            reset();
          }}
        >
          <Compass size={18} /> Eksplorasi Mandiri
        </button>
      </div>
      <div className="simulation-layout">
        <section className="lattice-workspace">
          <div className="workspace-top">
            <span className="eyebrow">KISI PERKALIANMU</span>
            <span>
              {data.cols} kolom &times; {data.rows} baris
            </span>
          </div>
          <div className="math-equation">
            {formatNumber(pair[0])} <span>&times;</span> {formatNumber(pair[1])}
            {complete && (
              <>
                {" "}
                <span>=</span> <strong>{formatNumber(data.result)}</strong>
              </>
            )}
          </div>
          <Lattice
            a={pair[0]}
            b={pair[1]}
            revealed={mode === "explore" ? 0 : Math.min(step, cellCount)}
            showResult={mode === "guided"}
            resultCount={resultCount}
            activeCell={step > 0 && step <= cellCount ? step - 1 : -1}
            activeDiagonal={activeDiagonal}
            interactive={mode === "explore"}
            answers={answers}
            onAnswer={changeAnswer}
            userTotals={mode === "explore" ? totals : undefined}
            userCarries={mode === "explore" ? carries : undefined}
            checked={checked}
          />
          <div className="grid-legend">
            <span>
              <i className="legend-tens" /> Puluhan: kiri atas
            </span>
            <span>
              <i className="legend-units" /> Satuan: kanan bawah
            </span>
          </div>
        </section>
        <section className="simulation-instructions">
          {mode === "guided" ? (
            <>
              <div className="instruction-step">
                <span>
                  LANGKAH {step} DARI {maxStep}
                </span>
                <button
                  className="icon-button"
                  aria-label="Bacakan langkah ini"
                  onClick={() => speak(`${title}. ${explanation}`)}
                >
                  <Volume2 size={19} />
                </button>
              </div>
              <div className="progress-track">
                <div style={{ width: `${(step / maxStep) * 100}%` }} />
              </div>
              <div className="guided-instruction" aria-live="polite">
                <span
                  className={`instruction-symbol ${complete ? "finished" : ""}`}
                >
                  {complete ? (
                    <CheckCircle2 size={28} />
                  ) : activeDiagonal >= 0 ? (
                    <Sparkles size={28} />
                  ) : (
                    <Grid2X2 size={28} />
                  )}
                </span>
                <h2>{title}</h2>
                <p>{explanation}</p>
              </div>
              {activeDiagonal >= 0 && (
                <div className="carry-explanation">
                  <div>
                    <span>Total diagonal</span>
                    <strong>{data.diagonals[activeDiagonal].total}</strong>
                  </div>
                  <ArrowRight size={18} />
                  <div>
                    <span>Tulis</span>
                    <strong>{data.diagonals[activeDiagonal].digit}</strong>
                  </div>
                  <div>
                    <span>Simpan</span>
                    <strong>{data.diagonals[activeDiagonal].carryOut}</strong>
                  </div>
                </div>
              )}
              <div className="guided-controls">
                <button
                  className="button button-secondary"
                  onClick={() => setStep(Math.max(0, step - 1))}
                  disabled={step === 0}
                >
                  <ArrowLeft size={17} /> Kembali
                </button>
                <button
                  className="button button-primary"
                  onClick={() => setStep(Math.min(maxStep, step + 1))}
                  disabled={step === maxStep}
                >
                  {step === 0 ? "Mulai" : "Langkah Berikutnya"}
                  <ArrowRight size={17} />
                </button>
              </div>
              <div className="secondary-controls">
                <button onClick={reset}>
                  <RotateCcw size={15} /> Ulangi
                </button>
                <button onClick={() => setStep(maxStep)} disabled={complete}>
                  Tampilkan Hasil <ArrowRight size={14} />
                </button>
              </div>
              {complete && (
                <div className="small-success">
                  <CheckCircle2 size={17} /> Simulasi selesai! Coba bilangan
                  lain atau mode mandiri.
                </div>
              )}
            </>
          ) : (
            <>
              <span className="eyebrow">SEKARANG GILIRANMU</span>
              <h2>Jadi penjelajah angka!</h2>
              <p>
                Isi semua segitiga pada kisi, lalu hitung diagonal dari kanan
                bawah. Masukkan simpanan dari diagonal sebelumnya ke dalam
                total.
              </p>
              <div className="explore-table">
                <div className="explore-table-head">
                  <span>Diagonal</span>
                  <span>Total</span>
                  <span>Simpan</span>
                </div>
                {data.diagonals.map((diagonal) => {
                  const prevCarryRaw =
                    diagonal.power > 0
                      ? carries[diagonal.power - 1]?.trim()
                      : "";
                  const carryInDisplay =
                    prevCarryRaw && /^\d+$/.test(prevCarryRaw)
                      ? Number(prevCarryRaw)
                      : checked || hint
                        ? diagonal.carryIn
                        : 0;
                  return (
                    <div className="explore-table-row" key={diagonal.power}>
                      <label htmlFor={`total-${diagonal.power}`}>
                        <span>{placeNames[diagonal.power]}</span>
                        {carryInDisplay > 0 && (
                          <span
                            className="carry-stored-badge"
                            title={`Simpanan +${carryInDisplay} dari ${placeNames[diagonal.power - 1]}`}
                          >
                            +{carryInDisplay}
                          </span>
                        )}
                      </label>
                      <div className="explore-cell-wrap">
                        <input
                          id={`total-${diagonal.power}`}
                          className={
                            checked
                              ? isDiagonalTotalCorrect(
                                  totals[diagonal.power],
                                  diagonal,
                                )
                                ? "correct"
                                : "incorrect"
                              : ""
                          }
                          type="text"
                          inputMode="numeric"
                          maxLength={3}
                          value={totals[diagonal.power] || ""}
                          placeholder="?"
                          aria-label={`Total diagonal ${placeNames[diagonal.power]}`}
                          onChange={(event) => {
                            setTotals({
                              ...totals,
                              [diagonal.power]: event.target.value.replace(
                                /\D/g,
                                "",
                              ),
                            });
                            setChecked(false);
                            setWon(false);
                          }}
                        />
                      </div>
                      <div className="explore-carry-wrap">
                        <input
                          className={`carry-input-small ${
                            checked
                              ? isDiagonalCarryCorrect(
                                  carries[diagonal.power],
                                  diagonal,
                                  totals[diagonal.power],
                                )
                                ? "correct"
                                : "incorrect"
                              : ""
                          }`}
                          type="text"
                          inputMode="numeric"
                          maxLength={2}
                          value={carries[diagonal.power] || ""}
                          placeholder="0"
                          aria-label={`Simpanan diagonal ${placeNames[diagonal.power]}`}
                          onChange={(event) => {
                            setCarries({
                              ...carries,
                              [diagonal.power]: event.target.value.replace(
                                /\D/g,
                                "",
                              ),
                            });
                            setChecked(false);
                            setWon(false);
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <label className="answer-label">
                Hasil perkalian akhir
                <input
                  className={
                    checked
                      ? isCorrect(finalAnswer, data.result)
                        ? "correct"
                        : "incorrect"
                      : ""
                  }
                  type="text"
                  inputMode="numeric"
                  value={finalAnswer}
                  onChange={(event) => {
                    setFinalAnswer(event.target.value.replace(/\D/g, ""));
                    setChecked(false);
                    setWon(false);
                  }}
                  placeholder="Tulis jawaban tanpa titik"
                  maxLength={8}
                />
              </label>
              <button
                className="button button-primary full-width"
                onClick={() => {
                  setChecked(true);
                  setWon(correctFields === allFields);
                }}
              >
                <CheckCircle2 size={18} /> Periksa Jawaban
              </button>
              <div className="secondary-controls">
                <button onClick={reset}>
                  <RotateCcw size={15} /> Ulangi
                </button>
                <button onClick={() => setHint(!hint)}>
                  <Lightbulb size={15} /> {hint ? "Tutup" : "Lihat"} Petunjuk
                </button>
              </div>
              {checked && (
                <div
                  className={`feedback ${won ? "success" : "try-again"}`}
                  role="status"
                >
                  <div>
                    <strong>
                      {won
                        ? "Luar biasa! Semua jawaban benar."
                        : `${correctFields} dari ${allFields} isian sudah benar.`}
                    </strong>
                    <p>
                      {won
                        ? "Kamu berhasil menyelesaikan kisi secara mandiri!"
                        : "Periksa isian berwarna merah. Jangan lupa menulis 0 jika tidak ada simpanan."}
                    </p>
                  </div>
                </div>
              )}
              {hint && (
                <div className="hint-note">
                  <Lightbulb size={18} />
                  <p>
                    Contoh kotak pertama: {data.cells[0].top} x{" "}
                    {data.cells[0].side} ={" "}
                    {String(data.cells[0].product).padStart(2, "0")}. Tulis{" "}
                    {data.cells[0].tens} di atas, {data.cells[0].units} di
                    bawah. Pada diagonal, jumlahkan digit yang dilalui beserta
                    simpanan masuk. Jika total 16, tulis 6 dan simpan 1.
                  </p>
                </div>
              )}
            </>
          )}
        </section>
      </div>
      {mode === "guided" && step > cellCount && (
        <section className="diagonal-section">
          <h2>Jejak penjumlahan diagonal</h2>
          <p>
            Mulai dari satuan, lalu teruskan angka simpanan ke nilai tempat
            berikutnya.
          </p>
          <DiagonalTable a={pair[0]} b={pair[1]} active={activeDiagonal} />
        </section>
      )}
    </main>
  );
}
