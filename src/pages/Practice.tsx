import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Lightbulb,
  RefreshCw,
  Star,
  Trophy,
} from "lucide-react";
import {
  buildLattice,
  countCorrectCells,
  formatNumber,
  isCorrect,
  randomProblem,
  type CellAnswers,
} from "../lib/lattice";
import {
  Celebration,
  DiagonalTable,
  PageHeading,
  XpLabel,
  type Navigate,
} from "../components/Shared";
import Lattice from "../components/Lattice";
import type { Progress } from "../hooks/useLearning";

const levels = [
  {
    name: "Pemula",
    description: "Dua digit x satu digit",
    xp: 20,
    color: "green",
  },
  {
    name: "Menengah",
    description: "Dua digit dengan simpanan",
    xp: 30,
    color: "blue",
  },
  {
    name: "Mahir",
    description: "Tiga digit, makin menantang",
    xp: 50,
    color: "purple",
  },
  {
    name: "Master",
    description: "Empat digit & tantangan cepat",
    xp: 80,
    color: "orange",
  },
];

export default function Practice({
  navigate,
  speak,
  progress,
  onComplete,
}: {
  navigate: Navigate;
  speak: (text: string) => void;
  progress: Progress;
  onComplete: (level: number) => void;
}) {
  const [level, setLevel] = useState(1);
  const [pair, setPair] = useState<[number, number]>(() => randomProblem(1));
  const [answers, setAnswers] = useState<CellAnswers>({});
  const [finalAnswer, setFinalAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const [solution, setSolution] = useState(false);
  const [solved, setSolved] = useState(false);
  const [rewarded, setRewarded] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [sessionScore, setSessionScore] = useState(0);
  const data = buildLattice(...pair);
  const info = levels[level - 1];
  useEffect(() => {
    if (level !== 4 || solved || solution) return;
    const timer = window.setInterval(
      () => setSeconds((value) => value + 1),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [level, pair, solved, solution]);
  const newProblem = (nextLevel = level) => {
    setPair((previous) => randomProblem(nextLevel, previous));
    setLevel(nextLevel);
    setAnswers({});
    setFinalAnswer("");
    setChecked(false);
    setHint(false);
    setSolution(false);
    setSolved(false);
    setRewarded(false);
    setSeconds(0);
  };
  const correctCells = countCorrectCells(data, answers);
  const check = () => {
    setChecked(true);
    if (
      correctCells === data.cells.length * 2 &&
      isCorrect(finalAnswer, data.result)
    ) {
      setSolved(true);
      if (!rewarded && !solution) {
        setRewarded(true);
        onComplete(level);
        setSessionScore((value) => value + info.xp);
      }
    }
  };
  return (
    <main className="container page-content">
      <Celebration show={solved && rewarded} />
      <PageHeading
        navigate={navigate}
        eyebrow="ARENA LATIHAN"
        title="Sedikit latihan, semakin hebat!"
        description="Pilih levelmu, isi kisi, dan kumpulkan bintang di setiap petualangan."
        onSpeak={() =>
          speak(
            `Latihan level ${info.name}. Hitung ${pair[0]} dikali ${pair[1]}. Isi puluhan dan satuan pada seluruh kotak kisi, lalu tulis hasil akhir dan tekan Periksa Jawaban.`,
          )
        }
      >
        <span className="session-score">
          <Star size={18} fill="currentColor" /> {sessionScore} XP sesi ini
        </span>
      </PageHeading>
      <div className="level-grid">
        {levels.map((item, index) => (
          <button
            key={item.name}
            className={`level-option ${item.color} ${level === index + 1 ? "selected" : ""}`}
            aria-pressed={level === index + 1}
            onClick={() => {
              if (level !== index + 1) newProblem(index + 1);
            }}
          >
            <div className="level-topline">
              <span>LEVEL {index + 1}</span>
              <div className="level-stars">
                {[1, 2, 3].map((star) => (
                  <Star
                    key={star}
                    size={13}
                    fill={
                      progress.solvedByLevel[index] >= star
                        ? "currentColor"
                        : "none"
                    }
                  />
                ))}
              </div>
            </div>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <span className="level-completed">
              {progress.solvedByLevel[index]} soal berhasil
            </span>
          </button>
        ))}
      </div>
      <div className="practice-workspace">
        <div className="practice-top">
          <div>
            <span className="eyebrow">TANTANGAN {info.name.toUpperCase()}</span>
            <h2>Berapa hasil perkalian ini?</h2>
          </div>
          <div className="practice-top-actions">
            {level === 4 && (
              <span className="practice-timer">
                <Clock3 size={16} />
                {String(Math.floor(seconds / 60)).padStart(2, "0")}:
                {String(seconds % 60).padStart(2, "0")}
              </span>
            )}
            <XpLabel amount={info.xp} />
            <button
              className="icon-button"
              onClick={() => newProblem()}
              aria-label="Ganti soal acak"
              title="Ganti soal acak"
            >
              <RefreshCw size={19} />
            </button>
          </div>
        </div>
        <div className="practice-layout">
          <div className="practice-grid-area">
            <div className="math-equation">
              {formatNumber(pair[0])} <span>&times;</span>{" "}
              {formatNumber(pair[1])} <span>=</span> <strong>?</strong>
            </div>
            <fieldset disabled={solved || solution}>
              <legend className="sr-only">Isi kisi perkalian</legend>
              <Lattice
                a={pair[0]}
                b={pair[1]}
                interactive
                answers={answers}
                onAnswer={(key, value) => {
                  setAnswers((previous) => ({ ...previous, [key]: value }));
                  setChecked(false);
                }}
                checked={checked}
                showResult={false}
              />
            </fieldset>
            <div className="grid-legend">
              <span>
                <i className="legend-tens" /> Puluhan: kiri atas
              </span>
              <span>
                <i className="legend-units" /> Satuan: kanan bawah
              </span>
            </div>
          </div>
          <div className="practice-answer-area">
            <span className="question-number">
              <Trophy size={18} /> TANTANGANMU HARI INI
            </span>
            <h3>Selesaikan dengan caramu.</h3>
            <ol className="practice-directions">
              <li>Kalikan angka atas dan samping.</li>
              <li>Isi puluhan dan satuan di setiap kotak.</li>
              <li>Jumlahkan diagonal dari kanan bawah.</li>
              <li>Tulis hasil akhir di bawah ini.</li>
            </ol>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!solved && !solution) check();
              }}
            >
              <label className="answer-label">
                Jawabanmu
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={8}
                  value={finalAnswer}
                  disabled={solved || solution}
                  className={
                    checked
                      ? isCorrect(finalAnswer, data.result)
                        ? "correct"
                        : "incorrect"
                      : ""
                  }
                  onChange={(event) => {
                    setFinalAnswer(event.target.value.replace(/\D/g, ""));
                    setChecked(false);
                  }}
                  placeholder="Tulis hasilnya tanpa titik"
                />
              </label>
              {!solved && !solution && (
                <button
                  className="button button-primary full-width"
                  type="submit"
                >
                  <CheckCircle2 size={18} /> Periksa Jawaban
                </button>
              )}
            </form>
            {!solved && !solution && (
              <button className="text-button" onClick={() => setHint(!hint)}>
                <Lightbulb size={17} />{" "}
                {hint ? "Tutup petunjuk" : "Aku butuh petunjuk"}
              </button>
            )}
            {hint && (
              <div className="hint-note">
                <Lightbulb size={20} />
                <p>
                  Mulai dari kotak pertama: {data.cells[0].top} x{" "}
                  {data.cells[0].side} ={" "}
                  {String(data.cells[0].product).padStart(2, "0")}. Isikan{" "}
                  {data.cells[0].tens} di kiri atas dan {data.cells[0].units} di
                  kanan bawah. Jika jumlah diagonal lebih dari 9, simpan
                  puluhannya ke diagonal berikutnya.
                </p>
              </div>
            )}
            {checked && !solved && (
              <div className="feedback try-again" role="status">
                <Lightbulb size={21} />
                <div>
                  <strong>Hampir! Coba periksa lagi.</strong>
                  <p>
                    {correctCells} dari {data.cells.length * 2} angka kisi
                    benar.{" "}
                    {isCorrect(finalAnswer, data.result)
                      ? "Hasil akhir sudah tepat, lengkapi kisinya."
                      : "Cek juga hasil akhirnya, ya."}
                  </p>
                </div>
              </div>
            )}
            {solved && (
              <div className="feedback success" role="status">
                <CheckCircle2 size={23} />
                <div>
                  <strong>
                    {progress.solvedByLevel[level - 1] > 0 &&
                    progress.solvedByLevel[level - 1] % 3 === 0
                      ? `Level ${info.name} ditaklukkan!`
                      : "Hebat! Jawabanmu tepat."}
                  </strong>
                  <p>
                    {formatNumber(pair[0])} x {formatNumber(pair[1])} ={" "}
                    {formatNumber(data.result)}.{" "}
                    {rewarded
                      ? `Kamu mendapat ${info.xp} XP!`
                      : "Teruskan dengan soal baru."}
                  </p>
                </div>
              </div>
            )}
            {(solved || solution) && (
              <button
                className="button button-primary full-width next-problem"
                onClick={() => newProblem()}
              >
                Soal Berikutnya <ArrowRight size={18} />
              </button>
            )}
            {(checked || solved || solution) && (
              <button
                className="text-button"
                onClick={() => setSolution(true)}
                disabled={solution}
              >
                <Lightbulb size={16} />{" "}
                {solution
                  ? "Pembahasan ditampilkan di bawah"
                  : "Lihat Pembahasan"}
              </button>
            )}
            {solved && level < 4 && progress.solvedByLevel[level - 1] >= 3 && (
              <button
                className="text-button"
                onClick={() => newProblem(level + 1)}
              >
                Naik ke Level {level + 1}
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
      {solution && (
        <section className="practice-solution">
          <h2>Yuk, telusuri penyelesaiannya.</h2>
          <p>
            {solved
              ? "Cocokkan setiap kotak dan diagonal dengan jawabanmu."
              : "Tidak apa-apa belajar dari contoh. Soal dengan pembahasan terbuka tidak mendapat XP; coba soal berikutnya untuk meraihnya."}
          </p>
          <div className="solution-layout">
            <div>
              <Lattice a={pair[0]} b={pair[1]} />
              <div className="solution-result">
                {pair[0]} &times; {pair[1]} ={" "}
                <strong>{formatNumber(data.result)}</strong>
              </div>
            </div>
            <DiagonalTable a={pair[0]} b={pair[1]} />
          </div>
        </section>
      )}
    </main>
  );
}
