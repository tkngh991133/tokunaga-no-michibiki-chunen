"use client";

const PHASE_LABELS = ["タイプ", "現状", "未来", "相性"];

export default function ResultScreen({
  text,
  personalDayNumber,
  onRetry,
}: {
  text: string;
  personalDayNumber: number;
  onRetry: () => void;
}) {
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const today = new Date();
  const dateLabel = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日`;

  const handleShare = async () => {
    const shareText = `「徳永の導き　中年の向こう側」\n${dateLabel}の恋愛の導き\n\n${text.slice(0, 80)}…`;
    if (navigator.share) {
      try {
        await navigator.share({ text: shareText });
      } catch {
        // ユーザーがキャンセルした場合は何もしない
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareText);
    }
  };

  return (
    <div className="min-h-screen bg-ink px-6 py-16">
      <div className="max-w-md mx-auto">
        <p className="text-center text-gold-soft text-xs tracking-[0.3em] mb-2">
          {dateLabel}
        </p>
        <p className="text-center text-paper-muted text-xs mb-10">
          今日の巡り　パーソナルデー {personalDayNumber}
        </p>

        {paragraphs.map((para, i) => (
          <div key={i} className="fade-in mb-8">
            {PHASE_LABELS[i] && (
              <p className="text-gold text-xs tracking-[0.2em] mb-3">
                {PHASE_LABELS[i]}
              </p>
            )}
            <p className="text-sm leading-loose whitespace-pre-wrap">{para}</p>
            {i < paragraphs.length - 1 && <div className="horizon-rule" />}
          </div>
        ))}

        <p className="text-paper-muted text-xs text-center mt-12 mb-8 leading-relaxed">
          明日の巡りは、また明日。
          <br />
          気が向いたら、また覗いてみてください。
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleShare}
            className="w-full border border-gold text-gold py-3 text-sm tracking-widest hover:bg-gold hover:text-ink-deep transition-colors duration-300"
          >
            結果をシェアする
          </button>
          <button
            onClick={onRetry}
            className="w-full text-paper-muted py-3 text-sm tracking-widest hover:text-paper transition-colors duration-300"
          >
            もう一度占う
          </button>
        </div>
      </div>
    </div>
  );
}
