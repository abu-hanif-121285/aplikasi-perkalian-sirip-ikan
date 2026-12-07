import {
  ArrowRight,
  BookOpen,
  Fish,
  GraduationCap,
  Heart,
  ShieldCheck,
} from "lucide-react";
import { BrandFish, PageHeading, type Navigate } from "../components/Shared";

export default function About({ navigate }: { navigate: Navigate }) {
  return (
    <main className="container page-content about-page">
      <PageHeading
        navigate={navigate}
        eyebrow="TENTANG APLIKASI"
        title="Belajar pola. Kuasai perkalian."
        description="Dibuat untuk menumbuhkan rasa ingin tahu dan percaya diri dalam matematika."
      />
      <section className="about-intro">
        <BrandFish className="about-fish" />
        <h2>
          PERKALIAN <span>SIRIP IKAN</span>
        </h2>
        <p className="about-tagline">
          Belajar Perkalian Lebih Mudah, Cepat, dan Menyenangkan!
        </p>
        <p>
          PERKALIAN SIRIP IKAN adalah teman belajar interaktif untuk siswa kelas
          4, 5, dan 6 SD, guru, serta siapa pun yang ingin menemukan cara
          alternatif memahami perkalian.
        </p>
        <p>
          Kami menggunakan{" "}
          <strong>metode perkalian kisi (Lattice Multiplication)</strong>, yang
          membagi perhitungan ke dalam kotak dan jalur diagonal. Polanya
          menyerupai sirip ikan, membantu proses belajar menjadi lebih visual
          dan mudah diikuti.
        </p>
        <div className="creator-credit">
          <Heart size={19} />
          <span>
            Created by <strong>Wiyanto Abu Hanif</strong>
          </span>
        </div>
      </section>
      <section className="about-details">
        <article>
          <BookOpen size={25} />
          <h3>Belajar, bukan menghafal</h3>
          <p>
            Enam materi, simulasi langkah demi langkah, 15 soal kuis dengan
            pembahasan, dan empat tingkat latihan membantu memahami setiap
            proses.
          </p>
        </article>
        <article>
          <GraduationCap size={27} />
          <h3>Untuk siswa dan guru</h3>
          <p>
            Gunakan saat belajar mandiri, bersama orang tua, atau sebagai alat
            peraga interaktif di kelas. Semua level terbuka untuk dijelajahi.
          </p>
        </article>
        <article>
          <ShieldCheck size={26} />
          <h3>Progres tetap milikmu</h3>
          <p>
            Data belajar disimpan secara lokal di browser ini. Tidak ada akun
            atau data pribadi yang dikirim ke server. Data tidak tersinkron ke
            perangkat lain.
          </p>
        </article>
      </section>
      <div className="about-closing">
        <Fish size={23} />
        <p>Setiap anak bisa jadi penjelajah angka.</p>
        <button
          className="button button-primary"
          onClick={() => navigate("materi")}
        >
          Mulai Petualangan <ArrowRight size={17} />
        </button>
      </div>
    </main>
  );
}
