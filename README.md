# 徳永の導き　中年の向こう側

中年層（既婚・独身・バツイチ・死別など様々な関係性ステータス）向けの恋愛占いアプリ。
FFS簡易診断（性格タイプ）と3層数秘術（ライフパス／姓名／今日のパーソナルデー）を掛け合わせ、
「タイプ→現状→未来→相性」の4段構成でGeminiが解釈文を生成します。

## 技術スタック

- Next.js 14（App Router）
- Tailwind CSS
- Gemini API（gemini-2.5-pro）

## セットアップ

```bash
npm install
cp .env.local.example .env.local
# .env.local に GEMINI_API_KEY を設定
npm run dev
```

## Vercelへのデプロイ

1. GitHubリポジトリにpush（フォルダ階層を維持したままアップロードすること。
   フラットな構造でアップロードするとNext.jsのビルドが通らないので注意）
2. Vercelでプロジェクトをインポート
3. Environment Variables に `GEMINI_API_KEY` を設定
4. デプロイ

## ディレクトリ構成

```
app/
  page.tsx           画面遷移の状態管理（top→input→quiz→loading→result）
  layout.tsx          フォント読み込み・メタデータ
  globals.css          デザイントークン（地平線モチーフ等）
  api/fortune/route.ts Gemini API呼び出し（4段構成プロンプト）
components/
  TopScreen.tsx
  InputScreen.tsx      生年月日3セレクト・氏名（iOS対応 onBlurパターン）・関係性ステータス
  QuizScreen.tsx        FFS簡易診断8問
  LoadingScreen.tsx
  ResultScreen.tsx      4段構成の結果表示
lib/
  ffs.ts                FFS簡易診断のロジック・質問・判定
  numerology.ts          3層数秘術の計算式
  status.ts               関係性ステータスの定義
```

## 設計メモ

- FFS診断・数秘術計算はすべてロジックのみで完結（Gemini API呼び出し不要）。
  Gemini呼び出しは最終解釈文の生成1回のみのため、画像解析を伴う手相占いよりコスト効率が良い。
- FFS診断結果は保存せず、毎回8問に回答してもらう設計（「変わらない土台」なので
  何度answerしても同じ傾向のタイプが出る前提）。
- パーソナルデーナンバー（軸C）のみ日付に応じて毎日変動するため、日をまたぐと
  結果が変わる「今日の占い」として機能する。
