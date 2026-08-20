export interface StatusOption {
  key: string;
  label: string;
  theme: string; // Geminiへの解釈ヒント（悩みテーマ）
}

export const STATUS_OPTIONS: StatusOption[] = [
  {
    key: "married_with_kids",
    label: "既婚（子どもあり）",
    theme: "夫婦間の会話量の減少、役割の固定化、家族と夫婦のバランスの取り方",
  },
  {
    key: "married_no_kids",
    label: "既婚（子どもなし）",
    theme: "夫婦二人の関係の温度差、将来設計のズレ、外への関心の向きやすさ",
  },
  {
    key: "single_no_partner",
    label: "独身（恋人なし）",
    theme: "出会いの母数の少なさ、周囲からの結婚圧、今さら感との向き合い方",
  },
  {
    key: "single_with_partner",
    label: "独身（恋人あり）",
    theme: "結婚するかどうかの決断のタイミング、相手の状況との兼ね合い",
  },
  {
    key: "divorced_once",
    label: "バツイチ",
    theme: "再婚への抵抗感、子どもとの兼ね合い、過去の失敗パターンを繰り返さない選び方",
  },
  {
    key: "divorced_multiple",
    label: "バツ2以上",
    theme: "同じパターンが繰り返された背景への向き合い、次の関係を選ぶ基準の作り直し",
  },
  {
    key: "bereaved",
    label: "死別",
    theme: "新しい関係への罪悪感、心の準備が整うタイミング、周囲の目との折り合い",
  },
  {
    key: "defacto",
    label: "事実婚・パートナーあり（未婚）",
    theme: "入籍するかどうかの制度と気持ちのズレ、周囲への説明のしづらさ",
  },
  {
    key: "considering_divorce",
    label: "離婚検討中・別居中",
    theme: "経済的・現実的判断との両立、子どもへの影響、意思決定の踏ん切り",
  },
];
