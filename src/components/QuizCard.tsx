"use client";

import { Question } from "@/types";
import { useState, useEffect } from "react";

interface Props {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (index: number) => void;
}

const DIFFICULTY_LABEL: Record<number, { label: string; color: string }> = {
  1: { label: "Lv.1 基礎", color: "bg-gray-100 text-gray-600" },
  2: { label: "Lv.2 初級", color: "bg-blue-100 text-blue-600" },
  3: { label: "Lv.3 中級", color: "bg-green-100 text-green-600" },
  4: { label: "Lv.4 上級", color: "bg-orange-100 text-orange-600" },
  5: { label: "Lv.5 エキスパート", color: "bg-purple-100 text-purple-600" },
};

export default function QuizCard({ question, questionNumber, totalQuestions, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setSelected(null);
    setRevealed(false);
  }, [question.id]);

  const diff = DIFFICULTY_LABEL[question.difficulty];

  function handleSelect(i: number) {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
  }

  function handleNext() {
    if (selected !== null) onAnswer(selected);
  }

  function optionClass(i: number) {
    const base = "w-full text-left px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium";
    if (!revealed) {
      return `${base} border-gray-200 bg-white hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer`;
    }
    if (i === question.correctIndex) {
      return `${base} border-green-500 bg-green-50 text-green-800`;
    }
    if (i === selected && i !== question.correctIndex) {
      return `${base} border-red-400 bg-red-50 text-red-700`;
    }
    return `${base} border-gray-200 bg-gray-50 text-gray-400`;
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 space-y-5">
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${diff.color}`}>
          {diff.label}
        </span>
        <span className="text-xs bg-indigo-50 text-indigo-600 font-semibold px-3 py-1 rounded-full">
          {question.category}
        </span>
        <span className="ml-auto text-sm text-gray-400">
          {questionNumber} / {totalQuestions}
        </span>
      </div>

      <p className="text-gray-800 font-medium leading-relaxed whitespace-pre-wrap text-base">
        {question.question}
      </p>

      <div className="space-y-2">
        {question.options.map((opt, i) => (
          <button key={i} className={optionClass(i)} onClick={() => handleSelect(i)}>
            <span className="mr-2 font-bold text-gray-400">{String.fromCharCode(65 + i)}.</span>
            {opt}
            {revealed && i === question.correctIndex && (
              <span className="ml-2 text-green-600">✓</span>
            )}
            {revealed && i === selected && i !== question.correctIndex && (
              <span className="ml-2 text-red-500">✗</span>
            )}
          </button>
        ))}
      </div>

      {revealed && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 text-sm text-indigo-800">
          <span className="font-bold">解説: </span>
          {question.explanation}
        </div>
      )}

      {revealed && (
        <button
          onClick={handleNext}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-colors"
        >
          {questionNumber === totalQuestions ? "結果を見る →" : "次の問題 →"}
        </button>
      )}
    </div>
  );
}
