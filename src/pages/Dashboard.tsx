import {
  ArrowRight,
  BookOpen,
  Play,
  Star,
  Trophy,
  Medal,
  ChartNoAxesCombined,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import Lattice from "../components/Lattice";
import { type Navigate, type Page } from "../components/Shared";
import { badges, type Progress } from "../hooks/useLearning";

const features: {
  page: Page;
  title: string;
  description: string;
  detail: string;
  color: string;
}[] = [
  {
    page: "materi",
    title: "Materi",
    description: "Kenali konsepnya,\npahami caranya.",
    detail: "6 materi seru",
    color: "orange",
  },
  {
    page: "simulasi",
    title: "Simulasi",
    description: "Lihat keajaiban perkalian,\nselangkah demi selangkah.",
    detail: "Coba langsung",
    color: "purple",
  },
  {
    page: "kuis",
    title: "Kuis",
    description: "Uji pemahamanmu,\nkumpulkan bintang!",
    detail: "15 soal menantang",
    color: "green",
  },
  {
    page: "latihan",
    title: "Latihan",
    description: "Asah kemampuanmu,\njadi master perkalian.",
    detail: "4 level petualangan",
    color: "pink",
  },
];

export default function Dashboard({
  navigate,
  progress,
  showBadges,
}: {
  navigate: Navigate;
  progress: Progress;
  showBadges: () => void;
}) {
  const percentage = Math.round((progress.completedLessons.length / 6) * 100);
  const earned = badges.filter((badge) => badge.test(progress));
  return (
    <main>
      <section className="ocean-hero" aria-labelledby="hero-title">
        <div className="hero-shade" />
        <div className="hero-content container">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <span className="hero-eyebrow">
              <span /> PETUALANGAN ANGKA DI BAWAH LAUT
            </span>
            <h1 id="hero-title">
              PERKALIAN
              <br />
              <span>SIRIP IKAN</span>
              <svg viewBox="0 0 62 62" aria-hidden="true">
                <path
                  d="M4 28C26 3 44 7 56 4L45 30 57 55C35 48 20 53 4 28Z"
                  fill="#ffb936"
                />
                <path
                  d="m12 28 34-14M12 28l31 2M12 28l34 15"
                  stroke="#f58b1a"
                  strokeWidth="3"
                />
              </svg>
            </h1>
            <p>
              Belajar Perkalian Lebih Mudah,
              <br />
              Cepat, dan Menyenangkan!
            </p>
            <div className="hero-actions">
              <button
                className="button button-orange"
                onClick={() => navigate("materi")}
              >
                <BookOpen size={19} /> Mulai Belajar <ArrowRight size={19} />
              </button>
              <button
                className="button button-glass"
                onClick={() => navigate("simulasi")}
              >
                <Play size={17} fill="currentColor" /> Coba Simulasi
              </button>
            </div>
          </motion.div>
          <motion.button
            className="hero-board"
            onClick={() => navigate("simulasi")}
            aria-label="Coba simulasi 56 dikali 35"
            initial={{ opacity: 0, y: 20, rotate: -5 }}
            animate={{ opacity: 1, y: [0, -7, 0], rotate: -5 }}
            transition={{
              opacity: { duration: 0.7, delay: 0.3 },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <span className="board-eyebrow">SATU KISI, BANYAK KEMUDAHAN</span>
            <span className="board-equation">
              56 <span>&times;</span> 35 <span>=</span> <strong>1.960</strong>
            </span>
            <Lattice a={56} b={35} compact />
            <span className="board-footer">
              <Sparkles size={13} /> Ikuti diagonalnya, temukan hasilnya!
            </span>
          </motion.button>
        </div>
        <div className="bubble bubble-one" />
        <div className="bubble bubble-two" />
        <div className="bubble bubble-three" />
        <svg
          className="hero-wave"
          viewBox="0 0 1440 58"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 27C180 58 333 14 540 27C760 45 946 54 1125 26C1256 7 1357 17 1440 26V58H0Z"
            fill="currentColor"
          />
        </svg>
      </section>
      <div className="container dashboard-content">
        <section
          className="adventures-section"
          aria-labelledby="adventures-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="adventures-title">Pilih petualangan belajarmu</h2>
              <p>Yuk, kuasai perkalian dengan cara yang lebih menyenangkan!</p>
            </div>
            <span className="grade-label">
              <BookOpen size={17} /> Untuk kelas 4 - 6 SD
            </span>
          </div>
          <div className="adventure-grid">
            {features.map((feature, index) => (
              <motion.button
                key={feature.page}
                className={`adventure-card ${feature.color}`}
                onClick={() => navigate(feature.page)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="adventure-art">
                  <span className="art-orbit" />
                  <img src={`/images/${feature.page}.webp`} alt="" />
                  <span className="card-go">
                    <ArrowRight size={18} />
                  </span>
                </div>
                <div className="adventure-text">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <span className="feature-detail">
                    {feature.detail}
                    <ChevronRight size={14} />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </section>
        <section
          className="progress-section"
          aria-label="Progres petualanganmu"
        >
          <button
            className="progress-summary"
            onClick={() => navigate("materi")}
          >
            <span className="stat-icon blue">
              <ChartNoAxesCombined size={25} />
            </span>
            <div className="progress-info">
              <div className="stat-title">
                Progres Belajar <strong>{percentage}%</strong>
              </div>
              <div className="progress-track">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.8, delay: 0.35 }}
                />
              </div>
              <span>
                {progress.completedLessons.length} dari 6 materi selesai
              </span>
            </div>
          </button>
          <button className="stat-item" onClick={() => navigate("kuis")}>
            <span className="stat-icon amber">
              <Star size={27} fill="currentColor" />
            </span>
            <div>
              <span className="stat-title">Skor Kuis Terbaik</span>
              <strong className="stat-number">
                {progress.quizBest}
                <small> / 100</small>
              </strong>
            </div>
          </button>
          <button className="stat-item" onClick={() => navigate("latihan")}>
            <span className="stat-icon mint">
              <Trophy size={25} />
            </span>
            <div>
              <span className="stat-title">Latihan Selesai</span>
              <strong className="stat-number">
                {progress.practiceSolved}
                <small> soal</small>
              </strong>
            </div>
          </button>
          <button className="stat-item badge-stat" onClick={showBadges}>
            <span className="stat-icon lavender">
              <Medal size={28} />
            </span>
            <div>
              <span className="stat-title">Lencana Belajarmu</span>
              <strong>
                {earned.length
                  ? earned[earned.length - 1].name
                  : "Calon Penjelajah"}
              </strong>
              <span className="badge-link">
                {earned.length} dari 3 lencana <ChevronRight size={12} />
              </span>
            </div>
          </button>
        </section>
        <div className="dashboard-bottom-note">
          <span className="tiny-fish" />
          <p>
            Setiap langkah kecil membawamu jadi lebih hebat. Ayo, mulai
            petualanganmu!
          </p>
        </div>
      </div>
    </main>
  );
}
