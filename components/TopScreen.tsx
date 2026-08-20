"use client";

export default function TopScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-dusk flex flex-col items-center justify-center px-6 text-center">
      <p className="fade-in text-gold-soft text-sm tracking-[0.3em] mb-6">
        MICHIBIKI
      </p>
      <h1 className="fade-in font-mincho text-3xl sm:text-4xl leading-relaxed mb-2">
        徳永の導き
      </h1>
      <h2 className="fade-in font-mincho text-2xl sm:text-3xl text-gold mb-10">
        中年の向こう側
      </h2>
      <div className="horizon-rule w-48" />
      <p className="fade-in text-paper-muted text-sm leading-loose max-w-xs mb-12">
        今のあなたと、
        <br />
        これからのあなたへ。
      </p>
      <button
        onClick={onStart}
        className="fade-in border border-gold text-gold px-10 py-3 text-sm tracking-widest hover:bg-gold hover:text-ink-deep transition-colors duration-300"
      >
        診断をはじめる
      </button>
    </div>
  );
}
