import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  CloudCheck,
  Gamepad2,
  Home,
  LockKeyhole,
  Medal,
  Moon,
  Play,
  Settings2,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { BrandFish, Modal, type Page } from "./components/Shared";
import { badges, useLearning } from "./hooks/useLearning";
import Dashboard from "./pages/Dashboard";
import Materials from "./pages/Materials";
import Simulator from "./pages/Simulator";
import Quiz from "./pages/Quiz";
import Practice from "./pages/Practice";
import About from "./pages/About";

const navigation = [
  { page: "dashboard" as Page, label: "Beranda", icon: Home },
  { page: "materi" as Page, label: "Materi", icon: BookOpen },
  { page: "simulasi" as Page, label: "Simulasi", icon: Play },
  { page: "kuis" as Page, label: "Kuis", icon: ClipboardCheck },
  { page: "latihan" as Page, label: "Latihan", icon: Gamepad2 },
];
const getPage = (): Page => {
  const hash = window.location.hash.slice(1);
  return ["materi", "simulasi", "kuis", "latihan", "tentang"].includes(hash)
    ? (hash as Page)
    : "dashboard";
};

export default function App() {
  const [page, setPage] = useState<Page>(getPage);
  const [modal, setModal] = useState<"settings" | "help" | "badges" | null>(
    null,
  );
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast] = useState("");
  const learning = useLearning();
  const { progress, settings, setSettings } = learning;
  useEffect(() => {
    const updatePage = () => {
      setPage(getPage());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", updatePage);
    return () => window.removeEventListener("hashchange", updatePage);
  }, []);
  useEffect(() => {
    document.title = `${page === "tentang" ? "Tentang Aplikasi" : navigation.find((item) => item.page === page)?.label || "Beranda"} | PERKALIAN SIRIP IKAN`;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, [page]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);
  const navigate = useCallback((next: Page) => {
    window.location.hash = next === "dashboard" ? "beranda" : next;
    setPage(next);
    setModal(null);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
  const speak = useCallback(
    (text: string) => {
      if (!settings.sound) {
        setToast(
          "Suara sedang nonaktif. Aktifkan melalui ikon suara atau Pengaturan.",
        );
        return;
      }
      if (!("speechSynthesis" in window)) {
        setToast(
          "Browser ini belum mendukung pembaca suara. Semua petunjuk tetap bisa dibaca di layar.",
        );
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        text.replace(/(\d)\s*x\s*(\d)/g, "$1 kali $2"),
      );
      utterance.lang = "id-ID";
      utterance.rate = 0.88;
      utterance.pitch = 1.05;
      const voice = window.speechSynthesis
        .getVoices()
        .find((item) => item.lang.startsWith("id"));
      if (voice) utterance.voice = voice;
      utterance.onerror = (event) => {
        if (event.error !== "interrupted" && event.error !== "canceled")
          setToast(
            "Suara belum tersedia pada perangkat ini. Kamu tetap bisa membaca petunjuk di layar.",
          );
      };
      window.speechSynthesis.speak(utterance);
    },
    [settings.sound],
  );
  const closeModal = () => {
    setModal(null);
    setConfirmReset(false);
  };
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <a
          className="skip-link"
          href="#main-content"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("main-content")?.focus();
          }}
        >
          Langsung ke konten
        </a>
        <header className="site-header">
          <div className="header-inner container">
            <button
              className="brand"
              onClick={() => navigate("dashboard")}
              aria-label="PERKALIAN SIRIP IKAN, kembali ke Beranda"
            >
              <BrandFish className="brand-fish" />
              <span>
                <span className="brand-first">PERKALIAN</span>
                <span className="brand-second">
                  SIRIP IKAN<span className="brand-dot">.</span>
                </span>
              </span>
            </button>
            <nav className="main-nav" aria-label="Menu utama">
              {navigation.map((item) => (
                <button
                  className={
                    page === item.page ? "nav-item active" : "nav-item"
                  }
                  key={item.page}
                  onClick={() => navigate(item.page)}
                  aria-current={page === item.page ? "page" : undefined}
                >
                  <item.icon size={17} />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
            <div className="header-tools">
              <button
                className="xp-counter"
                onClick={() => setModal("badges")}
                aria-label={`${progress.xp} XP, lihat penghargaan`}
              >
                <Star size={17} fill="currentColor" />
                <strong>{progress.xp}</strong>
                <span>XP</span>
              </button>
              <span className="header-divider" />
              <button
                className="icon-button sound-button"
                aria-label={
                  settings.sound ? "Nonaktifkan suara" : "Aktifkan suara"
                }
                title={settings.sound ? "Nonaktifkan suara" : "Aktifkan suara"}
                onClick={() => {
                  setSettings((previous) => ({
                    ...previous,
                    sound: !previous.sound,
                  }));
                  setToast(
                    settings.sound
                      ? "Suara dinonaktifkan."
                      : "Suara diaktifkan. Tekan ikon speaker pada materi untuk mendengarkan.",
                  );
                }}
              >
                {settings.sound ? <Volume2 size={20} /> : <VolumeX size={20} />}
              </button>
              <button
                className="icon-button settings-button"
                aria-label="Buka pengaturan"
                onClick={() => setModal("settings")}
              >
                <Settings2 size={20} />
              </button>
              <button
                className="profile-button"
                aria-label="Profil dan lencana belajarmu"
                onClick={() => setModal("badges")}
              >
                <BrandFish />
              </button>
            </div>
          </div>
        </header>
        <div className="main-content" id="main-content" tabIndex={-1}>
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {page === "dashboard" && (
                <Dashboard
                  navigate={navigate}
                  progress={progress}
                  showBadges={() => setModal("badges")}
                />
              )}{" "}
              {page === "materi" && (
                <Materials
                  navigate={navigate}
                  progress={progress}
                  onComplete={learning.completeLesson}
                  speak={speak}
                />
              )}{" "}
              {page === "simulasi" && (
                <Simulator
                  navigate={navigate}
                  speak={speak}
                  onComplete={learning.completeSimulation}
                />
              )}{" "}
              {page === "kuis" && (
                <Quiz
                  navigate={navigate}
                  speak={speak}
                  best={progress.quizBest}
                  onComplete={learning.completeQuiz}
                />
              )}{" "}
              {page === "latihan" && (
                <Practice
                  navigate={navigate}
                  speak={speak}
                  progress={progress}
                  onComplete={learning.completePractice}
                />
              )}{" "}
              {page === "tentang" && <About navigate={navigate} />}
            </motion.div>
          </AnimatePresence>
        </div>
        <footer className="site-footer">
          <div className="container footer-inner">
            <span className="storage-status">
              <CloudCheck size={16} />
              {learning.storageAvailable
                ? "Progres tersimpan otomatis"
                : "Penyimpanan browser tidak tersedia"}
            </span>
            <p>
              Created by <strong>Wiyanto Abu Hanif</strong>
            </p>
            <div className="footer-links">
              <button onClick={() => navigate("tentang")}>
                Tentang Aplikasi
              </button>
              <span />
              <button onClick={() => setModal("help")}>
                <CircleHelp size={15} /> Panduan
              </button>
            </div>
          </div>
        </footer>
        <AnimatePresence>
          {modal === "settings" && (
            <Modal title="Pengaturan" onClose={closeModal}>
              <p className="modal-description">
                Buat petualangan belajarmu terasa nyaman.
              </p>
              <div className="setting-row">
                <span className="setting-icon">
                  <Volume2 size={22} />
                </span>
                <div>
                  <strong>Suara petunjuk</strong>
                  <p>Bacakan materi dan instruksi</p>
                </div>
                <button
                  role="switch"
                  aria-checked={settings.sound}
                  aria-label="Suara petunjuk"
                  className={`switch ${settings.sound ? "on" : ""}`}
                  onClick={() =>
                    setSettings((previous) => ({
                      ...previous,
                      sound: !previous.sound,
                    }))
                  }
                >
                  <span />
                </button>
              </div>
              <div className="setting-row">
                <span className="setting-icon">
                  {settings.dark ? <Moon size={22} /> : <Sun size={22} />}
                </span>
                <div>
                  <strong>Mode gelap</strong>
                  <p>Tampilan lebih nyaman di malam hari</p>
                </div>
                <button
                  role="switch"
                  aria-checked={settings.dark}
                  aria-label="Mode gelap"
                  className={`switch ${settings.dark ? "on" : ""}`}
                  onClick={() =>
                    setSettings((previous) => ({
                      ...previous,
                      dark: !previous.dark,
                    }))
                  }
                >
                  <span />
                </button>
              </div>
              <div className="settings-storage">
                <ShieldCheck size={23} />
                <div>
                  <strong>Progres tersimpan di perangkat ini</strong>
                  <p>
                    Data tidak dikirim ke server. Menghapus data browser juga
                    akan menghapus progres belajarmu.
                  </p>
                </div>
              </div>
              {confirmReset ? (
                <div className="reset-confirm">
                  <strong>Hapus seluruh progres?</strong>
                  <p>
                    Materi, skor, XP, dan lencana akan direset. Tindakan ini
                    tidak bisa dibatalkan.
                  </p>
                  <div>
                    <button
                      className="button button-secondary"
                      onClick={() => setConfirmReset(false)}
                    >
                      Batal
                    </button>
                    <button
                      className="button button-danger"
                      onClick={() => {
                        learning.resetProgress();
                        setConfirmReset(false);
                        closeModal();
                        navigate("dashboard");
                        setToast(
                          "Progres sudah direset. Petualangan baru menantimu!",
                        );
                      }}
                    >
                      Ya, Hapus Progres
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  className="reset-button"
                  onClick={() => setConfirmReset(true)}
                >
                  <Trash2 size={16} /> Reset Progres Belajar
                </button>
              )}
            </Modal>
          )}
          {modal === "help" && (
            <Modal title="Halo, penjelajah angka!" onClose={closeModal}>
              <p className="modal-description">
                Empat langkah mudah untuk memulai petualanganmu.
              </p>
              <div className="help-steps">
                {[
                  {
                    title: "Kenali caranya di Materi",
                    text: "Mulai dari materi pertama. Baca setiap langkah dan tandai materi yang sudah selesai.",
                    icon: BookOpen,
                  },
                  {
                    title: "Lihat prosesnya di Simulasi",
                    text: "Masukkan dua bilangan (0 sampai 9.999). Ikuti langkahnya atau isi kisi sendiri dalam mode mandiri.",
                    icon: Play,
                  },
                  {
                    title: "Uji pemahamanmu di Kuis",
                    text: "Jawab 15 soal pilihan ganda. Baca pembahasan setiap jawaban dan raih skor terbaik.",
                    icon: ClipboardCheck,
                  },
                  {
                    title: "Jadi lebih hebat di Latihan",
                    text: "Pilih salah satu dari empat level. Isi semua kotak dan hasil akhir, lalu periksa jawabanmu.",
                    icon: Gamepad2,
                  },
                ].map((item, index) => (
                  <div key={item.title}>
                    <span className={`help-icon help-${index}`}>
                      <item.icon size={22} />
                    </span>
                    <div>
                      <h3>
                        {index + 1}. {item.title}
                      </h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="help-tip">
                <Volume2 size={20} />
                <p>
                  Tekan ikon speaker untuk mendengar petunjuk. Aktifkan suara
                  melalui Pengaturan. Ketersediaan suara bahasa Indonesia
                  mengikuti perangkatmu.
                </p>
              </div>
              <button
                className="button button-primary full-width"
                onClick={closeModal}
              >
                Siap, Ayo Belajar! <ArrowRight size={17} />
              </button>
            </Modal>
          )}
          {modal === "badges" && (
            <Modal title="Jejak petualanganmu" onClose={closeModal}>
              <div className="profile-summary">
                <div className="profile-mascot">
                  <BrandFish />
                </div>
                <div>
                  <h3>Penjelajah Angka</h3>
                  <p>Selangkah lebih hebat setiap hari.</p>
                  <span>
                    <Sparkles size={16} /> {progress.xp} XP terkumpul
                  </span>
                </div>
              </div>
              <h3 className="badges-heading">
                Koleksi lencana{" "}
                <span>
                  {badges.filter((badge) => badge.test(progress)).length}/3
                </span>
              </h3>
              <div className="badge-list">
                {badges.map((badge, index) => {
                  const earned = badge.test(progress);
                  const Icon = [Medal, Award, Star][index];
                  return (
                    <div className={earned ? "earned" : ""} key={badge.name}>
                      <span className={`badge-medal badge-${index}`}>
                        <Icon size={31} />
                      </span>
                      <div>
                        <h3>{badge.name}</h3>
                        <p>{badge.description}</p>
                      </div>
                      {earned ? (
                        <CheckCircle2
                          className="badge-status earned-check"
                          size={21}
                        />
                      ) : (
                        <LockKeyhole className="badge-status" size={18} />
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="xp-explainer">
                <Star size={18} />
                <p>
                  Dapatkan 25 XP per materi, 15 XP untuk simulasi pertama,
                  hingga 100 XP dari peningkatan skor kuis, dan 20-80 XP per
                  latihan mandiri.
                </p>
              </div>
              <button
                className="button button-primary full-width"
                onClick={() => navigate("latihan")}
              >
                Lanjutkan Petualangan <ChevronRight size={18} />
              </button>
            </Modal>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {toast && (
            <motion.div
              className="toast"
              role="status"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <Check size={18} />
              <span>{toast}</span>
              <button
                aria-label="Tutup notifikasi"
                onClick={() => setToast("")}
              >
                <X size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
