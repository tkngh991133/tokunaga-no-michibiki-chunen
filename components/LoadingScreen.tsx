"use client";

export default function LoadingScreen() {
  return (
    <div className="min-h-screen bg-dusk flex flex-col items-center justify-center px-6 text-center">
      <div className="w-10 h-10 rounded-full border border-gold/30 border-t-gold animate-spin mb-8" />
      <p className="font-mincho text-gold-soft text-base leading-loose">
        あなたの恋愛のかたちを
        <br />
        読み解いています…
      </p>
    </div>
  );
}
