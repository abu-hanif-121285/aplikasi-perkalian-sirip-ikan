import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
import ts from "typescript";
import assert from "node:assert/strict";

const loadModule = async (path) => {
  const source = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  }).outputText;
  return import(
    `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
  );
};
const { buildLattice } = await loadModule("src/lib/lattice.ts");
const { questions } = await loadModule("src/data/questions.ts");
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "reduce",
});
page.setDefaultTimeout(10000);
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
const go = async (hash) => {
  await page.goto(`http://localhost:5173/#${hash}`, {
    waitUntil: "networkidle",
  });
  await page.waitForTimeout(350);
};
const getProgress = () =>
  page.evaluate(() =>
    JSON.parse(localStorage.getItem("sirip-ikan-progress-v1")),
  );
const fillCells = async () => {
  for (const input of await page.locator(".cell-input").all()) {
    const label = await input.getAttribute("aria-label");
    const [, a, b] = label.match(/dari (\d) kali (\d)/);
    const product = Number(a) * Number(b);
    await input.fill(
      String(
        label.startsWith("Puluhan") ? Math.floor(product / 10) : product % 10,
      ),
    );
  }
};

try {
  await go("beranda");
  await expect(page.locator("#hero-title")).toContainText("SIRIP IKAN");
  await expect(page.locator(".adventure-card")).toHaveCount(4);
  await expect(page.locator(".site-footer")).toContainText(
    "Created by Wiyanto Abu Hanif",
  );
  assert.equal((await getProgress()).xp, 0);
  console.log("PASS dashboard and initial persisted state");

  await page
    .getByRole("button", { name: "Mulai Belajar", exact: true })
    .click();
  await expect(page.locator(".lesson-card")).toHaveCount(6);
  await page.locator(".lesson-card").first().click();
  for (let index = 0; index < 4; index++)
    await page
      .getByRole("button", { name: "Langkah Berikutnya", exact: true })
      .click();
  await page.getByRole("button", { name: /Selesaikan Materi/ }).click();
  await expect(page.getByText("Materi selesai. Kamu hebat!")).toBeVisible();
  assert.equal((await getProgress()).xp, 25);
  await page.reload({ waitUntil: "networkidle" });
  assert.deepEqual((await getProgress()).completedLessons, [1]);
  await expect(page.locator(".completed-label")).toHaveCount(1);
  console.log("PASS lesson steps, reward, and reload persistence");

  await go("simulasi");
  await expect(
    page.locator(".lattice-digit:not(.lattice-placeholder)"),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Mulai", exact: true }).click();
  await expect(
    page.locator(".lattice-digit:not(.lattice-placeholder)"),
  ).toHaveCount(2);
  await expect(
    page.getByRole("heading", { name: "Kotak 1: 5 x 3 = 15" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Kembali", exact: true }).click();
  await expect(
    page.locator(".lattice-digit:not(.lattice-placeholder)"),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Tampilkan Hasil" }).click();
  await expect(
    page.getByRole("heading", { name: "Hebat! Hasilnya 1.960" }),
  ).toBeVisible();
  assert.equal((await getProgress()).xp, 40);
  await page.getByRole("button", { name: "Ulangi", exact: true }).click();
  await page.getByRole("button", { name: "Tampilkan Hasil" }).click();
  assert.equal((await getProgress()).xp, 40);
  const inputs = page.locator(".number-form input");
  for (const [a, b] of [
    [123, 45],
    [234, 156],
    [0, 123],
    [9999, 9999],
  ]) {
    await inputs.nth(0).fill(String(a));
    await inputs.nth(1).fill(String(b));
    await page.getByRole("button", { name: "Buat Kisi", exact: true }).click();
    await page.getByRole("button", { name: "Tampilkan Hasil" }).click();
    await expect(page.locator(".math-equation")).toContainText(
      new Intl.NumberFormat("id-ID").format(a * b),
    );
  }
  for (const invalid of ["-2", "10000", "3.5", "abc", ""]) {
    await inputs.nth(0).fill(invalid);
    await page.getByRole("button", { name: "Buat Kisi", exact: true }).click();
    await expect(page.locator("#number-error")).toBeVisible();
  }
  await inputs.nth(0).fill("56");
  await inputs.nth(1).fill("35");
  await page.getByRole("button", { name: "Buat Kisi", exact: true }).click();
  await page.getByRole("tab", { name: "Eksplorasi Mandiri" }).click();
  await page
    .getByRole("button", { name: "Periksa Jawaban", exact: true })
    .click();
  await expect(page.getByText("0 dari 17 isian sudah benar.")).toBeVisible();
  await fillCells();
  const example = buildLattice(56, 35);
  for (const diagonal of example.diagonals) {
    await page
      .locator(".explore-table-row")
      .nth(diagonal.power)
      .locator("input")
      .nth(0)
      .fill(String(diagonal.digit));
    await page
      .locator(".explore-table-row")
      .nth(diagonal.power)
      .locator("input")
      .nth(1)
      .fill(diagonal.carryOut > 0 ? String(diagonal.carryOut) : "");
  }
  await page.getByLabel("Hasil perkalian akhir").fill("1960");
  await page
    .getByRole("button", { name: "Periksa Jawaban", exact: true })
    .click();
  await expect(page.locator("#total-1")).toHaveClass(/correct/);
  await expect(page.locator(".carry-stored-badge").first()).toContainText("+1");
  await expect(page.locator(".lattice-carry-digit").first()).toContainText(
    "+1",
  );
  await expect(
    page.getByText("Luar biasa! Semua jawaban benar."),
  ).toBeVisible();
  for (const diagonal of example.diagonals) {
    await page
      .locator(".explore-table-row")
      .nth(diagonal.power)
      .locator("input")
      .nth(0)
      .fill(String(diagonal.total));
    await page
      .locator(".explore-table-row")
      .nth(diagonal.power)
      .locator("input")
      .nth(1)
      .fill(String(diagonal.carryOut));
  }
  await page
    .getByRole("button", { name: "Periksa Jawaban", exact: true })
    .click();
  await expect(
    page.getByText("Luar biasa! Semua jawaban benar."),
  ).toBeVisible();
  console.log(
    "PASS guided simulator, all digit sizes, invalid inputs, and independent exploration",
  );

  await go("kuis");
  await page.getByRole("button", { name: "Mulai Kuis", exact: true }).click();
  for (const [index, question] of questions.entries()) {
    await expect(page.locator(".quiz-question h2")).toHaveText(
      question.question,
    );
    await page.locator(".quiz-option").nth(question.correct).click();
    await expect(page.getByText("Betul sekali! Kamu hebat.")).toBeVisible();
    await expect(page.locator(".quiz-option").first()).toBeDisabled();
    await page
      .getByRole("button", {
        name:
          index === questions.length - 1
            ? "Lihat Hasil Kuis"
            : "Soal Berikutnya",
        exact: true,
      })
      .click();
  }
  await expect(page.getByText("Sempurna! Kamu luar biasa!")).toBeVisible();
  assert.equal((await getProgress()).quizBest, 100);
  assert.equal((await getProgress()).quizAttempts, 1);
  assert.equal((await getProgress()).xp, 140);
  await page.getByRole("button", { name: "Lihat Semua Pembahasan" }).click();
  await expect(page.locator(".quiz-review article")).toHaveCount(15);
  console.log(
    "PASS all 15 quiz questions, explanations, scores, and saved rewards",
  );

  await go("latihan");
  for (let level = 1; level <= 4; level++) {
    if (level > 1)
      await page
        .locator(".level-option")
        .nth(level - 1)
        .click();
    const equation = await page
      .locator(".practice-grid-area .math-equation")
      .innerText();
    const digits = equation
      .match(/[\d.]+/g)
      .map((value) => Number(value.replace(/\./g, "")));
    await page
      .getByRole("button", { name: "Periksa Jawaban", exact: true })
      .click();
    await expect(page.getByText("Hampir! Coba periksa lagi.")).toBeVisible();
    await fillCells();
    await page
      .getByLabel("Jawabanmu", { exact: true })
      .fill(String(digits[0] * digits[1]));
    await page
      .getByRole("button", { name: "Periksa Jawaban", exact: true })
      .click();
    await expect(page.getByText("Hebat! Jawabanmu tepat.")).toBeVisible();
    assert.equal((await getProgress()).solvedByLevel[level - 1], 1);
    await expect(page.locator(".cell-input").first()).toBeDisabled();
    await page
      .getByRole("button", { name: "Soal Berikutnya", exact: true })
      .click();
    assert.notEqual(
      await page.locator(".practice-grid-area .math-equation").innerText(),
      equation,
    );
  }
  assert.equal((await getProgress()).practiceSolved, 4);
  assert.equal((await getProgress()).xp, 320);
  await page
    .getByRole("button", { name: "Periksa Jawaban", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Lihat Pembahasan", exact: true })
    .click();
  await expect(page.locator(".practice-solution")).toBeVisible();
  await expect(page.locator(".cell-input").first()).toBeDisabled();
  assert.equal((await getProgress()).practiceSolved, 4);
  console.log(
    "PASS four practice levels, interactive grids, nonrepeating puzzles, and no solution-assisted XP",
  );

  await page
    .getByRole("button", { name: "Buka pengaturan", exact: true })
    .click();
  await page.getByRole("switch", { name: "Mode gelap", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page
    .getByRole("switch", { name: "Suara petunjuk", exact: true })
    .click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page
    .getByRole("button", { name: "Bacakan petunjuk", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Suara sedang nonaktif");
  await page
    .getByRole("button", { name: "Profil dan lencana belajarmu" })
    .click();
  await expect(page.locator(".badge-list > .earned")).toHaveCount(2);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Panduan", exact: true }).click();
  await expect(page.locator(".help-steps > div")).toHaveCount(4);
  await page.getByRole("button", { name: "Siap, Ayo Belajar!" }).click();
  await page
    .getByRole("button", { name: "Tentang Aplikasi", exact: true })
    .click();
  await expect(page.locator(".creator-credit")).toContainText(
    "Created by Wiyanto Abu Hanif",
  );
  console.log(
    "PASS settings, dark mode persistence, sound toggle, help, badges, and creator credit",
  );

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "beranda",
      "materi",
      "simulasi",
      "kuis",
      "latihan",
      "tentang",
    ]) {
      await go(route);
      const dimensions = await page.evaluate(() => ({
        viewport: innerWidth,
        content: document.documentElement.scrollWidth,
      }));
      assert.ok(
        dimensions.content <= dimensions.viewport + 1,
        `Horizontal overflow: ${route} at ${width}px (${dimensions.content})`,
      );
    }
  }
  console.log(
    "PASS responsive layout on six pages at 320, 390, 768, 1024, and 1440px",
  );

  await page
    .getByRole("button", { name: "Buka pengaturan", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Reset Progres Belajar", exact: true })
    .click();
  await page.getByRole("button", { name: "Batal", exact: true }).click();
  assert.equal((await getProgress()).xp, 320);
  await page
    .getByRole("button", { name: "Reset Progres Belajar", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Ya, Hapus Progres", exact: true })
    .click();
  assert.equal((await getProgress()).xp, 0);
  assert.deepEqual((await getProgress()).completedLessons, []);
  assert.deepEqual(errors, [], "Browser console or runtime errors");
  console.log("PASS safe progress reset; no browser runtime or console errors");
  console.log("ALL APPLICATION TESTS PASSED");
} finally {
  await browser.close();
}
