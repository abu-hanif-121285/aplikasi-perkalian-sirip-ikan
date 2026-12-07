export type Question = {
  question: string;
  category: string;
  options: string[];
  correct: number;
  explanation: string;
  example?: [number, number];
};

export const questions: Question[] = [
  {
    category: "Mengenal kisi",
    question: "Di manakah angka puluhan ditulis dalam satu kotak kisi?",
    options: [
      "Segitiga kiri atas",
      "Segitiga kanan bawah",
      "Di luar kisi",
      "Di tengah garis",
    ],
    correct: 0,
    explanation:
      "Garis diagonal membagi kotak menjadi dua. Puluhan berada di segitiga kiri atas, sedangkan satuan di segitiga kanan bawah.",
  },
  {
    category: "Ukuran kisi",
    question: "Berapa kotak yang dibutuhkan untuk menghitung 123 x 45?",
    options: ["5 kotak", "6 kotak", "8 kotak", "9 kotak"],
    correct: 1,
    explanation:
      "123 memiliki 3 digit dan 45 memiliki 2 digit. Jadi, kita membutuhkan 3 kolom x 2 baris = 6 kotak.",
  },
  {
    category: "Puluhan dan satuan",
    question: "Hasil 7 x 8 adalah 56. Bagaimana mengisinya di satu kotak?",
    options: [
      "5 di bawah, 6 di atas",
      "56 di kedua segitiga",
      "5 di kiri atas, 6 di kanan bawah",
      "6 di kiri atas, 5 di kanan bawah",
    ],
    correct: 2,
    explanation:
      "56 terdiri dari 5 puluhan dan 6 satuan. Tulis 5 di segitiga kiri atas, dan 6 di segitiga kanan bawah.",
  },
  {
    category: "Perkalian per kotak",
    question:
      "Jika angka di atas 6 dan di samping 3, berapa hasil perkalian kotaknya?",
    options: ["9", "36", "63", "18"],
    correct: 3,
    explanation:
      "Kalikan 6 dengan 3: 6 x 3 = 18. Tulis 1 sebagai puluhan dan 8 sebagai satuan.",
  },
  {
    category: "Arah diagonal",
    question: "Dari bagian mana kita mulai menjumlahkan diagonal?",
    options: ["Kiri atas", "Kanan bawah", "Kanan atas", "Tengah kisi"],
    correct: 1,
    explanation:
      "Mulai dari kanan bawah (nilai satuan), lalu bergerak menuju kiri atas. Dengan begitu, angka simpanan bisa diteruskan ke nilai tempat yang lebih besar.",
  },
  {
    category: "Angka nol",
    question: "Bagaimana cara menulis hasil 2 x 3 = 6 dalam sebuah kotak?",
    options: ["6 dan 0", "0 dan 6", "3 dan 2", "6 dan 6"],
    correct: 1,
    explanation:
      "Hasil satu digit tetap ditulis dengan dua posisi: 0 di segitiga puluhan dan 6 di segitiga satuan. Jadi ditulis 06.",
  },
  {
    category: "Jumlah diagonal",
    question:
      "Pada kisi 56 x 35, diagonal puluhan berisi 8, 5, dan 3. Berapa jumlahnya?",
    options: ["13", "15", "16", "18"],
    correct: 2,
    explanation:
      "8 + 5 + 3 = 16. Tulis 6 pada hasil puluhan, lalu simpan 1 untuk diagonal ratusan.",
    example: [56, 35],
  },
  {
    category: "Angka simpanan",
    question: "Jika total sebuah diagonal adalah 23, apa yang kita lakukan?",
    options: [
      "Tulis 2, simpan 3",
      "Tulis 23 tanpa simpanan",
      "Tulis 3, simpan 2",
      "Tulis 5, simpan 0",
    ],
    correct: 2,
    explanation:
      "23 terdiri dari 2 puluhan dan 3 satuan. Tulis digit satuan 3, lalu bawa 2 ke diagonal berikutnya.",
  },
  {
    category: "Meneruskan simpanan",
    question:
      "Angka pada diagonal berjumlah 8, dengan simpanan masuk 1. Berapa totalnya?",
    options: ["7", "8", "9", "18"],
    correct: 2,
    explanation:
      "Simpanan masuk ikut ditambahkan, sehingga 8 + 1 = 9. Tulis 9; tidak ada simpanan keluar karena totalnya kurang dari 10.",
  },
  {
    category: "Hasil perkalian",
    question: "Berapakah hasil dari 56 x 35?",
    options: ["1.860", "1.960", "1.690", "2.060"],
    correct: 1,
    explanation:
      "Digit diagonal dari kanan bawah adalah 0, 6, 9, 1. Dibaca dari nilai terbesar, hasilnya 1.960.",
  },
  {
    category: "Temukan kesalahan",
    question:
      "Dina menulis 4 di kiri atas dan 2 di kanan bawah untuk 6 x 4. Apa kesalahannya?",
    options: [
      "Garis diagonalnya salah",
      "Seharusnya tidak ada puluhan",
      "Puluhan dan satuannya tertukar",
      "Hasilnya seharusnya 64",
    ],
    correct: 2,
    explanation:
      "6 x 4 = 24. Seharusnya 2 di kiri atas (puluhan) dan 4 di kanan bawah (satuan), bukan 42.",
  },
  {
    category: "Hasil perkalian",
    question: "Berapakah hasil 23 x 12?",
    options: ["246", "276", "326", "266"],
    correct: 1,
    explanation:
      "23 x 12 = (23 x 10) + (23 x 2) = 230 + 46 = 276. Metode kisi memberikan hasil yang sama.",
  },
  {
    category: "Kisi tiga digit",
    question: "Berapa jalur diagonal hasil pada kisi 3 digit x 3 digit?",
    options: ["3 diagonal", "5 diagonal", "6 diagonal", "9 diagonal"],
    correct: 2,
    explanation:
      "Jumlah jalur diagonal hasil sama dengan jumlah digit kedua bilangan: 3 + 3 = 6. Termasuk jalur puluhan di pojok kiri atas.",
  },
  {
    category: "Hasil perkalian",
    question: "Berapakah hasil dari 123 x 45?",
    options: ["5.535", "5.355", "5.435", "6.535"],
    correct: 0,
    explanation:
      "123 x 45 = 4.920 + 615 = 5.535. Pada kisi, perhatikan simpanan 1 dari diagonal ratusan ke ribuan.",
  },
  {
    category: "Tantangan terakhir",
    question:
      "Raka mendapat total diagonal 18, lalu menulis 8 tetapi lupa menyimpan 1. Apa akibatnya?",
    options: [
      "Hasil tetap benar",
      "Hasil pasti menjadi nol",
      "Diagonal berikutnya kekurangan 1",
      "Semua kotak harus dihapus",
    ],
    correct: 2,
    explanation:
      "Angka 1 harus ditambahkan ke diagonal berikutnya yang nilai tempatnya lebih besar. Jika terlupa, diagonal berikutnya kekurangan 1 dan hasil akhir tidak tepat.",
  },
];
