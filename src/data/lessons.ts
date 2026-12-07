export type Lesson = {
  id: number;
  title: string;
  short: string;
  description: string;
  duration: string;
  example: [number, number];
  steps: {
    title: string;
    text: string;
    stage: "grid" | "cells" | "diagonals" | "result";
  }[];
  summary: string;
};

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "Mengenal Metode Perkalian Sirip Ikan",
    short: "Kenalan dulu, yuk!",
    duration: "5 menit",
    example: [23, 12],
    description:
      "Temukan cara seru mengalikan bilangan lewat kotak dan garis diagonal.",
    steps: [
      {
        title: "Apa itu metode sirip ikan?",
        text: "Metode sirip ikan disebut juga perkalian kisi (lattice multiplication). Kita memecah perkalian besar menjadi perkalian satu digit. Garis diagonalnya membentuk pola seperti sirip ikan!",
        stage: "grid",
      },
      {
        title: "Kenali kisi perkalian",
        text: "Untuk 23 dikali 12, buat kisi 2 kolom dan 2 baris. Letakkan 2 dan 3 di atas, lalu 1 dan 2 di sisi kanan. Bagi setiap kotak dengan diagonal dari kiri bawah ke kanan atas.",
        stage: "grid",
      },
      {
        title: "Satu kotak, dua angka",
        text: "Kalikan angka di atas dengan angka di samping. Contoh: 3 dikali 2 = 6, ditulis 06. Angka puluhan 0 di segitiga kiri atas, angka satuan 6 di segitiga kanan bawah.",
        stage: "cells",
      },
      {
        title: "Ikuti arah diagonal",
        text: "Jumlahkan angka pada tiap jalur diagonal, mulai dari pojok kanan bawah menuju kiri atas. Untuk 23 dikali 12: satuan 6, puluhan 3 + 0 + 4 = 7, ratusan 0 + 2 + 0 = 2.",
        stage: "diagonals",
      },
      {
        title: "Baca hasilnya",
        text: "Baca angka hasil di sisi kiri dari atas ke bawah, lalu sepanjang bawah dari kiri ke kanan. Abaikan nol di paling depan. Hasilnya adalah 276!",
        stage: "result",
      },
    ],
    summary:
      "Buat kisi, bagi dengan diagonal, kalikan per kotak, lalu jumlahkan diagonal dari kanan bawah. Mudah, kan?",
  },
  {
    id: 2,
    title: "Dua Digit x Dua Digit",
    short: "Mulai dari kisi 2 x 2",
    duration: "7 menit",
    example: [56, 35],
    description:
      "Kuasai contoh pertama kita: 56 dikali 35 dengan empat kotak sederhana.",
    steps: [
      {
        title: "Siapkan empat kotak",
        text: "Bilangan 56 memiliki dua digit, begitu juga 35. Jadi, buat 2 kolom dan 2 baris. Tulis 5, 6 di atas dan 3, 5 di samping kanan.",
        stage: "grid",
      },
      {
        title: "Isi hasil perkalian",
        text: "Baris atas: 5 x 3 = 15 dan 6 x 3 = 18. Baris bawah: 5 x 5 = 25 dan 6 x 5 = 30. Selalu tulis puluhan di kiri atas dan satuan di kanan bawah.",
        stage: "cells",
      },
      {
        title: "Jumlahkan empat diagonal",
        text: "Dari kanan bawah: satuan = 0; puluhan = 8 + 5 + 3 = 16, tulis 6 dan simpan 1; ratusan = 5 + 1 + 2 + simpanan 1 = 9; ribuan = 1.",
        stage: "diagonals",
      },
      {
        title: "Satukan angka hasilnya",
        text: "Dari nilai tempat terbesar ke terkecil, kita mendapat 1, 9, 6, dan 0. Jadi, 56 x 35 = 1.960. Ingat: titik pada 1.960 adalah pemisah ribuan.",
        stage: "result",
      },
    ],
    summary:
      "Untuk dua digit x dua digit, gunakan 4 kotak dan 4 diagonal. Jangan lupa menambahkan angka simpanan ke diagonal berikutnya.",
  },
  {
    id: 3,
    title: "Tiga Digit x Dua Digit",
    short: "Kisi bertambah, tetap mudah",
    duration: "8 menit",
    example: [123, 45],
    description:
      "Perluas petualanganmu ke perkalian ratusan dengan kisi 3 x 2.",
    steps: [
      {
        title: "Buat kisi yang sesuai",
        text: "Untuk 123 x 45, buat 3 kolom untuk angka 1, 2, 3 dan 2 baris untuk angka 4, 5. Jumlah kotak adalah 3 x 2 = 6.",
        stage: "grid",
      },
      {
        title: "Kerjakan baris demi baris",
        text: "Baris 4: 1 x 4 = 04, 2 x 4 = 08, 3 x 4 = 12. Baris 5: 1 x 5 = 05, 2 x 5 = 10, 3 x 5 = 15. Nol di bagian puluhan tetap ditulis.",
        stage: "cells",
      },
      {
        title: "Jumlahkan lima diagonal",
        text: "Satuan: 5. Puluhan: 2 + 0 + 1 = 3. Ratusan: 8 + 1 + 5 + 1 = 15, tulis 5 simpan 1. Ribuan: 4 + 0 + 0 + 1 = 5. Puluh ribuan: 0.",
        stage: "diagonals",
      },
      {
        title: "Baca hasil akhir",
        text: "Digit hasil adalah 0, 5, 5, 3, 5. Nol paling depan tidak perlu dibaca, sehingga 123 x 45 = 5.535.",
        stage: "result",
      },
    ],
    summary:
      "Jumlah kolom mengikuti digit bilangan pertama, jumlah baris mengikuti digit bilangan kedua. Cara mengisinya tetap sama!",
  },
  {
    id: 4,
    title: "Tiga Digit x Tiga Digit",
    short: "Tantangan sembilan kotak",
    duration: "10 menit",
    example: [234, 156],
    description:
      "Taklukkan perkalian ratusan dengan ratusan, satu kotak setiap langkah.",
    steps: [
      {
        title: "Siapkan kisi 3 x 3",
        text: "Untuk 234 x 156, tulis 2, 3, 4 di atas tiga kolom dan 1, 5, 6 di samping tiga baris. Buat diagonal pada kesembilan kotak.",
        stage: "grid",
      },
      {
        title: "Isi sembilan hasil perkalian",
        text: "Baris 1: 02, 03, 04. Baris 5: 10, 15, 20. Baris 6: 12, 18, 24. Isi dengan tenang agar puluhan dan satuan tidak tertukar.",
        stage: "cells",
      },
      {
        title: "Telusuri enam diagonal",
        text: "Dari kanan bawah, total diagonal setelah simpanan adalah 4, 10, 15, 6, 3, 0. Tulis satuan dari setiap total dan teruskan simpanan ke diagonal berikutnya.",
        stage: "diagonals",
      },
      {
        title: "Periksa hasilnya",
        text: "Baca hasil dari nilai tempat terbesar: 0, 3, 6, 5, 0, 4. Abaikan nol di depan. Jadi, 234 x 156 = 36.504.",
        stage: "result",
      },
    ],
    summary:
      "Makin besar kisi, makin penting ketelitian. Selalu selesaikan satu diagonal sebelum berpindah ke diagonal selanjutnya.",
  },
  {
    id: 5,
    title: "Memahami Angka Simpanan",
    short: "Kenalan dengan carry",
    duration: "6 menit",
    example: [78, 69],
    description:
      "Ketahui apa yang perlu dilakukan ketika jumlah diagonal lebih dari sembilan.",
    steps: [
      {
        title: "Mulai dengan 78 x 69",
        text: "Buat kisi 2 x 2. Contoh ini memiliki beberapa simpanan, jadi kita bisa berlatih meneruskan angka ke diagonal berikutnya.",
        stage: "grid",
      },
      {
        title: "Isi seluruh kotak",
        text: "Hasil perkalian di kotak adalah 42, 48, 63, dan 72. Angka 42 berarti 4 di atas diagonal dan 2 di bawah diagonal, bukan sebaliknya.",
        stage: "cells",
      },
      {
        title: "Tulis satuan, simpan puluhan",
        text: "Satuan = 2. Puluhan = 8 + 3 + 7 = 18: tulis 8, simpan 1. Ratusan = 2 + 4 + 6 + simpanan 1 = 13: tulis 3, simpan 1. Ribuan = 4 + 1 = 5.",
        stage: "diagonals",
      },
      {
        title: "Simpanan sudah terhitung!",
        text: "Hasil 78 x 69 adalah 5.382. Untuk setiap diagonal: jumlahkan semua angka dan simpanan masuk, tulis digit satuannya, lalu teruskan puluhannya ke kiri atas.",
        stage: "result",
      },
    ],
    summary:
      "Jika jumlah diagonal 18, tulis 8 dan simpan 1. Jika jumlahnya 23, tulis 3 dan simpan 2. Simpanan selalu ikut dijumlahkan pada diagonal berikutnya.",
  },
  {
    id: 6,
    title: "Tips dan Kesalahan Umum",
    short: "Lebih teliti, makin percaya diri",
    duration: "5 menit",
    example: [46, 27],
    description:
      "Hindari kesalahan kecil dan bangun kebiasaan menghitung yang baik.",
    steps: [
      {
        title: "Periksa posisi digit",
        text: "Gunakan urutan digit asli: 4 lalu 6 di atas, 2 lalu 7 di samping. Jangan membalik urutan digit atau membuat jumlah baris dan kolom yang tidak sesuai.",
        stage: "grid",
      },
      {
        title: "Jangan menghilangkan nol",
        text: "4 x 2 = 8 ditulis 08. Nol membantu kita melihat posisi puluhan. Pastikan puluhan di kiri atas dan satuan di kanan bawah, bukan tertukar.",
        stage: "cells",
      },
      {
        title: "Jangan menghitung per baris",
        text: "Penjumlahan mengikuti jalur diagonal, bukan baris atau kolom. Untuk 46 x 27: satuan 2; puluhan 2 + 8 + 4 = 14; ratusan 8 + 1 + 2 + simpanan 1 = 12; ribuan 0 + simpanan 1 = 1.",
        stage: "diagonals",
      },
      {
        title: "Cek dengan perkiraan",
        text: "46 mendekati 50 dan 27 mendekati 30. Hasilnya seharusnya dekat, tetapi lebih kecil dari 1.500. Hasil tepat 1.242 masuk akal. Biasakan mengecek ulang!",
        stage: "result",
      },
    ],
    summary:
      "Ingat empat hal: urutan digit benar, tulis nol, ikuti diagonal dari kanan bawah, dan jangan lewatkan simpanan.",
  },
];
