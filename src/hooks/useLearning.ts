import { useCallback, useEffect, useState } from "react";

export type Progress = {
  completedLessons: number[];
  quizBest: number;
  quizAttempts: number;
  practiceSolved: number;
  solvedByLevel: number[];
  xp: number;
  simulatorCompleted: boolean;
};
export type Settings = { sound: boolean; dark: boolean };
const PROGRESS_KEY = "sirip-ikan-progress-v1";
const SETTINGS_KEY = "sirip-ikan-settings-v1";
export const initialProgress: Progress = {
  completedLessons: [],
  quizBest: 0,
  quizAttempts: 0,
  practiceSolved: 0,
  solvedByLevel: [0, 0, 0, 0],
  xp: 0,
  simulatorCompleted: false,
};

function loadProgress(): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "null");
    if (!saved || typeof saved !== "object") return initialProgress;
    const safeNumber = (value: unknown) =>
      typeof value === "number" && Number.isFinite(value) && value >= 0
        ? Math.floor(value)
        : 0;
    return {
      completedLessons: Array.isArray(saved.completedLessons)
        ? [
            ...new Set<number>(
              saved.completedLessons.filter(
                (id: unknown) =>
                  typeof id === "number" &&
                  id >= 1 &&
                  id <= 6 &&
                  Number.isInteger(id),
              ),
            ),
          ]
        : [],
      quizBest: Math.min(100, safeNumber(saved.quizBest)),
      quizAttempts: safeNumber(saved.quizAttempts),
      practiceSolved: safeNumber(saved.practiceSolved),
      solvedByLevel: Array.from({ length: 4 }, (_, index) =>
        safeNumber(saved.solvedByLevel?.[index]),
      ),
      xp: safeNumber(saved.xp),
      simulatorCompleted: saved.simulatorCompleted === true,
    };
  } catch {
    return initialProgress;
  }
}

function loadSettings(): Settings {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
    return { sound: saved.sound !== false, dark: saved.dark === true };
  } catch {
    return { sound: true, dark: false };
  }
}

export function useLearning() {
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [storageAvailable, setStorageAvailable] = useState(true);
  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      setStorageAvailable(false);
    }
  }, [progress]);
  useEffect(() => {
    document.documentElement.dataset.theme = settings.dark ? "dark" : "light";
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      setStorageAvailable(false);
    }
    if (!settings.sound && "speechSynthesis" in window)
      window.speechSynthesis.cancel();
  }, [settings]);
  const completeLesson = useCallback((id: number) => {
    setProgress((previous) =>
      previous.completedLessons.includes(id)
        ? previous
        : {
            ...previous,
            completedLessons: [...previous.completedLessons, id],
            xp: previous.xp + 25,
          },
    );
  }, []);
  const completeSimulation = useCallback(() => {
    setProgress((previous) =>
      previous.simulatorCompleted
        ? previous
        : { ...previous, simulatorCompleted: true, xp: previous.xp + 15 },
    );
  }, []);
  const completeQuiz = useCallback((score: number) => {
    setProgress((previous) => ({
      ...previous,
      quizAttempts: previous.quizAttempts + 1,
      quizBest: Math.max(score, previous.quizBest),
      xp: previous.xp + Math.max(0, score - previous.quizBest),
    }));
  }, []);
  const completePractice = useCallback((level: number) => {
    setProgress((previous) => ({
      ...previous,
      practiceSolved: previous.practiceSolved + 1,
      xp: previous.xp + [20, 30, 50, 80][level - 1],
      solvedByLevel: previous.solvedByLevel.map((value, index) =>
        index === level - 1 ? value + 1 : value,
      ),
    }));
  }, []);
  return {
    progress,
    settings,
    setSettings,
    storageAvailable,
    completeLesson,
    completeSimulation,
    completeQuiz,
    completePractice,
    resetProgress: () =>
      setProgress({
        ...initialProgress,
        completedLessons: [],
        solvedByLevel: [0, 0, 0, 0],
      }),
  };
}

export const badges = [
  {
    name: "Pemula",
    description: "Selesaikan materi pertamamu.",
    test: (progress: Progress) => progress.completedLessons.length >= 1,
  },
  {
    name: "Ahli Sirip Ikan",
    description: "Kumpulkan 250 XP petualangan.",
    test: (progress: Progress) => progress.xp >= 250,
  },
  {
    name: "Master Perkalian",
    description:
      "Selesaikan semua materi, raih skor kuis 80, dan tuntaskan 3 latihan Master.",
    test: (progress: Progress) =>
      progress.completedLessons.length === 6 &&
      progress.quizBest >= 80 &&
      progress.solvedByLevel[3] >= 3,
  },
];
