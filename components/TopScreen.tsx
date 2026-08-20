"use client";

export default function TopScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-dusk relative overflow-hidden">
      {/* イラスト：ゴルファーと旗・カップまでが一枚に収まる画角 */}
      <img
        src="/top-scene.jpg"
        alt=""
        className="w-full block"
      />

      {/* イラスト下の余白を背景色で自然に延長 */}
      <div
        className="absolute left-0 right-0 bottom-0"
        style={{ top: "68vh", background: "#423951" }}
      />

      {/* テキストを読みやすくするための光量調整 */}
      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{
          top: "42.6vh",
          height: "37.9vh",
          background:
            "radial-gradient(ellipse 300px 240px at 40% 45%, rgba(21,18,28,0.68) 0%, rgba(21,18,28,0.3) 55%, rgba(21,18,28,0) 80%)",
        }}
      />

      <div
        className="absolute text-center text-paper"
        style={{ top: "47.6vh", left: "16.7%", width: "66.6%" }}
      >
        <p
          className="fade-in text-gold-soft text-xs tracking-[0.3em] mb-4"
          style={{ textShadow: "0 2px 14px rgba(0,0,0,0.85)" }}
        >
          MICHIBIKI
        </p>
        <h1
          className="fade-in font-mincho text-2xl leading-relaxed mb-0.5"
          style={{ textShadow: "0 2px 18px rgba(0,0,0,0.9)" }}
        >
          徳永の導き
        </h1>
        <h2
          className="fade-in font-mincho text-lg text-gold mb-5"
          style={{ textShadow: "0 2px 18px rgba(0,0,0,0.9)" }}
        >
          中年の向こう側
        </h2>
        <div className="horizon-rule w-28" />
        <p
          className="fade-in text-paper-muted text-sm leading-loose"
          style={{ textShadow: "0 2px 14px rgba(0,0,0,0.85)" }}
        >
          今のあなたと、
          <br />
          これからのあなたへ。
        </p>
      </div>

      <div
        className="absolute left-6 right-6"
        style={{ top: "75.4vh" }}
      >
        <button
          onClick={onStart}
          className="fade-in w-full border border-gold text-gold py-3.5 text-sm tracking-widest bg-ink-deep/40 hover:bg-gold hover:text-ink-deep transition-colors duration-300"
        >
          診断をはじめる
        </button>
      </div>
    </div>
  );
}
