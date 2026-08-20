export type Factor = "凝縮性" | "受容性" | "弁別性" | "拡散性" | "保全性";

export type Choice = "A" | "B" | "C" | "D";

export interface Question {
  id: number;
  text: string;
  options: { key: Choice; label: string; factor: Factor }[];
}

// 各因子の名称（恋愛文脈での呼び名）
export const FACTOR_TYPE_NAME: Record<Factor, string> = {
  凝縮性: "信念型",
  受容性: "包容型",
  弁別性: "見極め型",
  拡散性: "直感型",
  保全性: "慎重型",
};

export const FACTOR_DESCRIPTION: Record<Factor, string> = {
  凝縮性: "自分の価値観を貫き、簡単には妥協しない恋愛をするタイプ",
  受容性: "相手を受け止め、合わせることで関係を育てるタイプ",
  弁別性: "白黒はっきりさせたい、曖昧な関係を好まないタイプ",
  拡散性: "勢いと刺激を重視し、フットワークが軽いタイプ",
  保全性: "じっくり距離を縮め、安定を求めるタイプ",
};

// Q8のみ受容性の選択肢を含まない（4択中3因子+弁別性で構成）ため分母を分けて計算する
export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "気になる人ができたとき、あなたが最初にすることは？",
    options: [
      { key: "A", label: "相手のことをじっくり観察して情報を集める", factor: "保全性" },
      { key: "B", label: "素直に好意を態度で示す", factor: "拡散性" },
      { key: "C", label: "まず自分の中で「これは本気か」を見極める", factor: "弁別性" },
      { key: "D", label: "相手が心地よく感じる距離感を探る", factor: "受容性" },
    ],
  },
  {
    id: 2,
    text: "デートの誘いが来たら、何を基準に決める？",
    options: [
      { key: "A", label: "自分の価値観・美意識に合うかどうか", factor: "凝縮性" },
      { key: "B", label: "スケジュールや状況が整っているか", factor: "保全性" },
      { key: "C", label: "相手が誘ってくれたことをまず尊重する", factor: "受容性" },
      { key: "D", label: "面白そうだから、とりあえず行ってみる", factor: "拡散性" },
    ],
  },
  {
    id: 3,
    text: "相手と意見が合わなかったとき、あなたは？",
    options: [
      { key: "A", label: "自分の考えは曲げず、まず伝える", factor: "凝縮性" },
      { key: "B", label: "どちらが正しいか、冷静に整理する", factor: "弁別性" },
      { key: "C", label: "一旦相手の意見を受け止めてから話す", factor: "受容性" },
      { key: "D", label: "その場の空気や関係性を優先して合わせる", factor: "保全性" },
    ],
  },
  {
    id: 4,
    text: "連絡の頻度について、あなたの本音は？",
    options: [
      { key: "A", label: "多少空いても気にしない、質より深さ", factor: "凝縮性" },
      { key: "B", label: "マメに連絡を取り合う方が安心", factor: "保全性" },
      { key: "C", label: "相手のペースに合わせれば良い", factor: "受容性" },
      { key: "D", label: "連絡より会ったときのテンションが大事", factor: "拡散性" },
    ],
  },
  {
    id: 5,
    text: "「この人とは合わないかも」と感じたら？",
    options: [
      { key: "A", label: "すぐに見切りをつける", factor: "弁別性" },
      { key: "B", label: "しばらく様子を見て判断する", factor: "保全性" },
      { key: "C", label: "自分の直感より相手の努力を見る", factor: "受容性" },
      { key: "D", label: "合わない部分より、面白い部分を探す", factor: "拡散性" },
    ],
  },
  {
    id: 6,
    text: "恋愛において一番譲れないものは？",
    options: [
      { key: "A", label: "自分の生き方・価値観を尊重してくれること", factor: "凝縮性" },
      { key: "B", label: "一緒にいて安心できること", factor: "保全性" },
      { key: "C", label: "一緒にいて楽しい・刺激があること", factor: "拡散性" },
      { key: "D", label: "お互い納得して選んだという実感", factor: "弁別性" },
    ],
  },
  {
    id: 7,
    text: "相手から誘いの返事が遅いとき、どう感じる？",
    options: [
      { key: "A", label: "特に気にしない、自分のペースで待つ", factor: "保全性" },
      { key: "B", label: "理由が気になって、はっきりさせたくなる", factor: "弁別性" },
      { key: "C", label: "相手にも事情があるだろうと受け止める", factor: "受容性" },
      { key: "D", label: "別の人に気持ちが向いてしまう", factor: "拡散性" },
    ],
  },
  {
    id: 8,
    text: "あなたにとって「良い恋愛」とは？",
    options: [
      { key: "A", label: "お互いの世界観を認め合える関係", factor: "凝縮性" },
      { key: "B", label: "穏やかで長く続く関係", factor: "保全性" },
      { key: "C", label: "刺激的で飽きない関係", factor: "拡散性" },
      { key: "D", label: "対等に意見を言い合える関係", factor: "弁別性" },
    ],
  },
];

// 因子ごとに、回答可能だった設問数（母数）。受容性はQ8に選択肢がないため7問。
const FACTOR_DENOMINATOR: Record<Factor, number> = {
  凝縮性: 8,
  受容性: 7,
  弁別性: 8,
  拡散性: 8,
  保全性: 8,
};

export interface FfsResult {
  primary: Factor;
  secondary: Factor | null;
  typeName: string; // 例: "包容型" or "包容型×慎重型"
  scores: Record<Factor, number>; // 出現率(%)
}

const THRESHOLD_DIFF = 20; // この差(%)以内なら複合タイプとする

export function judgeFfs(answers: Choice[]): FfsResult {
  const counts: Record<Factor, number> = {
    凝縮性: 0,
    受容性: 0,
    弁別性: 0,
    拡散性: 0,
    保全性: 0,
  };

  answers.forEach((choice, idx) => {
    const q = QUESTIONS[idx];
    const opt = q.options.find((o) => o.key === choice);
    if (opt) counts[opt.factor] += 1;
  });

  const scores = Object.fromEntries(
    (Object.keys(counts) as Factor[]).map((f) => [
      f,
      Math.round((counts[f] / FACTOR_DENOMINATOR[f]) * 1000) / 10,
    ])
  ) as Record<Factor, number>;

  const sorted = (Object.keys(scores) as Factor[]).sort(
    (a, b) => scores[b] - scores[a]
  );

  const primary = sorted[0];
  const secondCandidate = sorted[1];
  const diff = scores[primary] - scores[secondCandidate];

  const secondary = diff <= THRESHOLD_DIFF ? secondCandidate : null;

  const typeName = secondary
    ? `${FACTOR_TYPE_NAME[primary]}×${FACTOR_TYPE_NAME[secondary]}`
    : FACTOR_TYPE_NAME[primary];

  return { primary, secondary, typeName, scores };
}

// 相性の良いタイプ（因子ベース）
export const COMPATIBLE_FACTOR: Record<Factor, Factor> = {
  凝縮性: "受容性",
  受容性: "凝縮性",
  弁別性: "受容性",
  拡散性: "保全性",
  保全性: "拡散性",
};
