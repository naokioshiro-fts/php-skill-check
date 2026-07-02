import { Question, SkillResult, CategoryScore } from "@/types";

const LEVEL_CONFIG = [
  {
    level: 1,
    title: "入門レベル",
    minPct: 0,
    description:
      "PHPの基本的な概念に触れ始めたばかりです。変数・演算子・制御構文などの基礎をしっかり学びましょう。",
  },
  {
    level: 2,
    title: "初級レベル",
    minPct: 30,
    description:
      "基本的な文法を理解しています。関数・配列・文字列操作をもっと練習することでスキルが向上します。",
  },
  {
    level: 3,
    title: "中級レベル",
    minPct: 50,
    description:
      "オブジェクト指向プログラミングの基礎を習得しています。クラス設計やデータベース連携をさらに深めましょう。",
  },
  {
    level: 4,
    title: "上級レベル",
    minPct: 70,
    description:
      "セキュリティやDB操作を含む実践的なスキルを持っています。設計パターンやフレームワークへの理解をより深めましょう。",
  },
  {
    level: 5,
    title: "エキスパートレベル",
    minPct: 88,
    description:
      "PHPの高度な機能を深く理解しています。Generator・Fiber・設計パターンなど最新の知識を持つエキスパートです。",
  },
];

export function calcResult(
  questions: Question[],
  answers: (number | null)[]
): SkillResult {
  const categoryMap: Record<string, { correct: number; total: number }> = {};

  questions.forEach((q, i) => {
    if (!categoryMap[q.category]) {
      categoryMap[q.category] = { correct: 0, total: 0 };
    }
    categoryMap[q.category].total++;
    if (answers[i] === q.correctIndex) {
      categoryMap[q.category].correct++;
    }
  });

  const categoryScores: CategoryScore[] = Object.entries(categoryMap).map(
    ([category, { correct, total }]) => ({
      category,
      correct,
      total,
      percentage: Math.round((correct / total) * 100),
    })
  );

  const totalScore = questions.filter((q, i) => answers[i] === q.correctIndex).length;
  const maxScore = questions.length;
  const percentage = Math.round((totalScore / maxScore) * 100);

  const config = [...LEVEL_CONFIG].reverse().find((c) => percentage >= c.minPct)!;

  return {
    level: config.level,
    title: config.title,
    description: config.description,
    categoryScores,
    totalScore,
    maxScore,
    percentage,
  };
}

export { LEVEL_CONFIG };
