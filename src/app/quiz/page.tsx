"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { questions } from "@/data/questions";
import QuizCard from "@/components/QuizCard";
import ProgressBar from "@/components/ProgressBar";

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  function handleAnswer(selectedIndex: number) {
    const next = [...answers, selectedIndex];
    setAnswers(next);

    if (currentIndex + 1 >= questions.length) {
      sessionStorage.setItem("quiz_answers", JSON.stringify(next));
      router.push("/result");
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  }

  const q = questions[currentIndex];

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4">
      <div className="max-w-xl mx-auto space-y-5 pt-6">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🐘</span>
          <h1 className="text-lg font-bold text-gray-700">PHP スキル診断</h1>
        </div>

        <ProgressBar current={currentIndex + 1} total={questions.length} />

        <QuizCard
          question={q}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      </div>
    </main>
  );
}
