"use client";

import { useRef, useState } from "react";
import { STATUS_OPTIONS } from "@/lib/status";

export interface BasicInfo {
  year: number;
  month: number;
  day: number;
  romajiName: string;
  statusKey: string;
}

const YEARS = Array.from({ length: 70 }, (_, i) => 2010 - i); // 1941〜2010
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

export default function InputScreen({
  onNext,
}: {
  onNext: (info: BasicInfo) => void;
}) {
  const [year, setYear] = useState<number>(1980);
  const [month, setMonth] = useState<number>(1);
  const [day, setDay] = useState<number>(1);
  const [statusKey, setStatusKey] = useState<string>(STATUS_OPTIONS[0].key);
  const [nameError, setNameError] = useState<string>("");

  // iOS対応：氏名入力はuncontrolled + onBlurパターン
  const nameRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    const romajiName = nameRef.current?.value.trim() ?? "";
    if (!romajiName || !/[a-zA-Z]/.test(romajiName)) {
      setNameError("お名前をローマ字で入力してください（例：Hironobu Tokunaga）");
      return;
    }
    setNameError("");
    onNext({ year, month, day, romajiName, statusKey });
  };

  return (
    <div className="min-h-screen bg-ink px-6 py-16">
      <div className="max-w-md mx-auto">
        <h2 className="font-mincho text-xl text-gold mb-1">基本情報</h2>
        <p className="text-paper-muted text-sm mb-10">
          生まれた日と、お名前を教えてください。
        </p>

        <div className="mb-8">
          <label className="block text-sm text-paper-muted mb-2">生年月日</label>
          <div className="flex gap-2">
            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="flex-1 px-2 py-3 text-sm"
            >
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}年
                </option>
              ))}
            </select>
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="flex-1 px-2 py-3 text-sm"
            >
              {MONTHS.map((m) => (
                <option key={m} value={m}>
                  {m}月
                </option>
              ))}
            </select>
            <select
              value={day}
              onChange={(e) => setDay(Number(e.target.value))}
              className="flex-1 px-2 py-3 text-sm"
            >
              {DAYS.map((d) => (
                <option key={d} value={d}>
                  {d}日
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-sm text-paper-muted mb-2">
            お名前（ローマ字）
          </label>
          <input
            ref={nameRef}
            type="text"
            defaultValue=""
            onBlur={() => setNameError("")}
            placeholder="Hironobu Tokunaga"
            className="w-full px-4 py-3 text-sm"
          />
          {nameError && (
            <p className="text-plum-soft text-xs mt-2">{nameError}</p>
          )}
        </div>

        <div className="mb-12">
          <label className="block text-sm text-paper-muted mb-2">
            今の関係性
          </label>
          <select
            value={statusKey}
            onChange={(e) => setStatusKey(e.target.value)}
            className="w-full px-4 py-3 text-sm"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full border border-gold text-gold py-3 text-sm tracking-widest hover:bg-gold hover:text-ink-deep transition-colors duration-300"
        >
          次へ
        </button>
      </div>
    </div>
  );
}
