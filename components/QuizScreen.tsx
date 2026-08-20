"use client";

import { useState } from "react";
import { QUESTIONS, type Choice } from "@/lib/ffs";

export default function QuizScreen({
  onComplete,
}: {
  onComplete: (answers: Choice[]) => void;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Choice[]>([]);

  const question = QUESTIONS[index];
  const progress = Math.round(((index) / QUESTIONS.length) * 100);

  const handleSelect = (choice: Choice) => {
    const next = [...answers, choice];
    if (index + 1 < QUESTIONS.length) {
      setAnswers(next);
      setIndex(index + 1);
    } else {
      onComplete(next);
    }
  };

  return (
    <div className="min-h-screen bg-ink px-6 py-16 flex flex-col">
      <div className="max-w-md mx-auto w-full flex-1 flex flex-col">
        <div className="mb-10">
          <div className="h-[1px] w-full bg-white/10 relative overflow-hidden">
            <div
              className="h-[1px] bg-gold transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-paper-muted text-xs mt-2">
            {index + 1} / {QUESTIONS.length}
          </p>
        </div>

        <p
          key={question.id}
          className="fade-in font-mincho text-lg leading-relaxed mb-10"
        >
          {question.text}
        </p>

        <div className="space-y-3">
          {question.options.map((opt) => (
            <button
              key={opt.key}
              onClick={() => handleSelect(opt.key)}
              className="fade-in w-full text-left px-5 py-4 washi-card text-sm leading-relaxed hover:border-gold transition-colors duration-200"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
