import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { questions } from "../data/questions";
import Lattice from "../components/Lattice";
import { Celebration, PageHeading, type Navigate } from "../components/Shared";

export default function Quiz({
  navigate,
  speak,
  best,
  onComplete,
}: {
  navigate: Navigate;
  speak: (text: string) => void;
  best: number;
  onComplete: (score: number) => void;
}) {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [review, setReview] = useState(false);
  const question = questions[index];
  const selected = answers[index];
  const answered = selected !== undefined;
  const correctCount = answers.filter(
    (answer, answerIndex) => answer === questions[answerIndex].correct,
  ).length;
  const score = Math.round((correctCount / questions.length) * 100);
  const restart = () => {
    setStarted(true);
    setIndex(0);
    setAnswers([]);
    setFinished(false);
    setReview(false);
  };
  const next = () => {
    if (!answered) return;
    if (index === questions.length - 1) {
      onComplete(score);
      setFinished(true);
    } else setIndex(index + 1);
  };
  return (
    <main className="container page-content quiz-page">
      <Celebration show={finished && score >= 60} />
      <PageHeading
        navigate={navigate}
        eyebrow="KUIS SIRIP IKAN"
        title={
          finished
            ? "Petualangan kuismu selesai!"
            : "Seberapa jago kamu? Yuk, cari tahu!"
        }
        description={
          finished
            ? "Setiap jawaban adalah kesempatan untuk belajar lebih banyak."
            : "Uji pemahamanmu, kumpulkan bintang, dan temukan hal baru."
        }
        onSpeak={() =>
          speak(
            started && !finished
              ? `${question.question} ${question.options.map((option, optionIndex) => `${String.fromCharCode(65 + optionIndex)}. ${option}`).join(". ")}`
              : "Kuis berisi 15 soal pilihan ganda. Pilih satu jawaban, baca pembahasannya, lalu lanjutkan ke soal berikutnya. Tidak ada batas waktu.",
          )
        }
      />
      {!started ? (
        <section className="quiz-intro">
          <div className="quiz-intro-art">
            <img src="./images/kuis.webp" alt="Papan kuis dengan pensil" />
            <span className="intro-spark spark-a">
              <Sparkles size={26} />
            </span>
            <span className="intro-spark spark-b">
              <Star size={18} />
            </span>
          </div>
          <div className="quiz-intro-copy">
            <span className="eyebrow">TANTANGAN KECIL, KEMAJUAN BESAR</span>
            <h2>Siapkan rasa ingin tahumu!</h2>
            <p>
              Dari mengenali kotak hingga menaklukkan angka simpanan. Buktikan
              apa yang sudah kamu pelajari.
            </p>
            <ul className="quiz-rules">
              <li>
                <ListChecks size={19} />
                <span>
                  <strong>15 soal pilihan ganda</strong> dengan beragam
                  tantangan
                </span>
              </li>
              <li>
                <Lightbulb size={19} />
                <span>
                  <strong>Pembahasan langsung</strong> setelah setiap jawaban
                </span>
              </li>
              <li>
                <Star size={19} />
                <span>
                  <strong>Tanpa batas waktu.</strong> Belajar dengan tenang!
                </span>
              </li>
            </ul>
            <div className="quiz-start-actions">
              <button className="button button-primary" onClick={restart}>
                Mulai Kuis <ArrowRight size={18} />
              </button>
              <span>
                <Trophy size={17} /> Skor terbaik: <strong>{best}</strong>
              </span>
            </div>
          </div>
        </section>
      ) : finished ? (
        <>
          <section className="quiz-result">
            <div className="result-stars">
              {[1, 2, 3].map((star) => (
                <motion.div
                  key={star}
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: star * 0.15, type: "spring" }}
                >
                  <Star
                    size={star === 2 ? 61 : 45}
                    fill={
                      star <= (score >= 80 ? 3 : score >= 50 ? 2 : 1)
                        ? "#ffbd37"
                        : "transparent"
                    }
                    color={
                      star <= (score >= 80 ? 3 : score >= 50 ? 2 : 1)
                        ? "#ef9f16"
                        : "#d6dfe8"
                    }
                  />
                </motion.div>
              ))}
            </div>
            <h2>
              {score === 100
                ? "Sempurna! Kamu luar biasa!"
                : score >= 80
                  ? "Hebat, penjelajah angka!"
                  : score >= 50
                    ? "Bagus! Terus berlatih, ya."
                    : "Langkah awal yang berharga!"}
            </h2>
            <div className="big-score">
              {score}
              <span>/ 100</span>
            </div>
            <p>
              Kamu menjawab{" "}
              <strong>
                {correctCount} dari {questions.length} soal
              </strong>{" "}
              dengan benar.
            </p>
            <p className="result-saved">
              <CheckCircle2 size={16} /> Skor terbaik dan XP sudah tersimpan.
            </p>
            <div className="result-actions">
              <button
                className="button button-primary"
                onClick={() => navigate("latihan")}
              >
                Lanjut Latihan <ArrowRight size={17} />
              </button>
              <button className="button button-secondary" onClick={restart}>
                <RotateCcw size={16} /> Coba Lagi
              </button>
            </div>
            <button className="text-button" onClick={() => setReview(!review)}>
              {review ? "Tutup" : "Lihat"} Semua Pembahasan
            </button>
          </section>
          {review && (
            <section className="quiz-review">
              <h2>Belajar dari jawabanmu</h2>
              {questions.map((item, itemIndex) => (
                <article key={itemIndex}>
                  <span
                    className={`review-marker ${answers[itemIndex] === item.correct ? "right" : "wrong"}`}
                  >
                    {answers[itemIndex] === item.correct ? (
                      <Check size={18} />
                    ) : (
                      <X size={18} />
                    )}
                  </span>
                  <div>
                    <h3>
                      {itemIndex + 1}. {item.question}
                    </h3>
                    <p>
                      Jawabanmu:{" "}
                      <strong>{item.options[answers[itemIndex]]}</strong>
                    </p>
                    {answers[itemIndex] !== item.correct && (
                      <p>
                        Jawaban benar:{" "}
                        <strong>{item.options[item.correct]}</strong>
                      </p>
                    )}
                    <p>{item.explanation}</p>
                  </div>
                </article>
              ))}
            </section>
          )}
        </>
      ) : (
        <section className="quiz-workspace">
          <div className="quiz-progress">
            <div>
              <span>
                Soal <strong>{index + 1}</strong> dari {questions.length}
              </span>
              <span>
                <Star size={17} fill="#ffbc39" color="#e6a01d" /> {correctCount}{" "}
                benar
              </span>
            </div>
            <div className="progress-track">
              <div
                style={{
                  width: `${(answers.length / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>
          <motion.div
            className="quiz-question"
            key={index}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="question-category">
              <span>{question.category}</span>
              <button
                className="icon-button"
                aria-label="Bacakan soal"
                onClick={() =>
                  speak(
                    `${question.question}. ${question.options.map((option, optionIndex) => `${String.fromCharCode(65 + optionIndex)}. ${option}`).join(". ")}`,
                  )
                }
              >
                <Volume2 size={20} />
              </button>
            </div>
            <h2>{question.question}</h2>
            {question.example && (
              <div className="quiz-lattice">
                <Lattice
                  a={question.example[0]}
                  b={question.example[1]}
                  compact
                  showResult={false}
                />
              </div>
            )}
            <div className="quiz-options">
              {question.options.map((option, optionIndex) => (
                <button
                  key={optionIndex}
                  disabled={answered}
                  onClick={() => setAnswers([...answers, optionIndex])}
                  className={`quiz-option ${answered && optionIndex === question.correct ? "option-correct" : ""} ${answered && selected === optionIndex && optionIndex !== question.correct ? "option-wrong" : ""}`}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + optionIndex)}
                  </span>
                  <span>{option}</span>
                  {answered && optionIndex === question.correct && (
                    <CheckCircle2 size={20} />
                  )}{" "}
                  {answered &&
                    selected === optionIndex &&
                    optionIndex !== question.correct && <X size={20} />}
                </button>
              ))}
            </div>
            {answered && (
              <motion.div
                className={`feedback ${selected === question.correct ? "success" : "try-again"}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
              >
                <Lightbulb size={24} />
                <div>
                  <strong>
                    {selected === question.correct
                      ? "Betul sekali! Kamu hebat."
                      : "Belum tepat. Yuk, kita pelajari!"}
                  </strong>
                  <p>{question.explanation}</p>
                </div>
              </motion.div>
            )}
          </motion.div>
          <div className="quiz-bottom">
            <span>
              {answered
                ? "Baca pembahasannya sebelum melanjutkan."
                : "Pilih satu jawaban yang paling tepat."}
            </span>
            <button
              className="button button-primary"
              disabled={!answered}
              onClick={next}
            >
              {index === questions.length - 1
                ? "Lihat Hasil Kuis"
                : "Soal Berikutnya"}
              <ArrowRight size={17} />
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
