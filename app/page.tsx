"use client";

import { useState } from "react";
import TopScreen from "@/components/TopScreen";
import InputScreen, { type BasicInfo } from "@/components/InputScreen";
import QuizScreen from "@/components/QuizScreen";
import LoadingScreen from "@/components/LoadingScreen";
import ResultScreen from "@/components/ResultScreen";
import { judgeFfs, FACTOR_TYPE_NAME, COMPATIBLE_FACTOR, type Choice } from "@/lib/ffs";
import {
  calcLifePathNumber,
  calcNameNumber,
  calcPersonalDayNumber,
} from "@/lib/numerology";
import { STATUS_OPTIONS } from "@/lib/status";

type Step = "top" | "input" | "quiz" | "loading" | "result" | "error";

export default function Home() {
  const [step, setStep] = useState<Step>("top");
  const [basicInfo, setBasicInfo] = useState<BasicInfo | null>(null);
  const [resultText, setResultText] = useState<string>("");
  const [personalDayNumber, setPersonalDayNumber] = useState<number>(1);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleInputNext = (info: BasicInfo) => {
    setBasicInfo(info);
    setStep("quiz");
  };

  const handleQuizComplete = async (answers: Choice[]) => {
    if (!basicInfo) return;
    setStep("loading");

    try {
      const ffs = judgeFfs(answers);
      const lifePathNumber = calcLifePathNumber(
        basicInfo.year,
        basicInfo.month,
        basicInfo.day
      );
      const nameNumber = calcNameNumber(basicInfo.romajiName);
      const personalDay = calcPersonalDayNumber(basicInfo.month, basicInfo.day);
      setPersonalDayNumber(personalDay);

      const status = STATUS_OPTIONS.find((s) => s.key === basicInfo.statusKey)!;
      const compatibleFactor = COMPATIBLE_FACTOR[ffs.primary];

      const res = await fetch("/api/fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          typeName: ffs.typeName,
          primaryFactor: ffs.primary,
          secondaryFactor: ffs.secondary,
          lifePathNumber,
          nameNumber,
          personalDayNumber: personalDay,
          statusLabel: status.label,
          statusTheme: status.theme,
          compatibleTypeName: FACTOR_TYPE_NAME[compatibleFactor],
        }),
      });

      if (!res.ok) throw new Error("生成に失敗しました");
      const data = await res.json();
      setResultText(data.text);
      setStep("result");
    } catch (err) {
      console.error(err);
      setErrorMessage(
        "占いの生成に失敗しました。通信状況を確認して、もう一度お試しください。"
      );
      setStep("error");
    }
  };

  const handleRetry = () => {
    setBasicInfo(null);
    setResultText("");
    setStep("top");
  };

  if (step === "top") return <TopScreen onStart={() => setStep("input")} />;
  if (step === "input") return <InputScreen onNext={handleInputNext} />;
  if (step === "quiz") return <QuizScreen onComplete={handleQuizComplete} />;
  if (step === "loading") return <LoadingScreen />;
  if (step === "result")
    return (
      <ResultScreen
        text={resultText}
        personalDayNumber={personalDayNumber}
        onRetry={handleRetry}
      />
    );

  // error
  return (
    <div className="min-h-screen bg-ink flex flex-col items-center justify-center px-6 text-center">
      <p className="text-plum-soft text-sm mb-8 leading-relaxed">{errorMessage}</p>
      <button
        onClick={handleRetry}
        className="border border-gold text-gold px-8 py-3 text-sm tracking-widest hover:bg-gold hover:text-ink-deep transition-colors duration-300"
      >
        はじめに戻る
      </button>
    </div>
  );
}
