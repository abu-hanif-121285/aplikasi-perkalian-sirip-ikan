import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock3,
  Lightbulb,
  Play,
  Volume2,
} from "lucide-react";
import { motion } from "motion/react";
import { lessons } from "../data/lessons";
import { buildLattice, formatNumber } from "../lib/lattice";
import Lattice from "../components/Lattice";
import {
  Celebration,
  DiagonalTable,
  PageHeading,
  XpLabel,
  type Navigate,
} from "../components/Shared";
import type { Progress } from "../hooks/useLearning";

export default function Materials({
  navigate,
  progress,
  onComplete,
  speak,
}: {
  navigate: Navigate;
  progress: Progress;
  onComplete: (id: number) => void;
  speak: (text: string) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const lesson = lessons.find((item) => item.id === selected);
  const openLesson = (id: number) => {
    setSelected(id);
    setStep(0);
    setCelebrate(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  if (!lesson)
    return (
      <main className="container page-content">
        <PageHeading
          navigate={navigate}
          eyebrow="MATERI PEMBELAJARAN"
          title="Dari kenalan, sampai jago perkalian."
          description="Enam langkah kecil untuk memahami cara kerja metode sirip ikan."
          onSpeak={() =>
            speak(
              "Pilih materi untuk mulai belajar. Mulailah dari Mengenal Metode Sirip Ikan, lalu lanjutkan sesuai urutan.",
            )
          }
        >
          <span className="completion-pill">
            <CheckCircle2 size={17} />
            {progress.completedLessons.length}/6 selesai
          </span>
        </PageHeading>
        <div className="lesson-grid">
          {lessons.map((item, index) => (
            <motion.button
              className={`lesson-card lesson-color-${index % 3}`}
              key={item.id}
              onClick={() => openLesson(item.id)}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="lesson-card-top">
                <span className="lesson-number">0{item.id}</span>
                {progress.completedLessons.includes(item.id) ? (
                  <span className="completed-label">
                    <CheckCircle2 size={16} /> Selesai
                  </span>
                ) : (
                  <span className="lesson-duration">
                    <Clock3 size={14} />
                    {item.duration}
                  </span>
                )}
              </div>
              <span className="lesson-short">{item.short}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <div className="lesson-card-bottom">
                <XpLabel amount={25} />
                <span>
                  {progress.completedLessons.includes(item.id)
                    ? "Pelajari lagi"
                    : "Buka materi"}
                  <ArrowRight size={16} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
        <div className="learning-note">
          <Lightbulb size={22} />
          <p>
            <strong>Belajar dengan ritmemu sendiri.</strong> Materi yang sudah
            selesai akan tersimpan otomatis. Kamu selalu bisa kembali dan
            mengulangnya.
          </p>
        </div>
      </main>
    );
  const current = lesson.steps[step];
  const data = buildLattice(...lesson.example);
  const done = progress.completedLessons.includes(lesson.id);
  const last = step === lesson.steps.length - 1;
  return (
    <main className="container page-content">
      <Celebration show={celebrate} />
      <button
        className="back-link lesson-back"
        onClick={() => setSelected(null)}
      >
        <ArrowLeft size={16} /> Semua Materi
      </button>
      <div className="lesson-detail-heading">
        <span className="eyebrow">MATERI 0{lesson.id} DARI 06</span>
        <h1>{lesson.title}</h1>
        <p>{lesson.description}</p>
      </div>
      <div className="lesson-layout">
        <aside className="lesson-steps">
          <h3>
            <BookOpen size={18} /> Perjalanan materi
          </h3>
          {lesson.steps.map((item, index) => (
            <button
              key={item.title}
              className={`lesson-step ${index === step ? "active" : ""} ${index < step ? "passed" : ""}`}
              onClick={() => {
                setStep(index);
                setCelebrate(false);
              }}
              aria-current={index === step ? "step" : undefined}
            >
              <span>{index < step ? <Check size={14} /> : index + 1}</span>
              {item.title}
            </button>
          ))}
          <div className="lesson-step-progress">
            <span>
              Langkah {step + 1} dari {lesson.steps.length}
            </span>
            <div className="progress-track">
              <div
                style={{
                  width: `${((step + 1) / lesson.steps.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </aside>
        <section className="lesson-workspace">
          <div className="lesson-instruction">
            <div className="instruction-heading">
              <h2>{current.title}</h2>
              <button
                className="icon-button"
                aria-label="Bacakan materi ini"
                onClick={() => speak(`${current.title}. ${current.text}`)}
              >
                <Volume2 size={20} />
              </button>
            </div>
            <p>{current.text}</p>
          </div>
          <div className="lesson-example">
            <span className="example-label">CONTOH KITA</span>
            <div className="math-equation">
              {lesson.example[0]} <span>&times;</span> {lesson.example[1]}
              {current.stage === "result" && (
                <>
                  {" "}
                  <span>=</span> <strong>{formatNumber(data.result)}</strong>
                </>
              )}
            </div>
            <Lattice
              a={lesson.example[0]}
              b={lesson.example[1]}
              revealed={current.stage === "grid" ? 0 : Infinity}
              showResult={
                current.stage === "diagonals" || current.stage === "result"
              }
              activeDiagonal={current.stage === "diagonals" ? 1 : -1}
            />
          </div>
          {(current.stage === "diagonals" || current.stage === "result") && (
            <DiagonalTable a={lesson.example[0]} b={lesson.example[1]} />
          )}
          {last && (
            <div className="lesson-summary">
              <Lightbulb size={22} />
              <div>
                <h3>Ringkasan petualanganmu</h3>
                <p>{lesson.summary}</p>
              </div>
            </div>
          )}
          {done && last && (
            <div className="feedback success">
              <CheckCircle2 size={21} />
              <div>
                <strong>Materi selesai. Kamu hebat!</strong>
                <p>
                  {lesson.id === 6
                    ? "Sekarang kamu siap menghadapi kuis dan latihan."
                    : "Lanjutkan petualanganmu ke materi berikutnya."}
                </p>
              </div>
            </div>
          )}
          <div className="workspace-actions">
            <button
              className="button button-secondary"
              disabled={step === 0}
              onClick={() => setStep(step - 1)}
            >
              <ArrowLeft size={17} /> Kembali
            </button>
            {!last ? (
              <button
                className="button button-primary"
                onClick={() => setStep(step + 1)}
              >
                Langkah Berikutnya
                <ArrowRight size={17} />
              </button>
            ) : !done ? (
              <button
                className="button button-primary"
                onClick={() => {
                  onComplete(lesson.id);
                  setCelebrate(true);
                }}
              >
                <CheckCircle2 size={18} /> Selesaikan Materi{" "}
                <XpLabel amount={25} />
              </button>
            ) : lesson.id < 6 ? (
              <button
                className="button button-primary"
                onClick={() => openLesson(lesson.id + 1)}
              >
                Materi Selanjutnya
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                className="button button-primary"
                onClick={() => navigate("simulasi")}
              >
                <Play size={17} /> Coba Simulasi
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
